import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LenisProvider } from './hooks/useLenis';
import App from './App';
import AdminLogin from './admin/AdminLogin';
import AdminApp from './admin/AdminApp';
import './index.css';
import './styles/admin.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/*" element={<AdminApp />} />
        <Route
          path="*"
          element={
            <LenisProvider>
              <App />
            </LenisProvider>
          }
        />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
