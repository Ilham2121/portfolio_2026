import { useEffect } from 'react';
import { LogoMark, XIcon } from '../icons/Icons';
import { useClock } from '../../hooks/useClock';
import { useLenis } from '../../hooks/useLenis';
import { useActiveSection } from '../../hooks/useActiveSection';
import { SITE, NAV_ITEMS } from '../../data/content';

const SECTION_IDS = NAV_ITEMS.map((item) => item.target).filter((t) => t !== 'contact');

export default function NavMenu({ isOpen, onClose, onOpenModal }) {
  const { time } = useClock();
  const { scrollTo, stopScroll, startScroll } = useLenis();
  const activeSection = useActiveSection(SECTION_IDS, 160);

  useEffect(() => {
    if (isOpen) {
      stopScroll();
      const handler = (e) => { if (e.key === 'Escape') onClose(); };
      document.addEventListener('keydown', handler);
      return () => document.removeEventListener('keydown', handler);
    } else {
      startScroll();
    }
  }, [isOpen, onClose, stopScroll, startScroll]);

  function handleNavClick(item) {
    onClose();
    if (item.target === 'contact') {
      setTimeout(() => onOpenModal?.(), 300);
    } else {
      setTimeout(() => scrollTo(item.target), 300);
    }
  }

  return (
    <div
      className={`nav-menu ${isOpen ? 'open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation menu"
    >
      <div className="shell nav-top">
        <span className="nav-brand">
          <LogoMark size="1.25rem" color="var(--accent-from)" />
          {SITE.shortName}
        </span>
        <button className="nav-close" onClick={onClose} aria-label="Close navigation menu">
          <XIcon />
          Close
        </button>
      </div>

      <nav className="nav-body shell" aria-label="Fullscreen menu navigation">
        <ul className="nav-list">
          {NAV_ITEMS.map((item, idx) => {
            const isCurrent = activeSection === item.target;
            return (
              <li key={item.label}>
                <button
                  className="nav-item"
                  style={{ transitionDelay: `${idx * 45 + 80}ms` }}
                  onClick={() => handleNavClick(item)}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  <span className="nav-idx">0{idx + 1}</span>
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
          className="nav-bottom-cta"
          onClick={() => { onClose(); setTimeout(() => onOpenModal?.(), 300); }}
        >
          Start a project →
        </button>
      </div>
    </div>
  );
}
