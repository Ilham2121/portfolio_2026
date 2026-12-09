import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiGet } from '../hooks/useAdminApi';

const SECTIONS = [
  { key: 'hero', route: 'hero', label: 'Hero & Photo', icon: '◐', type: 'singleton' },
  { key: 'about', route: 'about', label: 'About Me', icon: '◎', type: 'singleton' },
  { key: 'skills', route: 'skills', label: 'Skills / Tools', icon: '⬡', type: 'crud' },
  { key: 'experience', route: 'experience', label: 'Work Experience', icon: '▣', type: 'crud' },
  { key: 'portfolio', route: 'portfolio', label: 'Portfolio', icon: '◧', type: 'crud' },
  { key: 'certifications', route: 'credentials', label: 'Credentials', icon: '◆', type: 'crud', optional: true },
  { key: 'activities', route: 'activities', label: 'Activities', icon: '✦', type: 'crud', optional: true },
  { key: 'writing', route: 'writing', label: 'Writing', icon: '▤', type: 'crud', optional: true },
  { key: 'stats', route: 'stats', label: 'Stats', icon: '▥', type: 'crud', optional: true },
  { key: 'footer', route: 'footer', label: 'Footer', icon: '▨', type: 'singleton' },
];

export default function DashboardPage() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    apiGet('site').then((siteData) => {
      if (!siteData) return;
      const next = {};
      for (const s of SECTIONS) {
        const data = siteData[s.key];
        if (s.type === 'crud') {
          if (s.key === 'skills') {
            const total = (data?.row1?.length || 0) + (data?.row2?.length || 0);
            next[s.key] = total;
          } else {
            next[s.key] = data?.items?.length || 0;
          }
        } else {
          next[s.key] = data ? 'configured' : 'default';
        }
      }
      setCounts(next);
    });
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-page-intro">
        <h2>Selamat datang di Admin Panel</h2>
        <p>Kelola seluruh konten portfolio Anda dari sini. Section opsional yang masih 0 item otomatis disembunyikan di halaman publik sampai Anda mengisinya.</p>
      </div>

      <div className="admin-dashboard-grid">
        {SECTIONS.map((s) => {
          const val = counts[s.key];
          let display = '—';
          if (val !== undefined) {
            if (typeof val === 'number') {
              display = val === 0 && s.optional ? '0 item (disembunyikan)' : `${val} item`;
            } else {
              display = val;
            }
          }

          return (
            <Link key={s.key} to={`/admin/${s.route}`} className="admin-dashboard-card">
              <span className="admin-dashboard-icon">{s.icon}</span>
              <span className="admin-dashboard-label">{s.label}</span>
              <span className="admin-dashboard-count">{display}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
