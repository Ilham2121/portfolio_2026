import { useState, useCallback } from 'react';
import { LogoMark, ArrowUpRight, XIcon, GitHubIcon, ExternalLink } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { PORTFOLIO } from '../../data/content';
import { normalizeUrl, resolveText } from '../../utils/url';
import Eyebrow from '../ui/Eyebrow';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';
import CardCarousel from '../ui/CardCarousel';

export default function Portfolio() {
  const { data: portData } = usePortfolioData('portfolio', null);
  const eyebrow = resolveText(portData?.meta?.eyebrow, 'Portfolio');
  const heading = resolveText(portData?.meta?.heading, 'Selected Work');
  const subheading = resolveText(portData?.meta?.subheading, '');
  const items = portData?.items || PORTFOLIO;
  const [expandedId, setExpandedId] = useState(null);

  const handleSlideChange = useCallback(() => {
    setExpandedId(null);
  }, []);

  if (!items || items.length === 0) return null;

  function toggleExpand(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  function handleCardClick(e, itemId, isActive, focusSlide) {
    if (e.target.closest('a, button')) return;
    if (!isActive) {
      focusSlide();
      return;
    }
    toggleExpand(itemId);
  }

  function handleBadgeClick(itemId, isActive, focusSlide) {
    if (!isActive) {
      focusSlide();
      setExpandedId(itemId);
      return;
    }
    toggleExpand(itemId);
  }

  function handleCardKeyDown(e, itemId) {
    if (e.key === 'Escape' && expandedId === itemId) {
      setExpandedId(null);
    }
  }

  return (
    <section className="portfolio" id="works">
      <div className="shell portfolio-inner">
        {(eyebrow || heading || subheading) && (
          <div className="portfolio-header">
            {eyebrow && (
              <RevealWrapper>
                <Eyebrow bordered>{eyebrow}</Eyebrow>
              </RevealWrapper>
            )}
            {heading && (
              <LineReveal
                lines={[heading]}
                delay={120}
                className="portfolio-h2"
              />
            )}
            {subheading && (
              <RevealWrapper delay={200} y={10}>
                <p className="section-subhead">{subheading}</p>
              </RevealWrapper>
            )}
          </div>
        )}

        <RevealWrapper delay={160} y={24}>
          <CardCarousel
            items={items}
            variant="panoramic"
            ariaLabel="Selected Work portfolio showcase"
            itemLabel="project"
            loop
            onActiveChange={handleSlideChange}
            renderItem={(item, idx, { isActive, focusSlide }) => {
              const itemId = item.id || `port-${idx}`;
              const isExpanded = expandedId === itemId && isActive;
              const githubHref = normalizeUrl(item.githubUrl);
              const liveHref = normalizeUrl(item.liveUrl || item.link);
              const projectName = resolveText(item.name);

              return (
                <article
                  className={`portfolio-card ${isExpanded ? 'is-expanded' : ''} ${isActive ? 'is-focused' : ''}`}
                  onClick={(e) => handleCardClick(e, itemId, isActive, focusSlide)}
                  onKeyDown={(e) => handleCardKeyDown(e, itemId)}
                >
                  <div className="portfolio-meta">
                    <span>{item.category} — {item.year}</span>
                    <button
                      type="button"
                      className={`portfolio-badge ${isExpanded ? 'is-active' : ''}`}
                      onClick={() => handleBadgeClick(itemId, isActive, focusSlide)}
                      aria-expanded={isExpanded}
                      aria-label={isExpanded ? `Close details for ${projectName}` : `Open details for ${projectName}`}
                      title={isExpanded ? 'Close details' : 'View details'}
                    >
                      {isExpanded ? <XIcon size=".875rem" /> : <ArrowUpRight />}
                    </button>
                  </div>

                  <div className="portfolio-center">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={projectName}
                        className="portfolio-cover-img"
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        draggable="false"
                      />
                    ) : (
                      <LogoMark size="4.5rem" />
                    )}
                  </div>
                  {!item.image && <span className="portfolio-reg" aria-hidden="true">®</span>}

                  <div className="portfolio-bottom">
                    <h3>{projectName}</h3>
                    {!isActive && (
                      <span className="portfolio-peek-hint" aria-hidden="true">View project</span>
                    )}
                  </div>

                  <div
                    className={`portfolio-details-overlay ${isExpanded ? 'is-open' : ''}`}
                    aria-hidden={!isExpanded}
                    inert={!isExpanded}
                  >
                    <div className="portfolio-details-inner">
                      <div className="portfolio-details-header">
                        <span className="portfolio-details-tagline">{item.category} — {item.year}</span>
                        <h3 className="portfolio-details-title">{projectName}</h3>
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

                      {(githubHref || liveHref) && (
                        <div className="portfolio-details-actions">
                          {githubHref && (
                            <a
                              href={githubHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="portfolio-action-btn portfolio-btn-github"
                            >
                              <GitHubIcon size=".875rem" />
                              <span>GitHub</span>
                            </a>
                          )}
                          {liveHref && (
                            <a
                              href={liveHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="portfolio-action-btn portfolio-btn-live"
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
              );
            }}
          />
        </RevealWrapper>
      </div>
    </section>
  );
}
