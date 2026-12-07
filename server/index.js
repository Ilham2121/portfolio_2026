import express from 'express';
import cors from 'cors';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { randomUUID } from 'crypto';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, 'data');
const app = express();
const PORT = 3001;

const ADMIN_PASSWORD = 'lumora2026';
const activeSessions = new Set();

if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });

app.use(cors());
app.use(express.json({ limit: '20mb' }));

function readData(section) {
  const fp = join(DATA_DIR, `${section}.json`);
  if (!existsSync(fp)) return null;
  return JSON.parse(readFileSync(fp, 'utf-8'));
}

function writeData(section, data) {
  writeFileSync(join(DATA_DIR, `${section}.json`), JSON.stringify(data, null, 2));
}

function authGuard(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token || !activeSessions.has(token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

app.post('/api/auth/login', (req, res) => {
  const { password } = req.body;
  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Invalid password' });
  }
  const token = randomUUID();
  activeSessions.add(token);
  res.json({ token });
});

app.post('/api/auth/logout', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (token) activeSessions.delete(token);
  res.json({ ok: true });
});

app.get('/api/auth/verify', authGuard, (_req, res) => {
  res.json({ ok: true });
});

/* ── Public read endpoints (no auth) ── */
app.get('/api/:section', (req, res) => {
  const data = readData(req.params.section);
  if (data === null) return res.status(404).json({ error: 'No data' });
  res.json(data);
});

/* ── All sections full update (hero, about, stats, footer, skills, experience, portfolio, certifications, activities, writing) ── */
const allSections = [
  'hero', 'about', 'stats', 'footer',
  'skills', 'experience', 'portfolio', 'certifications', 'activities', 'writing'
];

app.put('/api/:section', authGuard, (req, res) => {
  const { section } = req.params;
  if (!allSections.includes(section)) {
    return res.status(400).json({ error: 'Invalid section' });
  }
  writeData(section, req.body);
  res.json(req.body);
});

/* ── CRUD sections: skills, experience, portfolio, certifications, activities, writing ── */
const crudSections = ['skills', 'experience', 'portfolio', 'certifications', 'activities', 'writing'];

app.post('/api/:section/items', authGuard, (req, res) => {
  const { section } = req.params;
  if (!crudSections.includes(section)) {
    return res.status(400).json({ error: 'Not a CRUD section' });
  }
  const store = readData(section) || { items: [] };
  const item = { id: randomUUID(), ...req.body };
  store.items.push(item);
  writeData(section, store);
  res.status(201).json(item);
});

app.put('/api/:section/items/:id', authGuard, (req, res) => {
  const { section, id } = req.params;
  if (!crudSections.includes(section)) {
    return res.status(400).json({ error: 'Not a CRUD section' });
  }
  const store = readData(section) || { items: [] };
  const idx = store.items.findIndex((i) => i.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Item not found' });
  store.items[idx] = { ...store.items[idx], ...req.body, id };
  writeData(section, store);
  res.json(store.items[idx]);
});

app.delete('/api/:section/items/:id', authGuard, (req, res) => {
  const { section, id } = req.params;
  if (!crudSections.includes(section)) {
    return res.status(400).json({ error: 'Not a CRUD section' });
  }
  const store = readData(section) || { items: [] };
  store.items = store.items.filter((i) => i.id !== id);
  writeData(section, store);
  res.json({ ok: true });
});

app.put('/api/:section/items/reorder', authGuard, (req, res) => {
  const { section } = req.params;
  if (!crudSections.includes(section)) {
    return res.status(400).json({ error: 'Not a CRUD section' });
  }
  const store = readData(section) || { items: [] };
  const { orderedIds } = req.body;
  if (!Array.isArray(orderedIds)) return res.status(400).json({ error: 'orderedIds required' });
  const lookup = Object.fromEntries(store.items.map((i) => [i.id, i]));
  store.items = orderedIds.map((id) => lookup[id]).filter(Boolean);
  writeData(section, store);
  res.json(store);
});

/* ── Skills has extra structure: meta + row1 + row2 + categories ── */
app.put('/api/skills/meta', authGuard, (req, res) => {
  const store = readData('skills') || { meta: {}, row1: [], row2: [], categories: [] };
  store.meta = req.body;
  writeData('skills', store);
  res.json(store);
});

app.listen(PORT, () => {
  console.log(`Admin API running on http://localhost:${PORT}`);
});
