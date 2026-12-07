const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('admin_token');
}

function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiLogin(password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  if (!res.ok) throw new Error('Invalid password');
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
  } catch {}
  localStorage.removeItem('admin_token');
}

export async function apiVerify() {
  const res = await fetch(`${API_BASE}/auth/verify`, {
    headers: { ...authHeaders() },
  });
  return res.ok;
}

export async function apiGet(section) {
  const res = await fetch(`${API_BASE}/${section}`, {
    headers: { ...authHeaders() },
  });
  if (!res.ok) return null;
  return res.json();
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

export async function apiCreateItem(section, data) {
  const res = await fetch(`${API_BASE}/${section}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Create failed');
  return res.json();
}

export async function apiUpdateItem(section, id, data) {
  const res = await fetch(`${API_BASE}/${section}/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Update failed');
  return res.json();
}

export async function apiDeleteItem(section, id) {
  const res = await fetch(`${API_BASE}/${section}/items/${id}`, {
    method: 'DELETE',
    headers: { ...authHeaders() },
  });
  if (!res.ok) throw new Error('Delete failed');
  return res.json();
}
