import { useState, useEffect, useRef } from 'react';
import { LogoMark } from '../icons/Icons';
import { SITE } from '../../data/content';
import '../../styles/loader.css';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const FILL_MS = 750;
const EXIT_MS = 480;

export default function PageLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const startRef = useRef(null);
  const loaderRef = useRef(null);
  const centerRef = useRef(null);

  useEffect(() => {
    let rafId = 0;
    let exitDelayId = 0;

    startRef.current = performance.now();

    function tick(now) {
      const elapsed = now - startRef.current;
      const t = Math.min(elapsed / FILL_MS, 1);
      const p = Math.round(easeInOutCubic(t) * 100);
      setProgress(p);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitDelayId = setTimeout(() => setExiting(true), 80);
      }
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(exitDelayId);
    };
  }, []);

  useEffect(() => {
    if (!exiting) return undefined;

    const center = centerRef.current;
    const loader = loaderRef.current;
    if (center) {
      center.style.opacity = '0';
      center.style.transform = 'translateY(-12px)';
    }
    if (loader) {
      loader.style.transition = `transform ${EXIT_MS}ms cubic-bezier(.22,1,.36,1)`;
      loader.style.transform = 'translateY(-100%)';
    }

    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem('portfolio_loader_seen', '1');
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
      onComplete?.();
    }, EXIT_MS);
    return () => clearTimeout(timer);
  }, [exiting, onComplete]);

  return (
    <div className="page-loader" ref={loaderRef} aria-hidden="true">
      <div className="loader-center" ref={centerRef}>
        <div className="loader-brand">
          <LogoMark size="1.875rem" color="var(--accent-from)" />
          {SITE.shortName}
        </div>
        <p className="loader-tagline">{SITE.tagline}</p>
      </div>
      <div className="loader-progress">
        <div className="loader-track">
          <div className="loader-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="loader-meta">
          <span>Loading</span>
          <span className="loader-counter">{String(progress).padStart(3, '0')}</span>
        </div>
      </div>
    </div>
  );
}
