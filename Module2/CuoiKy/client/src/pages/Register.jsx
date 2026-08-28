import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Phone, ShieldCheck } from 'lucide-react';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('customer');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setErrorMsg('Vui lòng điền đầy đủ các thông tin bắt buộc.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Mật khẩu và Xác nhận mật khẩu không trùng khớp.');
      return;
    }

    try {
      setLoading(true);
      setErrorMsg('');
      const data = await apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, phone, role, password })
      });
      login(data.user, data.token);
      navigate('/');
    } catch (err) {
      setErrorMsg(err.message || 'Đăng ký tài khoản thất bại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '480px', margin: '30px auto', background: 'var(--card-bg)', padding: '36px', borderRadius: '16px', boxShadow: 'var(--shadow-md)' }}>
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h1 className="logo" style={{ marginBottom: '8px' }}>MORENT</h1>
        <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-dark)' }}>Đăng Ký Tài Khoản Mới</h2>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
          Tạo tài khoản để trải nghiệm dịch vụ thuê xe tốt nhất
        </p>
      </div>

      {errorMsg && (
        <div style={{ background: '#FFEBEB', color: 'var(--danger-color)', padding: '12px', borderRadius: '8px', fontSize: '13px', marginBottom: '20px' }}>
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ fontSize: '13px', fontWeight: '700', marginBottom: '6px', display: 'block' }}>
            Họ và tên
          </label>
          <div style={{ position: 'relative' }}>
            <User size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="text"
              placeholder="VD: Nguyễn Văn A"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: '100%', padding: '12px 14px 12px 42px', borderRadius: '8px', border: '1px solid var(--border-solid)', outline: 'none', fontSize: '14px' }}
              required
            />
          </div>
        </div>

        <div>
          <label style={{ fontSize: '13px', fontWeight: '700', marginBottom: '6px', display: 'block' }}>
            Địa chỉ Email
          </label>
          <div style={{ position: 'relative' }}>
            <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="email"
              placeholder="VD: user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '12px 14px 12px 42px', borderRadius: '8px', border: '1px solid var(--border-solid)', outline: 'none', fontSize: '14px' }}
              required
            />
          </div>
        </div>

        <div>
          <label style={{ fontSize: '13px', fontWeight: '700', marginBottom: '6px', display: 'block' }}>
            Số điện thoại
          </label>
          <div style={{ position: 'relative' }}>
            <Phone size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="tel"
              placeholder="VD: 0912345678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{ width: '100%', padding: '12px 14px 12px 42px', borderRadius: '8px', border: '1px solid var(--border-solid)', outline: 'none', fontSize: '14px' }}
            />
          </div>
        </div>

        <div>
          <label style={{ fontSize: '13px', fontWeight: '700', marginBottom: '6px', display: 'block' }}>
            Vai trò tài khoản
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-solid)', outline: 'none', fontSize: '14px', background: '#F6F7F9' }}
          >
            <option value="customer">Khách Hàng (Tìm & Thuê Xe)</option>
            <option value="provider">Nhà Cung Cấp Xe (Đăng Tin Cho Thuê Xe)</option>
          </select>
        </div>

        <div>
          <label style={{ fontSize: '13px', fontWeight: '700', marginBottom: '6px', display: 'block' }}>
            Mật khẩu
          </label>
          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="password"
              placeholder="Tối thiểu 6 ký tự..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '12px 14px 12px 42px', borderRadius: '8px', border: '1px solid var(--border-solid)', outline: 'none', fontSize: '14px' }}
              required
            />
          </div>
        </div>

        <div>
          <label style={{ fontSize: '13px', fontWeight: '700', marginBottom: '6px', display: 'block' }}>
            Xác nhận mật khẩu
          </label>
          <div style={{ position: 'relative' }}>
            <ShieldCheck size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="password"
              placeholder="Nhập lại mật khẩu..."
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{ width: '100%', padding: '12px 14px 12px 42px', borderRadius: '8px', border: '1px solid var(--border-solid)', outline: 'none', fontSize: '14px' }}
              required
            />
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px', marginTop: '8px' }} disabled={loading}>
          <UserPlus size={18} /> {loading ? 'Đang đăng ký...' : 'Tạo Tài Khoản'}
        </button>
      </form>

      <p style={{ textAlign: 'center', fontSize: '14px', color: 'var(--text-secondary)', marginTop: '24px' }}>
        Đã có tài khoản?{' '}
        <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: '700' }}>
          Đăng nhập ngay
        </Link>
      </p>
    </div>
  );
}
