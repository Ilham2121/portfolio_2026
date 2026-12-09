import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
import { apiVerify } from './hooks/useAdminApi';
import { useToast } from './hooks/useToast';
import { AdminToastContext } from './context/AdminToastContext';

import AdminSidebar from './components/AdminSidebar';
import AdminHeader from './components/AdminHeader';
import Toast from './components/Toast';

import DashboardPage from './pages/DashboardPage';
import HeroPage from './pages/HeroPage';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import ExperiencePage from './pages/ExperiencePage';
import PortfolioPage from './pages/PortfolioPage';
import CertificationsPage from './pages/CertificationsPage';
import ActivitiesPage from './pages/ActivitiesPage';
import WritingPage from './pages/WritingPage';
import StatsPage from './pages/StatsPage';
import FooterPage from './pages/FooterPage';

import '../styles/admin.css';

export default function AdminApp() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [status, setStatus] = useState('checking'); // 'checking' | 'ok' | 'unauthorized' | 'offline'
  const { toasts, addToast, dismiss } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    apiVerify().then((res) => {
      if (cancelled) return;
      setStatus(res);
      if (res === 'unauthorized') {
        navigate('/admin/login', { replace: true });
      }
    });
    return () => { cancelled = true; };
  }, [navigate]);

  function handleRetry() {
    setStatus('checking');
    apiVerify().then((res) => {
      setStatus(res);
      if (res === 'unauthorized') {
        navigate('/admin/login', { replace: true });
      }
    });
  }

  if (status === 'checking') {
    return (
      <div className="admin-loading">
        <span className="admin-spinner" />
      </div>
    );
  }

  if (status === 'offline') {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <h1 className="admin-login-title">Admin CMS Offline</h1>
          <p className="admin-login-sub">
            Backend API CMS lokal tidak aktif (normal jika diakses di Vercel). Untuk mengelola konten, jalankan <code>npm run dev:all</code> di lokal lalu build/push perubahan.
          </p>
          <div style={{ display: 'flex', gap: '.5rem', justifyContent: 'center' }}>
            <button type="button" className="admin-btn outline" onClick={handleRetry}>
              Coba Lagi
            </button>
            <Link to="/" className="admin-btn primary">
              Kembali ke Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (status !== 'ok') return null;

  return (
    <AdminToastContext.Provider value={addToast}>
      <div className={`admin-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {mobileNavOpen && (
          <div
            className="admin-sidebar-backdrop"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
        )}
        <AdminSidebar
          collapsed={sidebarCollapsed}
          mobileOpen={mobileNavOpen}
          onToggle={() => setSidebarCollapsed((p) => !p)}
          onCloseMobile={() => setMobileNavOpen(false)}
        />
        <div className="admin-main">
          <AdminHeader onOpenMobileNav={() => setMobileNavOpen(true)} />
          <div className="admin-content">
            <Routes>
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="hero" element={<HeroPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="skills" element={<SkillsPage />} />
              <Route path="experience" element={<ExperiencePage />} />
              <Route path="portfolio" element={<PortfolioPage />} />
              <Route path="credentials" element={<CertificationsPage />} />
              <Route path="activities" element={<ActivitiesPage />} />
              <Route path="writing" element={<WritingPage />} />
              <Route path="stats" element={<StatsPage />} />
              <Route path="footer" element={<FooterPage />} />
              <Route path="*" element={<Navigate to="dashboard" replace />} />
            </Routes>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} onDismiss={dismiss} />
    </AdminToastContext.Provider>
  );
}
