/**
 * Utility functions for formatting and sorting experience dates
 */

export function formatExperienceDate(dateStr) {
  if (!dateStr) return '';
  const parts = String(dateStr).trim().split(/[-/]/);
  if (parts.length >= 2) {
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10) - 1;
    const d = parts[2] ? parseInt(parts[2], 10) : 1;
    const date = new Date(y, m, d);
    if (!isNaN(date.getTime())) {
      return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    }
  }
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function formatPeriodFromDates(startDate, endDate, isCurrent) {
  if (!startDate) return '';
  const startFmt = formatExperienceDate(startDate);
  if (isCurrent) {
    return `${startFmt} — Present`;
  }
  if (!endDate) {
    return startFmt;
  }
  const endFmt = formatExperienceDate(endDate);
  return `${startFmt} — ${endFmt}`;
}

export function parsePeriodToDates(periodStr) {
  if (!periodStr) return { startDate: '', endDate: '', isCurrent: false };
  const isCurrent = /present|sekarang|current/i.test(periodStr);
  const parts = periodStr.split(/[-—–]/).map((s) => s.trim());

  function toIsoDate(str) {
    if (!str) return '';
    const date = new Date(str);
    if (isNaN(date.getTime())) return '';
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}-01`;
  }

  const startDate = toIsoDate(parts[0]);
  const endDate = isCurrent ? '' : toIsoDate(parts[1]);
  return { startDate, endDate, isCurrent };
}

export function getExperienceSortValue(item) {
  if (!item) return 0;
  if (item.isCurrent) return Number.MAX_SAFE_INTEGER;

  // Use endDate if specified
  if (item.endDate) {
    const time = new Date(item.endDate).getTime();
    if (!isNaN(time)) return time;
  }
  // If no endDate or equal, check startDate
  if (item.startDate) {
    const time = new Date(item.startDate).getTime();
    if (!isNaN(time)) return time;
  }

  // Fallback for period text string
  if (typeof item.period === 'string') {
    if (/present|sekarang|current/i.test(item.period)) {
      return Number.MAX_SAFE_INTEGER;
    }
    const matches = item.period.match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{4})/gi);
    if (matches && matches.length > 0) {
      const lastMatch = matches[matches.length - 1];
      const parsed = Date.parse(lastMatch);
      if (!isNaN(parsed)) return parsed;
    }
    const years = item.period.match(/\b(19|20)\d{2}\b/g);
    if (years && years.length > 0) {
      const lastYear = parseInt(years[years.length - 1], 10);
      return new Date(lastYear, 11, 31).getTime();
    }
  }

  return 0;
}

export function sortExperiencesNewestFirst(items) {
  if (!Array.isArray(items)) return [];
  return [...items].sort((a, b) => {
    const valA = getExperienceSortValue(a);
    const valB = getExperienceSortValue(b);
    if (valB !== valA) return valB - valA;

    const startA = a?.startDate ? new Date(a.startDate).getTime() : 0;
    const startB = b?.startDate ? new Date(b.startDate).getTime() : 0;
    return startB - startA;
  });
}
