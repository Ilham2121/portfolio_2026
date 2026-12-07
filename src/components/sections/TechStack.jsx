import { Cpu } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { TECH_STACK } from '../../data/content';
import Eyebrow from '../ui/Eyebrow';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';

export default function TechStack() {
  const { data: techData } = usePortfolioData('skills', null);

  const eyebrow = techData?.meta?.eyebrow || TECH_STACK.eyebrow;
  const heading = techData?.meta?.heading || TECH_STACK.heading;
  const row1Source = techData?.row1 || TECH_STACK.row1;
  const row2Source = techData?.row2 || TECH_STACK.row2;
  const categories = techData?.categories || TECH_STACK.categories;

  const row1Items = [...row1Source, ...row1Source, ...row1Source];
  const row2Items = [...row2Source, ...row2Source, ...row2Source];

  return (
    <section className="tech-section" id="tech-stack">
      <div className="shell tech-header">
        <RevealWrapper>
          <Eyebrow bordered>{eyebrow}</Eyebrow>
        </RevealWrapper>
        <LineReveal
          lines={[heading]}
          delay={120}
          className="tech-h2"
        />
      </div>

      {/* Marquee Track 1 (Leftward) */}
      <div className="marquee-wrapper">
        <div className="marquee-track track-left">
          {row1Items.map((tech, i) => (
            <div key={`r1-${i}`} className={`tech-badge ${tech.highlight ? 'highlight' : ''}`}>
              <span className="tech-dot" />
              <span className="tech-name">{tech.name}</span>
              <span className="tech-cat">{tech.category}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Track 2 (Rightward) */}
      <div className="marquee-wrapper mt-marquee">
        <div className="marquee-track track-right">
          {row2Items.map((tech, i) => (
            <div key={`r2-${i}`} className={`tech-badge ${tech.highlight ? 'highlight' : ''}`}>
              <span className="tech-dot" />
              <span className="tech-name">{tech.name}</span>
              <span className="tech-cat">{tech.category}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Domain Competency Cards */}
      <div className="shell tech-domains-grid">
        {categories.map((cat, idx) => (
          <RevealWrapper key={cat.title} delay={idx * 100} y={24} className="tech-domain-card">
            <div className="domain-card-top">
              <div className="domain-card-icon">
                <Cpu size="1.25rem" />
              </div>
              <h3 className="domain-card-title">{cat.title}</h3>
            </div>
            <p className="domain-card-desc">{cat.description}</p>
            <div className="domain-card-skills">
              {cat.skills.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </RevealWrapper>
        ))}
      </div>
    </section>
  );
}
