import { useState, useRef, useEffect } from 'react';
import { LogoMark, ArrowRight } from '../icons/Icons';
import { HERO_CARD_ITEMS } from '../../data/content';

export default function HeroCard() {
  const [index, setIndex] = useState(0);
  const slotRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function animateSwap(dir, newIndex) {
    const slot = slotRef.current;
    if (!slot) {
      setIndex(newIndex);
      return;
    }

    if (timerRef.current) clearTimeout(timerRef.current);

    slot.style.transition = 'opacity .25s, transform .25s';
    slot.style.opacity = '0';
    slot.style.transform = `translateY(${dir > 0 ? '-12' : '12'}px)`;

    timerRef.current = setTimeout(() => {
      setIndex(newIndex);
      slot.style.transform = `translateY(${dir > 0 ? '12' : '-12'}px)`;
      requestAnimationFrame(() => {
        if (!slotRef.current) return;
        slotRef.current.style.opacity = '1';
        slotRef.current.style.transform = 'translateY(0)';
      });
    }, 180);
  }

  function next(e) {
    e?.stopPropagation();
    animateSwap(1, (index + 1) % HERO_CARD_ITEMS.length);
  }

  function prev(e) {
    e?.stopPropagation();
    animateSwap(-1, (index - 1 + HERO_CARD_ITEMS.length) % HERO_CARD_ITEMS.length);
  }

  const item = HERO_CARD_ITEMS[index];

  return (
    <div className="hero-card-wrap">
      <div className="hero-card">
        <div className="hero-card-row" onClick={next}>
          <div className="hero-card-tile">
            <LogoMark size="1.875rem" color="var(--accent-from)" />
          </div>
          <div className="hero-card-panel">
            <div className="hero-card-slot" ref={slotRef} aria-live="polite">
              <div className="hero-card-caption">{item.caption}</div>
              <div className="hero-card-title">{item.title}</div>
            </div>
            <div className="hero-card-bottom">
              <div className="hero-card-dots" aria-hidden="true">
                {HERO_CARD_ITEMS.map((_, i) => (
                  <span key={i} className={`hero-card-dot ${i === index ? 'active' : 'inactive'}`} />
                ))}
              </div>
              <div className="hero-card-nav">
                <button type="button" onClick={prev} aria-label="Previous highlight">
                  <ArrowRight size=".875rem" style={{ transform: 'rotate(180deg)' }} />
                </button>
                <button type="button" onClick={next} aria-label="Next highlight">
                  <ArrowRight size=".875rem" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
