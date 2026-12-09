import { useState, useEffect } from 'react';

export function useActiveSection(sectionIds, offset = 160) {
  const key = sectionIds.join('|');
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const ids = key ? key.split('|') : [];
    let rafId = 0;

    function handleScroll() {
      if (rafId) cancelAnimationFrame(rafId);

      rafId = requestAnimationFrame(() => {
        const scrollPos = window.scrollY + offset;
        for (let i = ids.length - 1; i >= 0; i--) {
          const id = ids[i];
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            const top = rect.top + window.scrollY;
            if (scrollPos >= top) {
              setActiveSection(id);
              return;
            }
          }
        }
        setActiveSection(ids[0] || 'home');
      });
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [key, offset]);

  return activeSection;
}
