import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LenisProvider } from './context/LenisContext';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
import ErrorBoundary from './components/ui/ErrorBoundary';
import App from './App';

const AdminLogin = lazy(() => import('./admin/AdminLogin'));
const AdminApp = lazy(() => import('./admin/AdminApp'));

function RouteFallback() {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', fontFamily: 'Onest, sans-serif' }}>
      <span>Loading…</span>
    </div>
  );
}

export default function AppRouter() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/*" element={<AdminApp />} />
            <Route
              path="*"
              element={
                <PortfolioDataProvider>
                  <LenisProvider>
                    <App />
                  </LenisProvider>
                </PortfolioDataProvider>
              }
            />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
