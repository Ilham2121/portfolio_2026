import { useState, useEffect } from 'react';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function formatTime(date) {
  let h = date.getHours();
  const m = date.getMinutes();
  const ampm = h >= 12 ? 'pm' : 'am';
  h = h % 12 || 12;
  return `${h}:${String(m).padStart(2, '0')}${ampm}`;
}

function formatDate(date) {
  return `${date.getDate()} ${MONTHS[date.getMonth()]}, ${date.getFullYear()}`;
}

export function useClock() {
  const [clock, setClock] = useState(() => {
    const now = new Date();
    return { time: formatTime(now), date: formatDate(now) };
  });

  useEffect(() => {
    let timeoutId;

    function scheduleNextMinute() {
      const now = new Date();
      const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50;
      timeoutId = setTimeout(() => {
        const next = new Date();
        setClock({ time: formatTime(next), date: formatDate(next) });
        scheduleNextMinute();
      }, msUntilNextMinute);
    }

    scheduleNextMinute();
    return () => clearTimeout(timeoutId);
  }, []);

  return clock;
}
