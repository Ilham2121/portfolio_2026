import { useState, useEffect } from 'react';
import { LogoMark, GridMenu } from '../icons/Icons';
import { useClock } from '../../hooks/useClock';
import { useLenis } from '../../hooks/useLenis';
import { useActiveSection } from '../../hooks/useActiveSection';
import { SITE, NAV_ITEMS } from '../../data/content';
import '../../styles/header.css';

const SECTION_IDS = NAV_ITEMS.map((item) => item.target).filter((t) => t !== 'contact');

export default function Header({ ready, onOpenNav, onOpenModal }) {
  const { time, date } = useClock();
  const { scrollTo } = useLenis();
  const activeSection = useActiveSection(SECTION_IDS, 160);
  const [scrolled, setScrolled] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => {
      setRevealed(true);
    }, 150);
    return () => clearTimeout(timer);
  }, [ready]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleNavClick(item) {
    if (item.target === 'contact') {
      onOpenModal?.();
    } else {
      scrollTo(item.target);
    }
  }

  return (
    <header className={`site-header ${revealed ? 'revealed' : ''} ${scrolled ? 'scrolled' : ''}`}>
      <div className="shell header-inner">
        <button
          className="header-brand"
          onClick={() => scrollTo('home')}
          aria-label={`${SITE.name} — Home`}
        >
          <LogoMark size="1.25rem" color="var(--accent)" />
          <span>{SITE.shortName}</span>
        </button>

        <nav className="header-nav" aria-label="Primary navigation">
          <ul>
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeSection === item.target;
              return (
                <li key={item.label}>
                  <button
                    onClick={() => handleNavClick(item)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className="header-nav-link"
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-right">
          <div className="clock-chip" aria-label={`Current time: ${time}`}>
            <span className="clock-label">Local time</span>
            <span className="clock-time">{time}</span>
            <span className="clock-sep" aria-hidden="true">•</span>
            <span className="clock-date">{date}</span>
          </div>
          <button className="menu-btn" onClick={onOpenNav} aria-label="Open navigation menu">
            <GridMenu />
            <span className="menu-btn-text">Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
