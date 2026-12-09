import { useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import { LenisContext } from './lenisContextObject';

export function LenisProvider({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const lenis = new Lenis({ smoothWheel: true });
    lenisRef.current = lenis;
    let rafId = 0;

    function raf(t) {
      lenis.raf(t);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const stopScroll = useCallback(() => {
    lenisRef.current?.stop();
    const h = document.documentElement;
    h.style.overflow = 'hidden';
  }, []);

  const startScroll = useCallback(() => {
    lenisRef.current?.start();
    const h = document.documentElement;
    h.style.removeProperty('overflow');
    h.style.removeProperty('position');
    h.style.removeProperty('height');
  }, []);

  const scrollTo = useCallback((id) => {
    const cleanId = String(id || '').replace(/^#/, '');
    const el = document.getElementById(cleanId);
    if (!el) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(el, { duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  return (
    <LenisContext.Provider value={{ stopScroll, startScroll, scrollTo }}>
      {children}
    </LenisContext.Provider>
  );
}
