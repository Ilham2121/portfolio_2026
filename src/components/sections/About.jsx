import { useLenis } from '../../hooks/useLenis';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { ABOUT } from '../../data/content';
import { resolveText } from '../../utils/url';
import Eyebrow from '../ui/Eyebrow';
import PillButton from '../ui/PillButton';
import ScrollHighlightText from '../ui/ScrollHighlightText';
import RevealWrapper from '../ui/RevealWrapper';

export default function About() {
  const { scrollTo } = useLenis();
  const { data: rawAbout } = usePortfolioData('about', ABOUT);
  const eyebrow = resolveText(rawAbout?.eyebrow, ABOUT.eyebrow);
  const fallbackText = [rawAbout?.heading, rawAbout?.headingMuted].filter(Boolean).join(' ') || ABOUT.text;
  const aboutText = resolveText(rawAbout?.text, fallbackText);

  if (!eyebrow && !aboutText) return null;

  return (
    <section className="about" id="about">
      <div className="shell about-center-wrap">
        {eyebrow && (
          <div className="section-head-center">
            <RevealWrapper>
              <Eyebrow bordered>{eyebrow}</Eyebrow>
            </RevealWrapper>
          </div>
        )}

        <div className="about-statement-box">
          {aboutText && (
            <ScrollHighlightText
              text={aboutText}
              className="about-text-statement"
            />
          )}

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
