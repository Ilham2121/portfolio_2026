import { ArrowUpRight } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { WRITING } from '../../data/content';
import Eyebrow from '../ui/Eyebrow';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';

export default function Writing() {
  const { data: writeData } = usePortfolioData('writing', null);

  const eyebrow = writeData?.meta?.eyebrow || WRITING.eyebrow;
  const heading = writeData?.meta?.heading || WRITING.heading;
  const subheading = writeData?.meta?.subheading || WRITING.subheading;
  const items = writeData?.items || WRITING.items;

  return (
    <section className="writing-section" id="writing">
      <div className="shell writing-inner">
        <div className="section-head-center">
          <RevealWrapper>
            <Eyebrow bordered>{eyebrow}</Eyebrow>
          </RevealWrapper>
          <LineReveal
            lines={[heading]}
            delay={120}
            className="section-title-h2"
          />
          <RevealWrapper delay={200} y={10}>
            <p className="section-subhead">{subheading}</p>
          </RevealWrapper>
        </div>

        <div className="writing-list">
          {items.map((item, idx) => (
            <RevealWrapper key={item.id || item.title} delay={idx * 80} y={24} className="writing-row">
              <a href={item.link} className="writing-link" onClick={(e) => e.preventDefault()}>
                <div className="writing-meta">
                  <span className="writing-date">{item.date}</span>
                  <span className="writing-dot">•</span>
                  <span className="writing-readtime">{item.readTime}</span>
                  <span className="writing-platform">{item.platform}</span>
                </div>

                <div className="writing-content-group">
                  <h3 className="writing-title">{item.title}</h3>
                  <p className="writing-summary">{item.summary}</p>
                </div>

                <div className="writing-bottom-row">
                  <div className="writing-tags">
                    {(item.tags || []).map((tag) => (
                      <span key={tag} className="tag-chip-light">{tag}</span>
                    ))}
                  </div>

                  <span className="writing-badge">
                    <ArrowUpRight size="1rem" />
                  </span>
                </div>
              </a>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
