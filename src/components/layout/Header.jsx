import { useState, useEffect, useMemo } from 'react';
import { LogoMark, GridMenu } from '../icons/Icons';
import { useLenis } from '../../hooks/useLenis';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useSiteVisibility } from '../../hooks/usePortfolioData';
import { SITE, NAV_ITEMS } from '../../data/content';
import ClockChip from './ClockChip';
import '../../styles/header.css';

export default function Header({ ready, onOpenNav, onOpenModal }) {
  const { scrollTo } = useLenis();
  const visibility = useSiteVisibility();

  const visibleNavItems = useMemo(
    () => NAV_ITEMS.filter((item) => !item.optionalKey || visibility[item.optionalKey]),
    [visibility]
  );

  const sectionIds = useMemo(
    () => visibleNavItems.map((item) => item.target).filter((t) => t !== 'contact'),
    [visibleNavItems]
  );

  const activeSection = useActiveSection(sectionIds, 160);
  const [scrolled, setScrolled] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!ready) return undefined;
    const timer = setTimeout(() => setRevealed(true), 120);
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
          type="button"
          className="header-brand"
          onClick={() => scrollTo('home')}
          aria-label={`${SITE.name} — Home`}
        >
          <LogoMark size="1.25rem" color="var(--accent)" />
          <span>{SITE.shortName}</span>
        </button>

        <nav className="header-nav" aria-label="Primary navigation">
          <ul>
            {visibleNavItems.map((item) => {
              const isCurrent = activeSection === item.target;
              return (
                <li key={item.label}>
                  <button
                    type="button"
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
          <ClockChip />
          <button
            type="button"
            className="menu-btn"
            onClick={onOpenNav}
            aria-label="Open navigation menu"
          >
            <GridMenu />
            <span className="menu-btn-text">Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
