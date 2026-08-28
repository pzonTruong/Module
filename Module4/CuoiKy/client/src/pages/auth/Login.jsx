import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Mail,
  Lock,
  LogIn,
  ArrowRight,
  ShieldCheck,
  Zap,
  Crown,
  UserCheck,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/market';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);

    if (res?.success) {
      navigate(from, { replace: true });
    }
  };

  const handleQuickDemoViewer = async () => {
    setEmail('viewer@cryptoplanet.com');
    setPassword('password123');
    setSubmitting(true);
    const res = await login('viewer@cryptoplanet.com', 'password123');
    setSubmitting(false);
    if (res?.success) {
      navigate('/market', { replace: true });
    }
  };

  const handleQuickDemoTrader = async () => {
    setEmail('trader@cryptoplanet.com');
    setPassword('password123');
    setSubmitting(true);
    const res = await login('trader@cryptoplanet.com', 'password123');
    setSubmitting(false);
    if (res?.success) {
      navigate('/trading', { replace: true });
    }
  };

  const handleQuickDemoAdmin = async () => {
    setEmail('admin@cryptoplanet.com');
    setPassword('adminpassword');
    setSubmitting(true);
    const res = await login('admin@cryptoplanet.com', 'adminpassword');
    setSubmitting(false);
    if (res?.success) {
      navigate('/admin', { replace: true });
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass-card">
        <div className="auth-header">
          <div className="auth-badge">
            <ShieldCheck size={14} />
            <span>Mã: VWR-LOG01 / TRD-LOG01 / AD-ADM01</span>
          </div>
          <h2>Đăng Nhập Crypto Planet</h2>
          <p>Truy cập tài khoản Viewer, Trader hoặc Admin Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">
              <Mail size={16} /> Địa chỉ Email
            </label>
            <div className="input-icon-wrapper">
              <Mail className="input-icon" size={18} />
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">
              <Lock size={16} /> Mật khẩu
            </label>
            <div className="input-icon-wrapper">
              <Lock className="input-icon" size={18} />
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary auth-btn-submit"
            disabled={submitting}
          >
            {submitting ? (
              'Đang xác thực...'
            ) : (
              <>
                <LogIn size={18} />
                <span>Đăng Nhập</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Login Box */}
        <div className="quick-demo-box">
          <div className="quick-demo-title">
            <Sparkles size={14} />
            <span>Đăng nhập mẫu nhanh (Demo Tester)</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button
              type="button"
              className="quick-demo-btn"
              onClick={handleQuickDemoAdmin}
              disabled={submitting}
              style={{ background: 'rgba(255, 184, 0, 0.15)', color: 'var(--accent-gold)', borderColor: 'rgba(255, 184, 0, 0.4)' }}
            >
              <Crown size={14} />
              <span>Đăng nhập Quản Trị Viên (Admin Portal)</span>
            </button>
            <button
              type="button"
              className="quick-demo-btn"
              onClick={handleQuickDemoTrader}
              disabled={submitting}
              style={{ background: 'rgba(0, 245, 155, 0.12)', color: 'var(--accent-green)', borderColor: 'rgba(0, 245, 155, 0.3)' }}
            >
              <Zap size={14} />
              <span>Đăng nhập Trader mẫu ($65,000+ ví)</span>
            </button>
            <button
              type="button"
              className="quick-demo-btn"
              onClick={handleQuickDemoViewer}
              disabled={submitting}
            >
              <UserCheck size={14} />
              <span>Đăng nhập Viewer mẫu (Theo dõi thị trường)</span>
            </button>
          </div>
        </div>

        <div className="auth-footer">
          Chưa có tài khoản?
          <Link to="/register">Đăng ký ngay</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
