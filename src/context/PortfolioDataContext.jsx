import { useEffect, useState, useCallback } from 'react';
import { PortfolioDataContext } from './portfolioDataContextObject';

export function PortfolioDataProvider({ children }) {
  const [state, setState] = useState({ siteData: {}, loaded: false });

  const loadSiteData = useCallback((isCancelled) => {
    const url = import.meta.env.DEV ? `/data/site.json?t=${Date.now()}` : '/data/site.json';

    fetch(url, import.meta.env.DEV ? { cache: 'no-store' } : undefined)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load site data');
        return res.json();
      })
      .then((json) => {
        if (!isCancelled() && json && typeof json === 'object') {
          setState({ siteData: json, loaded: true });
        }
      })
      .catch(() => {
        if (!isCancelled()) {
          setState((prev) => ({ siteData: prev.siteData, loaded: true }));
        }
      });
  }, []);

  useEffect(() => {
    let cancelled = false;
    const isCancelled = () => cancelled;

    loadSiteData(isCancelled);

    if (!import.meta.env.DEV) {
      return () => { cancelled = true; };
    }

    function handleVisibility() {
      if (document.visibilityState === 'visible') {
        loadSiteData(isCancelled);
      }
    }

    window.addEventListener('focus', handleVisibility);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      cancelled = true;
      window.removeEventListener('focus', handleVisibility);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [loadSiteData]);

  return (
    <PortfolioDataContext.Provider value={state}>
      {children}
    </PortfolioDataContext.Provider>
  );
}
