/**
 * Shared helpers for normalizing CMS URLs and optional text fields
 */

const UNSAFE_PROTOCOL = /^\s*(javascript|vbscript|data):/i;
const SAFE_PROTOCOL = /^(https?:\/\/|mailto:|tel:|#|\/)/i;

export function normalizeUrl(raw) {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '#') return '';
  if (UNSAFE_PROTOCOL.test(trimmed)) return '';
  if (SAFE_PROTOCOL.test(trimmed)) return trimmed;
  // Treat bare domains like "linkedin.com/in/..." or "t.me/..." as https://
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

export function isExternalUrl(url) {
  return /^https?:\/\//i.test(url || '');
}

/**
 * Respects intentional empty strings ("") saved in Admin CMS,
 * while still falling back when a field is undefined or null.
 */
export function resolveText(value, fallback = '') {
  if (value === undefined || value === null) return fallback;
  return String(value).trim();
}
