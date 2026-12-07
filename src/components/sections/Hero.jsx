import { CircleDot } from '../icons/Icons';
import { useLenis } from '../../hooks/useLenis';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { HERO } from '../../data/content';
import Eyebrow from '../ui/Eyebrow';
import PillButton from '../ui/PillButton';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';
import LiquidReveal from './LiquidReveal';
import HeroCard from './HeroCard';
import '../../styles/hero.css';

export default function Hero({ ready, onOpenModal }) {
  const { scrollTo } = useLenis();
  const { data: heroData } = usePortfolioData('hero', HERO);
  const hero = {
    ...HERO,
    ...heroData,
    lines: heroData?.lines?.length ? heroData.lines : HERO.lines,
    subtext: heroData?.subtext !== undefined ? heroData.subtext : (HERO.subtext || ''),
    cta: { ...HERO.cta, ...(heroData?.cta || {}) },
    status: { ...HERO.status, ...(heroData?.status || {}) },
    images: { ...HERO.images, ...(heroData?.images || {}) },
  };

  return (
    <section className="hero" id="home">
      <LiquidReveal baseSrc={hero.images?.base || HERO.images.base} revealSrc={hero.images?.reveal || HERO.images.reveal} />
      <div className="hero-vignette" />

      <div className="shell hero-content">
        <div className="hero-left">
          <RevealWrapper delay={200} y={10} gated ready={ready}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </RevealWrapper>

          <LineReveal
            lines={hero.lines}
            delay={250}
            lineStagger={120}
            className="hero-h1"
            as="h1"
            gated
            ready={ready}
          />

          {hero.subtext && (
            <RevealWrapper delay={420} y={12} gated ready={ready}>
              <p className="hero-subtext">{hero.subtext}</p>
            </RevealWrapper>
          )}

          <RevealWrapper delay={540} gated ready={ready}>
            <div className="cta-row">
              <PillButton variant="dark" arrow="right" onClick={onOpenModal}>
                {hero.cta.primary}
              </PillButton>
              <PillButton variant="outline" arrow="right" onClick={() => scrollTo('works')}>
                {hero.cta.secondary}
              </PillButton>
            </div>
          </RevealWrapper>
        </div>

        <div className="hero-right">
          <RevealWrapper delay={400} y={16} scale={0.96} gated ready={ready}>
            <HeroCard />
          </RevealWrapper>


        </div>
      </div>

      {/* Proportional & Useful Interactive Hint Capsule */}
      <RevealWrapper delay={750} y={8} gated ready={ready} className="hero-hint-wrapper">
        <div className="hero-interactive-hint">
          <span className="hint-pulse" />
          <span>Available for opportunities</span>
        </div>
      </RevealWrapper>

      <RevealWrapper delay={900} y={0} gated ready={ready} className="shell hero-status">
        <span>{hero.status.left}</span>
        <span className="hero-status-center">{hero.status.center}</span>
        <span className="hero-status-right">{hero.status.right} ↓</span>
      </RevealWrapper>
    </section>
  );
}
