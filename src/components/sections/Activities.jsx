import { Sparkles, EyeIcon, ArrowUpRight } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { ACTIVITIES } from '../../data/content';
import { normalizeUrl, resolveText } from '../../utils/url';
import Eyebrow from '../ui/Eyebrow';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';

export default function Activities({ onPreviewDoc }) {
  const { data: actData } = usePortfolioData('activities', null);

  const eyebrow = resolveText(actData?.meta?.eyebrow, ACTIVITIES.eyebrow);
  const heading = resolveText(actData?.meta?.heading, ACTIVITIES.heading);
  const subheading = resolveText(actData?.meta?.subheading, ACTIVITIES.subheading);
  const items = actData?.items || ACTIVITIES.items;

  if (!items || items.length === 0) return null;

  const gridModifier = items.length === 1
    ? 'is-single'
    : items.length === 2
      ? 'is-two'
      : items.length === 3
        ? 'is-three'
        : '';

  return (
    <section className="activities-section" id="activities">
      <div className="shell activities-inner">
        {(eyebrow || heading || subheading) && (
          <div className="section-head-center">
            {eyebrow && (
              <RevealWrapper>
                <Eyebrow bordered>{eyebrow}</Eyebrow>
              </RevealWrapper>
            )}
            {heading && (
              <LineReveal
                lines={[heading]}
                delay={120}
                className="section-title-h2"
              />
            )}
            {subheading && (
              <RevealWrapper delay={200} y={10}>
                <p className="section-subhead">{subheading}</p>
              </RevealWrapper>
            )}
          </div>
        )}

        <div className={`activities-grid ${gridModifier}`}>
          {items.map((act, idx) => {
            const role = resolveText(act.role);
            const event = resolveText(act.event);
            const badge = resolveText(act.badge);
            const year = resolveText(act.year);
            const description = resolveText(act.description);
            const linkHref = normalizeUrl(act.link);
            const hasImage = Boolean(act.image);
            const hasActions = Boolean(hasImage || linkHref);

            return (
              <RevealWrapper key={act.id || `${role}-${idx}`} delay={idx * 80} y={24} className="activity-card">
                <div className="activity-card-header">
                  <div className="activity-badge-group">
                    {badge && <span className="activity-type-badge">{badge}</span>}
                    {year && <span className="activity-year">{year}</span>}
                  </div>
                  <div className="activity-icon-wrap">
                    <Sparkles size="1rem" />
                  </div>
                </div>

                <div className="activity-card-body">
                  <h3 className="activity-role">{role}</h3>
                  {event && <div className="activity-event">{event}</div>}
                  {description && <p className="activity-desc">{description}</p>}
                </div>

                <div className="activity-card-footer">
                  {(act.tags || []).length > 0 && (
                    <div className="activity-tags">
                      {act.tags.map((tag) => (
                        <span key={tag} className="tag-chip-light">{resolveText(tag)}</span>
                      ))}
                    </div>
                  )}

                  {hasActions && (
                    <div className="activity-card-actions">
                      {hasImage && (
                        <button
                          type="button"
                          className="activity-action-btn"
                          onClick={() => onPreviewDoc?.({
                            image: act.image,
                            title: role || event,
                            subtitle: [event, year].filter(Boolean).join(' • '),
                            badge,
                          })}
                        >
                          <EyeIcon size=".95rem" />
                          <span>Preview Document</span>
                        </button>
                      )}
                      {linkHref && (
                        <a
                          href={linkHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="activity-action-btn"
                        >
                          <span>View Link</span>
                          <ArrowUpRight size=".875rem" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </RevealWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
