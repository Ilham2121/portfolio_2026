import { Sparkles } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { ACTIVITIES } from '../../data/content';
import Eyebrow from '../ui/Eyebrow';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';

export default function Activities() {
  const { data: actData } = usePortfolioData('activities', null);

  const eyebrow = actData?.meta?.eyebrow || ACTIVITIES.eyebrow;
  const heading = actData?.meta?.heading || ACTIVITIES.heading;
  const subheading = actData?.meta?.subheading || ACTIVITIES.subheading;
  const items = actData?.items || ACTIVITIES.items;

  return (
    <section className="activities-section" id="activities">
      <div className="shell activities-inner">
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

        <div className="activities-grid">
          {items.map((act, idx) => (
            <RevealWrapper key={act.id || `${act.role}-${idx}`} delay={idx * 80} y={24} className="activity-card">
              <div className="activity-card-header">
                <div className="activity-badge-group">
                  <span className="activity-type-badge">{act.badge}</span>
                  <span className="activity-year">{act.year}</span>
                </div>
                <div className="activity-icon-wrap">
                  <Sparkles size="1rem" />
                </div>
              </div>

              <div className="activity-card-body">
                <h3 className="activity-role">{act.role}</h3>
                <div className="activity-event">{act.event}</div>
                <p className="activity-desc">{act.description}</p>
              </div>

              <div className="activity-card-footer">
                <div className="activity-tags">
                  {(act.tags || []).map((tag) => (
                    <span key={tag} className="tag-chip-light">{tag}</span>
                  ))}
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
