import { useLenis } from '../../hooks/useLenis';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { HERO } from '../../data/content';
import { resolveText } from '../../utils/url';
import Eyebrow from '../ui/Eyebrow';
import PillButton from '../ui/PillButton';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';
import LiquidReveal from './LiquidReveal';
import '../../styles/hero.css';

export default function Hero({ ready, onOpenModal }) {
  const { scrollTo } = useLenis();
  const { data: heroData } = usePortfolioData('hero', HERO);
  const hero = {
    ...HERO,
    ...heroData,
    eyebrow: resolveText(heroData?.eyebrow, HERO.eyebrow),
    lines: heroData?.lines?.length ? heroData.lines : HERO.lines,
    subtext: resolveText(heroData?.subtext, HERO.subtext || ''),
    availability: resolveText(heroData?.availability, HERO.availability),
    cta: {
      primary: resolveText(heroData?.cta?.primary, HERO.cta.primary),
      secondary: resolveText(heroData?.cta?.secondary, HERO.cta.secondary),
    },
    status: {
      left: resolveText(heroData?.status?.left, HERO.status.left),
      center: resolveText(heroData?.status?.center, HERO.status.center),
      right: resolveText(heroData?.status?.right, HERO.status.right),
    },
    images: { ...HERO.images, ...(heroData?.images || {}) },
  };

  const hasStatus = Boolean(hero.status.left || hero.status.center || hero.status.right);

  return (
    <section className="hero" id="home">
      <LiquidReveal
        baseSrc={hero.images?.base || HERO.images.base}
        revealSrc={hero.images?.reveal || HERO.images.reveal}
      />
      <div className="hero-vignette" />

      <div className="shell hero-content">
        <div className="hero-left">
          {hero.eyebrow && (
            <RevealWrapper delay={180} y={10} gated ready={ready}>
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </RevealWrapper>
          )}

          <LineReveal
            lines={hero.lines}
            delay={220}
            lineStagger={110}
            className="hero-h1"
            as="h1"
            gated
            ready={ready}
          />

          {hero.subtext && (
            <RevealWrapper delay={380} y={12} gated ready={ready}>
              <p className="hero-subtext">{hero.subtext}</p>
            </RevealWrapper>
          )}

          {(hero.cta.primary || hero.cta.secondary) && (
            <RevealWrapper delay={480} gated ready={ready}>
              <div className="cta-row">
                {hero.cta.primary && (
                  <PillButton variant="dark" arrow="right" onClick={onOpenModal}>
                    {hero.cta.primary}
                  </PillButton>
                )}
                {hero.cta.secondary && (
                  <PillButton variant="outline" arrow="right" onClick={() => scrollTo('works')}>
                    {hero.cta.secondary}
                  </PillButton>
                )}
              </div>
            </RevealWrapper>
          )}
        </div>
      </div>

      {hero.availability && (
        <RevealWrapper delay={680} y={8} gated ready={ready} className="hero-hint-wrapper">
          <div className="hero-interactive-hint">
            <span className="hint-pulse" />
            <span>{hero.availability}</span>
          </div>
        </RevealWrapper>
      )}

      {hasStatus && (
        <RevealWrapper delay={780} y={0} gated ready={ready} className="shell hero-status">
          <span>{hero.status.left}</span>
          <span className="hero-status-center">{hero.status.center}</span>
          {hero.status.right && (
            <span className="hero-status-right">{hero.status.right} ↓</span>
          )}
        </RevealWrapper>
      )}
    </section>
  );
}
