import express from 'express';
import cors from 'cors';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { randomUUID, createHash, timingSafeEqual } from 'crypto';
import { ALL_SECTIONS, buildSiteSnapshot } from '../scripts/sync-site-data.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = join(__dirname, '..');
const DATA_DIR = join(__dirname, 'data');
const UPLOADS_DIR = join(ROOT_DIR, 'public', 'images', 'uploads');
const ENV_FILE = join(ROOT_DIR, '.env');

function loadEnvFile() {
  if (!existsSync(ENV_FILE)) return;
  const lines = readFileSync(ENV_FILE, 'utf-8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile();

const app = express();
const PORT = Number(process.env.PORT) || 3001;
const IS_PROD = process.env.NODE_ENV === 'production';

if (!process.env.ADMIN_PASSWORD) {
  if (IS_PROD) {
    console.error('FATAL: ADMIN_PASSWORD environment variable must be set in production.');
    process.exit(1);
  } else {
    console.warn('[WARN] ADMIN_PASSWORD is not set in .env; using dev fallback password.');
  }
}

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'lumora2026';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const activeSessions = new Map(); // token -> expiresAt

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 10;
const loginAttempts = new Map(); // ip -> { count, resetAt }

if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
if (!existsSync(UPLOADS_DIR)) mkdirSync(UPLOADS_DIR, { recursive: true });

const defaultOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
];
const allowedOrigins = process.env.ALLOWED_ORIGIN
  ? process.env.ALLOWED_ORIGIN.split(',').map((o) => o.trim()).filter(Boolean)
  : defaultOrigins;

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(cors({
  origin(origin, cb) {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    return cb(new Error('Origin not allowed by CORS'));
  },
}));

app.use(express.json({ limit: '2mb' }));

function sha256(str) {
  return createHash('sha256').update(String(str)).digest();
}

function safePasswordMatch(input, expected) {
  if (typeof input !== 'string' || !input) return false;
  return timingSafeEqual(sha256(input), sha256(expected));
}

function readData(section) {
  if (!ALL_SECTIONS.includes(section)) return null;
  const fp = join(DATA_DIR, `${section}.json`);
  if (!existsSync(fp)) return null;
  return JSON.parse(readFileSync(fp, 'utf-8'));
}

function sanitizeStrings(value) {
  if (typeof value === 'string') return value.trim();
  if (Array.isArray(value)) return value.map(sanitizeStrings);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = sanitizeStrings(v);
    }
    return out;
  }
  return value;
}

function writeData(section, data) {
  if (!ALL_SECTIONS.includes(section)) {
    throw new Error(`Invalid section: ${section}`);
  }
  const cleaned = sanitizeStrings(data);
  writeFileSync(join(DATA_DIR, `${section}.json`), JSON.stringify(cleaned, null, 2));
  buildSiteSnapshot();
  return cleaned;
}

function pruneExpiredSessions() {
  const now = Date.now();
  for (const [token, expiresAt] of activeSessions.entries()) {
    if (expiresAt <= now) activeSessions.delete(token);
  }
}

function authGuard(req, res, next) {
  pruneExpiredSessions();
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  const expiresAt = token ? activeSessions.get(token) : undefined;
  if (!expiresAt || expiresAt <= Date.now()) {
    if (token) activeSessions.delete(token);
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

function detectImageType(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return null;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return 'png';
  }
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return 'jpg';
  }
  // WEBP: RIFF....WEBP
  if (buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP') {
    return 'webp';
  }
  // AVIF: ....ftypavif / avis
  if (buf.subarray(4, 8).toString('ascii') === 'ftyp') {
    const brand = buf.subarray(8, 12).toString('ascii');
    if (brand === 'avif' || brand === 'avis') return 'avif';
  }
  return null;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/auth/login', (req, res) => {
  const ip = req.ip || req.socket?.remoteAddress || 'local';
  const now = Date.now();
  const rec = loginAttempts.get(ip);
  if (rec && rec.resetAt > now && rec.count >= LOGIN_MAX_ATTEMPTS) {
    return res.status(429).json({ error: 'Too many login attempts. Try again later.' });
  }

  const { password } = req.body || {};
  if (!safePasswordMatch(password, ADMIN_PASSWORD)) {
    const nextRec = rec && rec.resetAt > now
      ? { count: rec.count + 1, resetAt: rec.resetAt }
      : { count: 1, resetAt: now + LOGIN_WINDOW_MS };
    loginAttempts.set(ip, nextRec);
    return res.status(401).json({ error: 'Invalid password' });
  }

  loginAttempts.delete(ip);
  pruneExpiredSessions();
  const token = randomUUID();
  activeSessions.set(token, now + SESSION_TTL_MS);
  res.json({ token });
});

