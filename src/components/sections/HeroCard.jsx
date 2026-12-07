import { useState, useRef } from 'react';
import { LogoMark, ArrowRight } from '../icons/Icons';
import { HERO_CARD_ITEMS } from '../../data/content';

export default function HeroCard() {
  const [index, setIndex] = useState(0);
  const slotRef = useRef(null);

  function animateSwap(dir, newIndex) {
    const slot = slotRef.current;
    if (!slot) return;
    slot.style.transition = 'opacity .3s, transform .3s';
    slot.style.opacity = '0';
    slot.style.transform = `translateY(${dir > 0 ? '-14' : '14'}px)`;

    setTimeout(() => {
      setIndex(newIndex);
      slot.style.transform = `translateY(${dir > 0 ? '14' : '-14'}px)`;
      requestAnimationFrame(() => {
        slot.style.opacity = '1';
        slot.style.transform = 'translateY(0)';
      });
    }, 200);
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
            <div className="hero-card-slot" ref={slotRef}>
              <div className="hero-card-caption">{item.caption}</div>
              <div className="hero-card-title">{item.title}</div>
            </div>
            <div className="hero-card-bottom">
              <div className="hero-card-dots">
                {HERO_CARD_ITEMS.map((_, i) => (
                  <span key={i} className={`hero-card-dot ${i === index ? 'active' : 'inactive'}`} />
                ))}
              </div>
              <div className="hero-card-nav">
                <button onClick={prev} aria-label="Previous">
                  <ArrowRight size=".75rem" style={{ transform: 'rotate(180deg)' }} />
                </button>
                <button onClick={next} aria-label="Next">
                  <ArrowRight size=".75rem" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
