import { useState, useEffect, createContext, useContext } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { apiVerify } from './hooks/useAdminApi';
import { useToast } from './hooks/useToast';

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

const ToastContext = createContext(null);
export function useAdminToast() { return useContext(ToastContext); }

export default function AdminApp() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [authed, setAuthed] = useState(null);
  const { toasts, addToast, dismiss } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    apiVerify().then((ok) => {
      setAuthed(ok);
      if (!ok) navigate('/admin/login', { replace: true });
    });
  }, [navigate]);

  if (authed === null) {
    return (
      <div className="admin-loading">
        <span className="admin-spinner" />
      </div>
    );
  }

  if (!authed) return null;

  return (
    <ToastContext.Provider value={addToast}>
      <div className={`admin-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <AdminSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((p) => !p)} />
        <div className="admin-main">
          <AdminHeader />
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
    </ToastContext.Provider>
  );
}
