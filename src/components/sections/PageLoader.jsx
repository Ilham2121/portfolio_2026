import { useState, useEffect, useRef } from 'react';
import { LogoMark } from '../icons/Icons';
import { SITE } from '../../data/content';
import '../../styles/loader.css';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const FILL_MS = 1300;

export default function PageLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const startRef = useRef(null);
  const loaderRef = useRef(null);
  const centerRef = useRef(null);

  useEffect(() => {
    startRef.current = performance.now();

    function tick(now) {
      const elapsed = now - startRef.current;
      const t = Math.min(elapsed / FILL_MS, 1);
      const p = Math.round(easeInOutCubic(t) * 100);
      setProgress(p);

      if (p < 100) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => setExiting(true), 100);
      }
    }

    requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (!exiting) return;

    const center = centerRef.current;
    const loader = loaderRef.current;
    if (center) {
      center.style.opacity = '0';
      center.style.transform = 'translateY(-12px)';
    }
    if (loader) {
      loader.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)';
      loader.style.transform = 'translateY(-100%)';
    }

    const timer = setTimeout(() => onComplete?.(), 700);
    return () => clearTimeout(timer);
  }, [exiting, onComplete]);

  return (
    <div className="page-loader" ref={loaderRef}>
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
