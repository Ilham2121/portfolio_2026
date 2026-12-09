import { Cpu } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { TECH_STACK } from '../../data/content';
import { resolveText } from '../../utils/url';
import Eyebrow from '../ui/Eyebrow';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';

export default function TechStack() {
  const { data: techData } = usePortfolioData('skills', null);

  const eyebrow = resolveText(techData?.meta?.eyebrow, TECH_STACK.eyebrow);
  const heading = resolveText(techData?.meta?.heading, TECH_STACK.heading);
  const row1Source = techData?.row1 || TECH_STACK.row1;
  const row2Source = techData?.row2 || TECH_STACK.row2;
  const categories = techData?.categories || TECH_STACK.categories;

  if (!row1Source.length && !row2Source.length && !categories.length) {
    return null;
  }

  const row1Items = row1Source.length ? [...row1Source, ...row1Source, ...row1Source] : [];
  const row2Items = row2Source.length ? [...row2Source, ...row2Source, ...row2Source] : [];

  return (
    <section className="tech-section" id="tech-stack">
      {(eyebrow || heading) && (
        <div className="shell tech-header">
          {eyebrow && (
            <RevealWrapper>
              <Eyebrow bordered>{eyebrow}</Eyebrow>
            </RevealWrapper>
          )}
          {heading && (
            <LineReveal
              lines={[heading]}
              delay={120}
              className="tech-h2"
            />
          )}
        </div>
      )}

      {row1Items.length > 0 && (
        <div className="marquee-wrapper" aria-label="Core technologies">
          <div className="marquee-track track-left">
            {row1Items.map((tech, i) => (
              <div
                key={`r1-${tech.id || tech.name}-${i}`}
                className={`tech-badge ${tech.highlight ? 'highlight' : ''}`}
                aria-hidden={i >= row1Source.length ? 'true' : undefined}
              >
                <span className="tech-dot" />
                <span className="tech-name">{tech.name}</span>
                <span className="tech-cat">{tech.category}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {row2Items.length > 0 && (
        <div className="marquee-wrapper mt-marquee" aria-label="Additional tools and platforms">
          <div className="marquee-track track-right">
            {row2Items.map((tech, i) => (
              <div
                key={`r2-${tech.id || tech.name}-${i}`}
                className={`tech-badge ${tech.highlight ? 'highlight' : ''}`}
                aria-hidden={i >= row2Source.length ? 'true' : undefined}
              >
                <span className="tech-dot" />
                <span className="tech-name">{tech.name}</span>
                <span className="tech-cat">{tech.category}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {categories.length > 0 && (
        <div className="shell tech-domains-grid">
          {categories.map((cat, idx) => (
            <RevealWrapper key={cat.id || cat.title} delay={idx * 90} y={24} className="tech-domain-card">
              <div className="domain-card-top">
                <div className="domain-card-icon">
                  <Cpu size="1.25rem" />
                </div>
                <h3 className="domain-card-title">{cat.title}</h3>
              </div>
              <p className="domain-card-desc">{cat.description}</p>
              <div className="domain-card-skills">
                {(cat.skills || []).map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </RevealWrapper>
          ))}
        </div>
      )}
    </section>
  );
}
