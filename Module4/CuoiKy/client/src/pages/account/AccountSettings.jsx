import React, { useState, useEffect } from 'react';
import {
  User,
  Mail,
  Phone,
  Lock,
  ShieldCheck,
  Smartphone,
  Save,
  KeyRound,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './account.css';

const AccountSettings = () => {
  const { user } = useAuth();

  // Profile fields
  const [fullname, setFullname] = useState(user?.fullname || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [savingProfile, setSavingProfile] = useState(false);

  // Password fields
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [changingPassword, setChangingPassword] = useState(false);

  // 2FA state
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(user?.twoFactorEnabled || false);
  const [toggling2fa, setToggling2fa] = useState(false);

  useEffect(() => {
    if (user) {
      setFullname(user.fullname || '');
      setPhone(user.phone || '');
      setAvatar(user.avatar || '');
      setTwoFactorEnabled(user.twoFactorEnabled || false);
    }
  }, [user]);

  // Update Profile
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setSavingProfile(true);
      const res = await api.put('/auth/profile', { fullname, phone, avatar });
      if (res.data.success) {
        toast.success(res.data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cập nhật thất bại');
    } finally {
      setSavingProfile(false);
    }
  };

  // Change Password
  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('Mật khẩu mới và xác nhận mật khẩu không khớp');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('Mật khẩu mới phải có ít nhất 6 ký tự');
      return;
    }

    try {
      setChangingPassword(true);
      const res = await api.put('/auth/change-password', {
        currentPassword,
        newPassword,
      });
      if (res.data.success) {
        toast.success(res.data.message);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Đổi mật khẩu thất bại');
    } finally {
      setChangingPassword(false);
    }
  };

  // Toggle 2FA
  const handleToggle2FA = async () => {
    try {
      setToggling2fa(true);
      const res = await api.post('/auth/toggle-2fa');
      if (res.data.success) {
        setTwoFactorEnabled(res.data.data.twoFactorEnabled);
        toast.success(res.data.message);
      }
    } catch (err) {
      toast.error('Lỗi khi thiết lập 2FA');
    } finally {
      setToggling2fa(false);
    }
  };

  return (
    <div className="account-page">
      <div className="market-header">
        <div className="auth-badge">
          <ShieldCheck size={14} />
          <span>Mã: TRD-ACC01</span>
        </div>
        <h1 className="page-title">
          <User className="text-cyan" /> Quản Lý Tài Khoản Cá Nhân & Bảo Mật
        </h1>
        <p className="page-subtitle">
          Chỉnh sửa thông tin tài khoản, cập nhật mật khẩu và kích hoạt lớp bảo mật hai yếu tố (2FA)
        </p>
      </div>

      <div className="account-grid">
        {/* Left Card: Profile Information */}
        <div className="glass-card account-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
            <User size={18} className="text-cyan" /> Thông Tin Cá Nhân
          </h3>

          <form onSubmit={handleUpdateProfile} className="auth-form">
            <div className="form-group">
              <label>Địa chỉ Email (Định danh)</label>
              <input type="email" value={user?.email || ''} disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} />
            </div>

            <div className="form-group">
              <label>Họ và Tên</label>
              <input
                type="text"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Số điện thoại liên hệ</label>
              <input
                type="text"
                placeholder="Ví dụ: 0912345678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Đường dẫn Avatar</label>
              <input
                type="text"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={savingProfile} style={{ marginTop: 8 }}>
              <Save size={16} />
              <span>{savingProfile ? 'Đang lưu...' : 'Lưu Thay Đổi Hồ Sơ'}</span>
            </button>
          </form>
        </div>

        {/* Right Column: Password & 2FA */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Change Password Card */}
          <div className="glass-card account-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
              <KeyRound size={18} className="text-cyan" /> Đổi Mật Khẩu
            </h3>

            <form onSubmit={handleChangePassword} className="auth-form">
              <div className="form-group">
                <label>Mật khẩu hiện tại</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Mật khẩu mới</label>
                <input
                  type="password"
                  placeholder="Tối thiểu 6 ký tự"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Xác nhận mật khẩu mới</label>
                <input
                  type="password"
                  placeholder="Nhập lại mật khẩu mới"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-secondary" disabled={changingPassword} style={{ marginTop: 8 }}>
                <Lock size={16} />
                <span>{changingPassword ? 'Đang đổi mật khẩu...' : 'Cập Nhật Mật Khẩu'}</span>
              </button>
            </form>
          </div>

          {/* 2FA Security Card */}
          <div className="glass-card account-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Smartphone size={18} className="text-cyan" /> Xác Thực Hai Yếu Tố (2FA)
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              Bảo vệ tài khoản và các lệnh giao dịch tài sản bằng mã xác thực 2 lớp.
            </p>

            <div className="two-fa-box">
              <div>
                <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  {twoFactorEnabled ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--accent-green)' }} />
                  ) : (
                    <AlertCircle size={16} style={{ color: 'var(--text-muted)' }} />
                  )}
                  {twoFactorEnabled ? '2FA Đang Kích Hoạt' : '2FA Đang Tắt'}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  {twoFactorEnabled ? 'Mọi lệnh nạp/rút tiền đều yêu cầu xác thực OTP' : 'Kích hoạt để tăng cường an toàn ví'}
                </div>
              </div>

              <button
                type="button"
                className={twoFactorEnabled ? 'btn-danger' : 'btn-primary'}
                onClick={handleToggle2FA}
                disabled={toggling2fa}
                style={{ fontSize: '0.85rem', padding: '6px 14px' }}
              >
                {toggling2fa ? 'Đang xử lý...' : twoFactorEnabled ? 'Tắt 2FA' : 'Bật 2FA Ngay'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;
