import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiLogin, apiCheckHealth } from './hooks/useAdminApi';
import { LogoMark } from '../components/icons/Icons';
import '../styles/admin.css';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [serverOnline, setServerOnline] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    apiCheckHealth().then(setServerOnline);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await apiLogin(password);
      navigate('/admin/dashboard');
    } catch (err) {
      if (err?.code === 'OFFLINE') {
        setError('Server backend CMS tidak aktif. Jalankan npm run dev:all di lokal.');
      } else if (err?.code === 'RATE_LIMIT') {
        setError(err.message);
      } else {
        setError('Password salah. Silakan coba lagi.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleSubmit}>
        <div className="admin-login-logo">
          <LogoMark size="2rem" color="var(--accent)" />
        </div>
        <h1 className="admin-login-title">Admin Panel</h1>
        <p className="admin-login-sub">
          {serverOnline === false
            ? 'Backend CMS lokal tidak terdeteksi (mode static/Vercel). Jalankan npm run dev:all secara lokal untuk mengedit konten.'
            : 'Masukkan password untuk mengakses dashboard'}
        </p>

        {error && <div className="admin-login-error">{error}</div>}

        <div className="admin-field">
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan password admin"
            disabled={serverOnline === false}
            autoFocus
          />
        </div>

        <button
          type="submit"
          className="admin-btn primary full"
          disabled={loading || !password || serverOnline === false}
        >
          {loading ? 'Memverifikasi...' : 'Masuk'}
        </button>

        <Link to="/" className="admin-btn outline full" style={{ textAlign: 'center' }}>
          Kembali ke Portfolio
        </Link>
      </form>
    </div>
  );
}
