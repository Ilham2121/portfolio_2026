import { useState, useEffect } from 'react';

const API_BASE = '/api';

export function usePortfolioData(section, defaultData) {
  const [data, setData] = useState(defaultData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetch(`${API_BASE}/${section}`)
      .then((res) => {
        if (!res.ok) throw new Error('no data');
        return res.json();
      })
      .then((apiData) => {
        if (!cancelled) {
          setData(apiData);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) setLoaded(true);
      });

    return () => { cancelled = true; };
  }, [section]);

  return { data, loaded };
}
