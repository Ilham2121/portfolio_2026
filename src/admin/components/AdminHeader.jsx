import { useNavigate, useLocation } from 'react-router-dom';
import { apiLogout } from '../hooks/useAdminApi';

const TITLE_MAP = {
  '/admin/dashboard': 'Dashboard',
  '/admin/hero': 'Hero & Photo',
  '/admin/about': 'About Me',
  '/admin/skills': 'Skills / Tools',
  '/admin/experience': 'Work Experience',
  '/admin/portfolio': 'Portfolio',
  '/admin/credentials': 'Credentials',
  '/admin/activities': 'Activities',
  '/admin/writing': 'Writing',
  '/admin/stats': 'Statistics',
  '/admin/footer': 'Footer',
};

export default function AdminHeader({ onOpenMobileNav }) {
  const navigate = useNavigate();
  const location = useLocation();
  const title = TITLE_MAP[location.pathname] || 'Admin';

  async function handleLogout() {
    await apiLogout();
    navigate('/admin/login');
  }

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <button
          type="button"
          className="admin-btn outline small admin-mobile-menu-btn"
          onClick={onOpenMobileNav}
          aria-label="Buka menu navigasi"
        >
          ☰
        </button>
        <h1 className="admin-header-title">{title}</h1>
      </div>
      <div className="admin-header-right">
        <span className="admin-header-role">Administrator</span>
        <button type="button" className="admin-btn outline small" onClick={handleLogout}>
          Keluar
        </button>
      </div>
    </header>
  );
}
