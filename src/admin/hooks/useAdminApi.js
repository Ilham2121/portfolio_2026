const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('admin_token');
}

function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiCheckHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) return false;
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('application/json')) return false;
    const json = await res.json();
    return Boolean(json?.ok);
  } catch {
    return false;
  }
}

export async function apiLogin(password) {
  let res;
  try {
    res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
  } catch {
    const err = new Error('Server CMS tidak dapat dijangkau');
    err.code = 'OFFLINE';
    throw err;
  }

  if (res.status === 429) {
    const err = new Error('Terlalu banyak percobaan login. Coba lagi nanti.');
    err.code = 'RATE_LIMIT';
    throw err;
  }
  if (!res.ok) {
    const err = new Error('Invalid password');
    err.code = 'INVALID';
    throw err;
  }
  const { token } = await res.json();
  localStorage.setItem('admin_token', token);
  return token;
}

export async function apiLogout() {
  try {
    await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: { ...authHeaders() },
    });
  } catch {
    // Ignore logout errors when offline
  }
  localStorage.removeItem('admin_token');
}

export async function apiVerify() {
  try {
    const res = await fetch(`${API_BASE}/auth/verify`, {
      headers: { ...authHeaders() },
    });
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('application/json')) return 'offline';
    if (res.ok) return 'ok';
    if (res.status === 401) return 'unauthorized';
    return 'offline';
  } catch {
    return 'offline';
  }
}

export async function apiGet(section) {
  try {
    const res = await fetch(`${API_BASE}/${section}`, {
      headers: { ...authHeaders() },
    });
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('application/json')) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function apiPut(section, data) {
  const res = await fetch(`${API_BASE}/${section}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Save failed');
  return res.json();
}

export async function apiUploadImage(file) {
  const res = await fetch(`${API_BASE}/upload`, {
    method: 'POST',
    headers: {
      'Content-Type': file.type,
      ...authHeaders(),
    },
    body: file,
  });
  if (!res.ok) {
    let msg = 'Gagal mengupload gambar';
    try {
      const errJson = await res.json();
      if (errJson?.error) msg = errJson.error;
    } catch {
      // Ignore parse failure
    }
    throw new Error(msg);
  }
  const json = await res.json();
  return json.url;
}
