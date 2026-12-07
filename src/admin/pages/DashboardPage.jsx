import { useEffect, useState } from 'react';
import { apiGet } from '../hooks/useAdminApi';

const SECTIONS = [
  { key: 'hero', label: 'Hero & Photo', icon: '◐', type: 'singleton' },
  { key: 'about', label: 'About Me', icon: '◎', type: 'singleton' },
  { key: 'skills', label: 'Skills / Tools', icon: '⬡', type: 'crud' },
  { key: 'experience', label: 'Work Experience', icon: '▣', type: 'crud' },
  { key: 'portfolio', label: 'Portfolio', icon: '◧', type: 'crud' },
  { key: 'certifications', label: 'Credentials', icon: '◆', type: 'crud' },
  { key: 'activities', label: 'Activities', icon: '✦', type: 'crud' },
  { key: 'writing', label: 'Writing', icon: '▤', type: 'crud' },
  { key: 'stats', label: 'Stats', icon: '▥', type: 'singleton' },
  { key: 'footer', label: 'Footer', icon: '▨', type: 'singleton' },
];

export default function DashboardPage() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    SECTIONS.forEach(async (s) => {
      const data = await apiGet(s.key);
      if (data) {
        if (s.type === 'crud' && data.items) {
          setCounts((p) => ({ ...p, [s.key]: data.items.length }));
        } else {
          setCounts((p) => ({ ...p, [s.key]: 'configured' }));
        }
      } else {
        setCounts((p) => ({ ...p, [s.key]: s.type === 'crud' ? 0 : 'default' }));
      }
    });
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-page-intro">
        <h2>Selamat datang di Admin Panel</h2>
        <p>Kelola seluruh konten portfolio Anda dari sini. Pilih section di sidebar atau klik card di bawah.</p>
      </div>

      <div className="admin-dashboard-grid">
        {SECTIONS.map((s) => (
          <a key={s.key} href={`/admin/${s.key === 'certifications' ? 'credentials' : s.key}`} className="admin-dashboard-card">
            <span className="admin-dashboard-icon">{s.icon}</span>
            <span className="admin-dashboard-label">{s.label}</span>
            <span className="admin-dashboard-count">
              {counts[s.key] !== undefined
                ? typeof counts[s.key] === 'number'
                  ? `${counts[s.key]} item`
                  : counts[s.key]
                : '—'}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
