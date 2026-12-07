import { useState } from 'react';
import { LogoMark, ArrowUpRight, XIcon, GitHubIcon, ExternalLink } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { PORTFOLIO } from '../../data/content';
import Eyebrow from '../ui/Eyebrow';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';

export default function Portfolio() {
  const { data: portData } = usePortfolioData('portfolio', null);
  const items = portData?.items || PORTFOLIO;
  const [expandedId, setExpandedId] = useState(null);

  function toggleExpand(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <section className="portfolio" id="works">
      <div className="shell portfolio-inner">
        <div className="portfolio-header">
          <RevealWrapper>
            <Eyebrow bordered>Portfolio</Eyebrow>
          </RevealWrapper>
          <LineReveal
            lines={['Selected Work']}
            delay={120}
            className="portfolio-h2"
          />
        </div>

        <ul className="portfolio-grid">
          {items.map((item, idx) => {
            const itemId = item.id || `port-${idx}`;
            const isExpanded = expandedId === itemId;

            return (
              <RevealWrapper key={itemId} as="li" delay={idx * 90} y={48}>
                <article className={`portfolio-card ${isExpanded ? 'is-expanded' : ''}`}>
                  <div className="portfolio-meta">
                    <span>{item.category} — {item.year}</span>
                    <button
                      type="button"
                      className={`portfolio-badge ${isExpanded ? 'is-active' : ''}`}
                      onClick={() => toggleExpand(itemId)}
                      aria-expanded={isExpanded}
                      aria-label={isExpanded ? `Tutup detail ${item.name}` : `Buka detail ${item.name}`}
                      title={isExpanded ? 'Tutup detail' : 'Buka detail'}
                    >
                      {isExpanded ? <XIcon size=".875rem" /> : <ArrowUpRight />}
                    </button>
                  </div>

                  <div className="portfolio-center">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="portfolio-cover-img" />
                    ) : (
                      <LogoMark size="4.5rem" />
                    )}
                  </div>
                  {!item.image && <span className="portfolio-reg">®</span>}

                  {/* Preview: only project title shown */}
                  <div className="portfolio-bottom">
                    <h3>{item.name}</h3>
                  </div>

                  {/* Details Overlay: Description, Tags, and optional links */}
                  <div
                    className={`portfolio-details-overlay ${isExpanded ? 'is-open' : ''}`}
                    aria-hidden={!isExpanded}
                  >
                    <div className="portfolio-details-inner">
                      <div className="portfolio-details-header">
                        <span className="portfolio-details-tagline">{item.category} — {item.year}</span>
                        <h3 className="portfolio-details-title">{item.name}</h3>
                      </div>

                      {item.description && (
                        <p className="portfolio-details-desc">{item.description}</p>
                      )}

                      {item.tags && item.tags.length > 0 && (
                        <div className="portfolio-tags">
                          {item.tags.map((tag) => (
                            <span key={tag} className="tag-chip">{tag}</span>
                          ))}
                        </div>
                      )}

                      {(item.githubUrl || item.liveUrl || item.link) && (
                        <div className="portfolio-details-actions">
                          {item.githubUrl && (
                            <a
                              href={item.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="portfolio-action-btn portfolio-btn-github"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <GitHubIcon size=".875rem" />
                              <span>GitHub</span>
                            </a>
                          )}
                          {(item.liveUrl || item.link) && (
                            <a
                              href={item.liveUrl || item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="portfolio-action-btn portfolio-btn-live"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <ExternalLink size=".875rem" />
                              <span>Live Project</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </RevealWrapper>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
