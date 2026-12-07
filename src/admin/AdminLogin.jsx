import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiLogin } from './hooks/useAdminApi';
import { LogoMark } from '../components/icons/Icons';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await apiLogin(password);
      navigate('/admin/dashboard');
    } catch {
      setError('Password salah. Silakan coba lagi.');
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
        <p className="admin-login-sub">Masukkan password untuk mengakses dashboard</p>

        {error && <div className="admin-login-error">{error}</div>}

        <div className="admin-field">
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan password admin"
            autoFocus
          />
        </div>

        <button type="submit" className="admin-btn primary full" disabled={loading || !password}>
          {loading ? 'Memverifikasi...' : 'Masuk'}
        </button>
      </form>
    </div>
  );
}
