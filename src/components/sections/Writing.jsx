import { ArrowUpRight } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { WRITING } from '../../data/content';
import { normalizeUrl, resolveText } from '../../utils/url';
import Eyebrow from '../ui/Eyebrow';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';

export default function Writing() {
  const { data: writeData } = usePortfolioData('writing', null);

  const eyebrow = resolveText(writeData?.meta?.eyebrow, WRITING.eyebrow);
  const heading = resolveText(writeData?.meta?.heading, WRITING.heading);
  const subheading = resolveText(writeData?.meta?.subheading, WRITING.subheading);
  const items = writeData?.items || WRITING.items;

  if (!items || items.length === 0) return null;

  return (
    <section className="writing-section" id="writing">
      <div className="shell writing-inner">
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

        <div className="writing-list">
          {items.map((item, idx) => {
            const linkHref = normalizeUrl(item.link);
            const title = resolveText(item.title);
            const date = resolveText(item.date);
            const readTime = resolveText(item.readTime);
            const platform = resolveText(item.platform);
            const summary = resolveText(item.summary);

            const inner = (
              <div className={`writing-layout ${item.image ? 'has-thumb' : ''}`}>
                {item.image && (
                  <div className="writing-thumb-wrap">
                    <img
                      src={item.image}
                      alt={title}
                      className="writing-thumb"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}

                <div className="writing-body">
                  <div className="writing-meta">
                    {date && <span className="writing-date">{date}</span>}
                    {date && readTime && <span className="writing-dot" aria-hidden="true">•</span>}
                    {readTime && <span className="writing-readtime">{readTime}</span>}
                    {platform && <span className="writing-platform">{platform}</span>}
                  </div>

                  <div className="writing-content-group">
                    <h3 className="writing-title">{title}</h3>
                    {summary && <p className="writing-summary">{summary}</p>}
                  </div>

                  <div className="writing-bottom-row">
                    <div className="writing-tags">
                      {(item.tags || []).map((tag) => (
                        <span key={tag} className="tag-chip-light">{resolveText(tag)}</span>
                      ))}
                    </div>

                    {linkHref && (
                      <span className="writing-badge" aria-hidden="true">
                        <ArrowUpRight size="1rem" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );

            return (
              <RevealWrapper key={item.id || title} delay={idx * 80} y={24} className="writing-row">
                {linkHref ? (
                  <a
                    href={linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="writing-link"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="writing-link is-static">{inner}</div>
                )}
              </RevealWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
