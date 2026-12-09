import { usePortfolioData } from '../../hooks/usePortfolioData';
import { STATS } from '../../data/content';
import RevealWrapper from '../ui/RevealWrapper';

export default function Stats() {
  const { data: statsData } = usePortfolioData('stats', null);
  const items = statsData?.items || STATS;

  if (!items || items.length === 0) return null;

  return (
    <section className="stats-section" aria-label="Highlights and statistics">
      <div className="shell stats-inner">
        <div className="stats-grid">
          {items.map((stat, idx) => (
            <RevealWrapper key={stat.id || `${stat.label}-${idx}`} delay={idx * 70} y={20} className="stat-card">
              <div className="stat-value">
                {stat.value}
                <span className="stat-suffix">{stat.suffix}</span>
              </div>
              <div className="stat-label">{stat.label}</div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
