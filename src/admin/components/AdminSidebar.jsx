import { NavLink } from 'react-router-dom';
import { LogoMark } from '../../components/icons/Icons';

const NAV_SECTIONS = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: '◈' },
  { path: '/admin/hero', label: 'Hero & Photo', icon: '◐' },
  { path: '/admin/about', label: 'About Me', icon: '◎' },
  { path: '/admin/skills', label: 'Skills / Tools', icon: '⬡' },
  { path: '/admin/experience', label: 'Experience', icon: '▣' },
  { path: '/admin/portfolio', label: 'Portfolio', icon: '◧' },
  { path: '/admin/credentials', label: 'Credentials', icon: '◆' },
  { path: '/admin/activities', label: 'Activities', icon: '✦' },
  { path: '/admin/writing', label: 'Writing', icon: '▤' },
  { path: '/admin/stats', label: 'Stats', icon: '▥' },
  { path: '/admin/footer', label: 'Footer', icon: '▨' },
];

export default function AdminSidebar({ collapsed, mobileOpen, onToggle, onCloseMobile }) {
  return (
    <aside className={`admin-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="admin-sidebar-brand">
        <LogoMark size="1.5rem" color="var(--accent)" />
        {(!collapsed || mobileOpen) && <span>Admin Panel</span>}
        <button
          type="button"
          className="admin-sidebar-toggle"
          onClick={mobileOpen ? onCloseMobile : onToggle}
          aria-label="Toggle sidebar"
        >
          {mobileOpen ? '×' : collapsed ? '▸' : '◂'}
        </button>
      </div>

      <nav className="admin-sidebar-nav">
        {NAV_SECTIONS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={item.label}
            onClick={() => onCloseMobile?.()}
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
          >
            <span className="admin-nav-icon">{item.icon}</span>
            {(!collapsed || mobileOpen) && <span className="admin-nav-label">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {(!collapsed || mobileOpen) && (
        <div className="admin-sidebar-footer">
          <a href="/" className="admin-nav-item" target="_blank" rel="noopener noreferrer">
            <span className="admin-nav-icon">↗</span>
            <span className="admin-nav-label">Lihat Website</span>
          </a>
        </div>
      )}
    </aside>
  );
}
