import { useMemo } from 'react';
import { Briefcase, Calendar, CheckCircle } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { WORK_EXPERIENCE } from '../../data/content';
import { sortExperiencesNewestFirst, formatPeriodFromDates } from '../../utils/experienceDate';
import { resolveText } from '../../utils/url';
import Eyebrow from '../ui/Eyebrow';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';

export default function Experience() {
  const { data: expData } = usePortfolioData('experience', null);

  const eyebrow = resolveText(expData?.meta?.eyebrow, WORK_EXPERIENCE.eyebrow);
  const heading = resolveText(expData?.meta?.heading, WORK_EXPERIENCE.heading);
  const subheading = resolveText(expData?.meta?.subheading, WORK_EXPERIENCE.subheading);
  const items = useMemo(
    () => sortExperiencesNewestFirst(expData?.items || WORK_EXPERIENCE.items),
    [expData?.items]
  );

  if (!items.length) return null;

  return (
    <section className="experience-section" id="experience">
      <div className="shell experience-inner">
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

        <div className="experience-list">
          {items.map((item, idx) => {
            const periodDisplay = item.period || formatPeriodFromDates(item.startDate, item.endDate, item.isCurrent);
            return (
              <RevealWrapper key={item.id || `${item.company}-${idx}`} delay={idx * 90} y={28} className="experience-card">
                <div className="exp-sidebar">
                  <div className="exp-period-badge">
                    <Calendar size=".75rem" />
                    <span>{periodDisplay}</span>
                  </div>
                  <div className="exp-meta-row">
                    {item.type && <span className="exp-type-tag">{item.type}</span>}
                    {item.location && <span className="exp-location-tag">{item.location}</span>}
                  </div>
                </div>

                <div className="exp-content">
                  <div className="exp-header">
                    <div>
                      <h3 className="exp-role">{item.role}</h3>
                      <div className="exp-company">
                        <Briefcase size=".875rem" />
                        <span>{item.company}</span>
                      </div>
                    </div>
                  </div>

                  {item.description && <p className="exp-desc">{item.description}</p>}

                  {(item.achievements || []).length > 0 && (
                    <div className="exp-achievements">
                      {item.achievements.map((ach, i) => (
                        <div key={i} className="exp-achievement-item">
                          <CheckCircle size=".875rem" className="achievement-icon" />
                          <span>{ach}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {(item.skills || []).length > 0 && (
                    <div className="exp-skills">
                      {item.skills.map((skill) => (
                        <span key={skill} className="tag-chip-light">
                          {skill}
                        </span>
                      ))}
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
