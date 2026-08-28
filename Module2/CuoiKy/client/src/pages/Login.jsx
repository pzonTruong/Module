import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock } from 'lucide-react';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Vui lòng điền đầy đủ Email và Mật khẩu.');
      return;
    }

    try {
      setLoading(true);
      setErrorMsg('');
      const data = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      login(data.user, data.token);
      navigate('/');
    } catch (err) {
      setErrorMsg(err.message || 'Email hoặc mật khẩu không đúng.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '440px', margin: '48px auto', background: 'var(--card-bg)', padding: '40px', borderRadius: '16px', boxShadow: 'var(--shadow-md)' }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 className="logo" style={{ marginBottom: '10px' }}>MORENT</h1>
        <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-dark)' }}>Đăng Nhập Tài Khoản</h2>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '6px' }}>
          Chào mừng bạn quay trở lại với Morent!
        </p>
      </div>

      {errorMsg && (
        <div style={{ background: '#FFEBEB', color: 'var(--danger-color)', padding: '12px 16px', borderRadius: '8px', fontSize: '13px', marginBottom: '20px' }}>
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div>
          <label style={{ fontSize: '13px', fontWeight: '700', marginBottom: '6px', display: 'block' }}>
            Địa chỉ Email
          </label>
          <div style={{ position: 'relative' }}>
            <Mail size={17} style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              id="login-email"
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '12px 14px 12px 40px', borderRadius: '8px', border: '1px solid var(--border-solid)', outline: 'none', fontSize: '14px' }}
              required
            />
          </div>
        </div>

        <div>
          <label style={{ fontSize: '13px', fontWeight: '700', marginBottom: '6px', display: 'block' }}>
            Mật khẩu
          </label>
          <div style={{ position: 'relative' }}>
            <Lock size={17} style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              id="login-password"
              type="password"
              placeholder="Nhập mật khẩu..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '12px 14px 12px 40px', borderRadius: '8px', border: '1px solid var(--border-solid)', outline: 'none', fontSize: '14px' }}
              required
            />
          </div>
        </div>

        <button
          id="login-submit"
          type="submit"
          className="btn-primary"
          style={{ width: '100%', padding: '14px', marginTop: '4px', fontSize: '15px' }}
          disabled={loading}
        >
          <LogIn size={18} /> {loading ? 'Đang xử lý...' : 'Đăng Nhập'}
        </button>
      </form>

      {/* Demo accounts hint */}
      <div style={{ marginTop: '24px', padding: '14px 16px', background: '#F6F7F9', borderRadius: '8px', fontSize: '13px' }}>
        <p style={{ fontWeight: '700', color: 'var(--text-dark)', marginBottom: '6px' }}>Tài khoản demo:</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', color: 'var(--text-secondary)' }}>
          <span>Khach hang: <strong>customer@morent.com</strong> / password123</span>
          <span>Nha cung cap: <strong>provider@morent.com</strong> / password123</span>
          <span>Admin: <strong>admin@morent.com</strong> / password123</span>
        </div>
      </div>

      <p style={{ textAlign: 'center', fontSize: '14px', color: 'var(--text-secondary)', marginTop: '24px' }}>
        Chưa có tài khoản?{' '}
        <Link to="/register" style={{ color: 'var(--primary-color)', fontWeight: '700' }}>
          Đăng ký ngay
        </Link>
      </p>
    </div>
  );
}
