import { useLenis } from '../../hooks/useLenis';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { ABOUT } from '../../data/content';
import Eyebrow from '../ui/Eyebrow';
import PillButton from '../ui/PillButton';
import ScrollHighlightText from '../ui/ScrollHighlightText';
import RevealWrapper from '../ui/RevealWrapper';

export default function About() {
  const { scrollTo } = useLenis();
  const { data: rawAbout } = usePortfolioData('about', ABOUT);
  const about = { ...ABOUT, ...rawAbout };
  const aboutText = about.text || [about.heading, about.headingMuted].filter(Boolean).join(' ') || ABOUT.text || `${ABOUT.heading} ${ABOUT.headingMuted}`;

  return (
    <section className="about" id="about">
      <div className="shell about-center-wrap">
        <div className="section-head-center">
          <RevealWrapper>
            <Eyebrow bordered>{about.eyebrow}</Eyebrow>
          </RevealWrapper>
        </div>

        <div className="about-statement-box">
          <ScrollHighlightText
            text={aboutText}
            className="about-text-statement"
          />

          <RevealWrapper delay={200} y={12} className="about-cta-center">
            <PillButton variant="outline" arrow="right" onClick={() => scrollTo('tech-stack')}>
              Explore Skills
            </PillButton>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}
