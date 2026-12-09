import { useEffect, useMemo, useRef } from 'react';
import { LogoMark, XIcon } from '../icons/Icons';
import { useLenis } from '../../hooks/useLenis';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useSiteVisibility } from '../../hooks/usePortfolioData';
import { SITE, NAV_ITEMS } from '../../data/content';
import { useClock } from '../../hooks/useClock';

export default function NavMenu({ isOpen, onClose, onOpenModal }) {
  const { time } = useClock();
  const { scrollTo } = useLenis();
  const visibility = useSiteVisibility();

  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prevFocusRef = useRef(null);

  const visibleNavItems = useMemo(
    () => NAV_ITEMS.filter((item) => !item.optionalKey || visibility[item.optionalKey]),
    [visibility]
  );

  const sectionIds = useMemo(
    () => visibleNavItems.map((item) => item.target).filter((t) => t !== 'contact'),
    [visibleNavItems]
  );

  const activeSection = useActiveSection(sectionIds, 160);

  useEffect(() => {
    if (isOpen) {
      prevFocusRef.current = document.activeElement;
      const focusTimer = setTimeout(() => closeBtnRef.current?.focus(), 60);

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          onClose();
          return;
        }
        if (e.key === 'Tab' && dialogRef.current) {
          const focusables = dialogRef.current.querySelectorAll(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          );
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        clearTimeout(focusTimer);
        document.removeEventListener('keydown', handleKeyDown);
      };
    } else if (prevFocusRef.current && typeof prevFocusRef.current.focus === 'function') {
      prevFocusRef.current.focus();
      prevFocusRef.current = null;
    }
    return undefined;
  }, [isOpen, onClose]);

  function handleNavClick(item) {
    onClose();
    if (item.target === 'contact') {
      setTimeout(() => onOpenModal?.(), 260);
    } else {
      setTimeout(() => scrollTo(item.target), 260);
    }
  }

  return (
    <div
      ref={dialogRef}
      className={`nav-menu ${isOpen ? 'open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation menu"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <div className="shell nav-top">
        <span className="nav-brand">
          <LogoMark size="1.25rem" color="var(--accent-from)" />
          {SITE.shortName}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          className="nav-close"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <XIcon />
          Close
        </button>
      </div>

      <nav className="nav-body shell" aria-label="Fullscreen menu navigation">
        <ul className="nav-list">
          {visibleNavItems.map((item, idx) => {
            const isCurrent = activeSection === item.target;
            return (
              <li key={item.label}>
                <button
                  type="button"
                  className="nav-item"
                  style={{ transitionDelay: `${idx * 40 + 60}ms` }}
                  onClick={() => handleNavClick(item)}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  <span className="nav-idx">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="nav-label">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="shell nav-bottom">
        <span>Local time — {time}</span>
        <button
          type="button"
          className="nav-bottom-cta"
          onClick={() => { onClose(); setTimeout(() => onOpenModal?.(), 260); }}
        >
          Get in Touch →
        </button>
      </div>
    </div>
  );
}