app.post('/api/auth/logout', (req, res) => {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (token) activeSessions.delete(token);
  res.json({ ok: true });
});

app.get('/api/auth/verify', authGuard, (_req, res) => {
  res.json({ ok: true });
});

/* ── Upload static image asset (protected) ── */
app.post(
  '/api/upload',
  authGuard,
  express.raw({ type: ['image/png', 'image/jpeg', 'image/webp', 'image/avif'], limit: '5mb' }),
  (req, res) => {
    const buf = req.body;
    if (!Buffer.isBuffer(buf) || buf.length === 0) {
      return res.status(400).json({ error: 'Invalid or empty image payload' });
    }
    const ext = detectImageType(buf);
    if (!ext) {
      return res.status(400).json({ error: 'Unsupported image format. Use PNG, JPG, WebP, or AVIF.' });
    }
    const filename = `${randomUUID()}.${ext}`;
    writeFileSync(join(UPLOADS_DIR, filename), buf);
    res.status(201).json({ url: `/images/uploads/${filename}` });
  }
);

/* ── Aggregated public read endpoint ── */
app.get('/api/site', (_req, res) => {
  const snapshot = {};
  for (const section of ALL_SECTIONS) {
    snapshot[section] = readData(section);
  }
  res.json(snapshot);
});

/* ── Public read endpoint per section ── */
app.get('/api/:section', (req, res) => {
  const { section } = req.params;
  if (!ALL_SECTIONS.includes(section)) {
    return res.status(400).json({ error: 'Invalid section' });
  }
  const data = readData(section);
  if (data === null) return res.status(404).json({ error: 'No data' });
  res.json(data);
});

/* ── Full section update ── */
app.put('/api/:section', authGuard, (req, res) => {
  const { section } = req.params;
  if (!ALL_SECTIONS.includes(section)) {
    return res.status(400).json({ error: 'Invalid section' });
  }
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Invalid JSON object payload' });
  }
  const saved = writeData(section, req.body);
  res.json(saved);
});

/* ── CRUD item routes (reorder MUST come before :id) ── */
const crudSections = ['skills', 'experience', 'portfolio', 'certifications', 'activities', 'writing'];

app.put('/api/:section/items/reorder', authGuard, (req, res) => {
  const { section } = req.params;
  if (!crudSections.includes(section)) {
    return res.status(400).json({ error: 'Not a CRUD section' });
  }
  const store = readData(section) || { items: [] };
  const { orderedIds } = req.body || {};
  if (!Array.isArray(orderedIds)) return res.status(400).json({ error: 'orderedIds required' });
  const lookup = Object.fromEntries((store.items || []).map((i) => [i.id, i]));
  store.items = orderedIds.map((id) => lookup[id]).filter(Boolean);
  writeData(section, store);
  res.json(store);
});

app.post('/api/:section/items', authGuard, (req, res) => {
  const { section } = req.params;
  if (!crudSections.includes(section)) {
    return res.status(400).json({ error: 'Not a CRUD section' });
  }
  const store = readData(section) || { items: [] };
  const item = { id: randomUUID(), ...(req.body || {}) };
  store.items = [...(store.items || []), item];
  writeData(section, store);
  res.status(201).json(item);
});

app.put('/api/:section/items/:id', authGuard, (req, res) => {
  const { section, id } = req.params;
  if (!crudSections.includes(section)) {
    return res.status(400).json({ error: 'Not a CRUD section' });
  }
  const store = readData(section) || { items: [] };
  const items = store.items || [];
  const idx = items.findIndex((i) => i.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Item not found' });
  items[idx] = { ...items[idx], ...(req.body || {}), id };
  store.items = items;
  writeData(section, store);
  res.json(items[idx]);
});

app.delete('/api/:section/items/:id', authGuard, (req, res) => {
  const { section, id } = req.params;
  if (!crudSections.includes(section)) {
    return res.status(400).json({ error: 'Not a CRUD section' });
  }
  const store = readData(section) || { items: [] };
  store.items = (store.items || []).filter((i) => i.id !== id);
  writeData(section, store);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  buildSiteSnapshot();
  console.log(`Admin API running on http://localhost:${PORT}`);
});
