import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = join(__dirname, '..');
const DATA_DIR = join(ROOT_DIR, 'server', 'data');
const OUT_DIR = join(ROOT_DIR, 'public', 'data');
const OUT_FILE = join(OUT_DIR, 'site.json');

export const ALL_SECTIONS = [
  'hero',
  'about',
  'stats',
  'skills',
  'experience',
  'portfolio',
  'certifications',
  'activities',
  'writing',
  'footer',
];

export function buildSiteSnapshot() {
  const snapshot = {};
  for (const section of ALL_SECTIONS) {
    const fp = join(DATA_DIR, `${section}.json`);
    if (existsSync(fp)) {
      snapshot[section] = JSON.parse(readFileSync(fp, 'utf-8'));
    } else {
      snapshot[section] = null;
    }
  }
  if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, JSON.stringify(snapshot, null, 2));
  return snapshot;
}

const isMain = process.argv[1] && resolve(fileURLToPath(import.meta.url)).toLowerCase() === resolve(process.argv[1]).toLowerCase();
if (isMain) {
  buildSiteSnapshot();
  console.log('Synced server/data/*.json -> public/data/site.json');
}
