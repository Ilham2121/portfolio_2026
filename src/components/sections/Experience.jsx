import { useMemo } from 'react';
import { Briefcase, Calendar, CheckCircle } from '../icons/Icons';
import { usePortfolioData } from '../../hooks/usePortfolioData';
import { WORK_EXPERIENCE } from '../../data/content';
import { sortExperiencesNewestFirst, formatPeriodFromDates } from '../../utils/experienceDate';
import Eyebrow from '../ui/Eyebrow';
import LineReveal from '../ui/LineReveal';
import RevealWrapper from '../ui/RevealWrapper';

export default function Experience() {
  const { data: expData } = usePortfolioData('experience', null);

  const eyebrow = expData?.meta?.eyebrow || WORK_EXPERIENCE.eyebrow;
  const heading = expData?.meta?.heading || WORK_EXPERIENCE.heading;
  const subheading = expData?.meta?.subheading || WORK_EXPERIENCE.subheading;
  const rawItems = expData?.items || WORK_EXPERIENCE.items;
  const items = useMemo(() => sortExperiencesNewestFirst(rawItems), [rawItems]);

  return (
    <section className="experience-section" id="experience">
      <div className="shell experience-inner">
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

        <div className="experience-list">
          {items.map((item, idx) => {
            const periodDisplay = item.period || formatPeriodFromDates(item.startDate, item.endDate, item.isCurrent);
            return (
              <RevealWrapper key={item.id || `${item.company}-${idx}`} delay={idx * 100} y={32} className="experience-card">
                <div className="exp-sidebar">
                  <div className="exp-period-badge">
                    <Calendar size=".75rem" />
                    <span>{periodDisplay}</span>
                  </div>
                <div className="exp-meta-row">
                  <span className="exp-type-tag">{item.type}</span>
                  <span className="exp-location-tag">{item.location}</span>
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

                <p className="exp-desc">{item.description}</p>

                <div className="exp-achievements">
                  {(item.achievements || []).map((ach, i) => (
                    <div key={i} className="exp-achievement-item">
                      <CheckCircle size=".875rem" className="achievement-icon" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>

                  <div className="exp-skills">
                    {(item.skills || []).map((skill) => (
                      <span key={skill} className="tag-chip-light">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
