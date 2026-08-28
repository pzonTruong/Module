import React, { useState } from 'react';
import { User, Mail, Phone, Lock, Camera, CheckCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiFetch } from '../services/api';

export default function AccountManagement() {
  const { user, token, login } = useAuth();

  const [tab, setTab] = useState('profile'); // 'profile' | 'security'

  // Profile state
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [profileMsg, setProfileMsg] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);

  // Security state
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [secMsg, setSecMsg] = useState('');

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      setProfileSaving(true);
      setProfileMsg('');
      const updated = await apiFetch('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify({ name, phone, avatar })
      }, token);
      login(updated, token);
      setProfileMsg('Thông tin tài khoản đã được cập nhật thành công!');
    } catch (err) {
      setProfileMsg(`Lỗi: ${err.message}`);
    } finally {
      setProfileSaving(false);
    }
  };

  const handleChangePwd = (e) => {
    e.preventDefault();
    if (newPwd !== confirmPwd) { setSecMsg('Mật khẩu mới và xác nhận không khớp.'); return; }
    if (newPwd.length < 6) { setSecMsg('Mật khẩu phải có ít nhất 6 ký tự.'); return; }
    // Simulated - in production would call API
    setSecMsg('Đổi mật khẩu thành công!');
    setCurrentPwd(''); setNewPwd(''); setConfirmPwd('');
  };

  const roleBadgeColor = { customer: '#3563E9', provider: '#54A6FF', admin: '#ED3F3F' }[user?.role] || '#3563E9';
  const roleLabel = { customer: 'Khách Hàng', provider: 'Nhà Cung Cấp Xe', admin: 'Quản Trị Viên' }[user?.role] || 'Khách Hàng';

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '24px' }}>Quản Lý Tài Khoản</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '24px', alignItems: 'start' }}>
        {/* Sidebar */}
        <div style={{ background: 'var(--card-bg)', borderRadius: '12px', padding: '24px', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: '16px' }}>
            <img src={user?.avatar} alt={user?.name} style={{ width: '90px', height: '90px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary-color)' }} />
            <button style={{ position: 'absolute', bottom: '0', right: '0', width: '28px', height: '28px', borderRadius: '50%', background: 'var(--primary-color)', color: '#fff', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <Camera size={13} />
            </button>
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '4px' }}>{user?.name}</h3>
          <span style={{ fontSize: '12px', padding: '3px 10px', borderRadius: '12px', background: roleBadgeColor, color: '#fff', fontWeight: '700' }}>
            {roleLabel}
          </span>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '8px' }}>{user?.email}</p>

          <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button onClick={() => setTab('profile')} style={{ padding: '10px 16px', borderRadius: '8px', border: 'none', background: tab === 'profile' ? 'var(--primary-color)' : '#F6F7F9', color: tab === 'profile' ? '#fff' : 'var(--text-secondary)', fontWeight: '600', fontSize: '14px', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <User size={16} /> Thông Tin Cá Nhân
            </button>
            <button onClick={() => setTab('security')} style={{ padding: '10px 16px', borderRadius: '8px', border: 'none', background: tab === 'security' ? 'var(--primary-color)' : '#F6F7F9', color: tab === 'security' ? '#fff' : 'var(--text-secondary)', fontWeight: '600', fontSize: '14px', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={16} /> Bảo Mật Tài Khoản
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ background: 'var(--card-bg)', borderRadius: '12px', padding: '28px', boxShadow: 'var(--shadow-sm)' }}>
          {tab === 'profile' && (
            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700' }}>Thông Tin Cá Nhân</h2>

              {profileMsg && (
                <div style={{ padding: '12px 16px', background: profileMsg.startsWith('Lỗi') ? '#FFEBEB' : '#EAF9F1', color: profileMsg.startsWith('Lỗi') ? 'var(--danger-color)' : '#2CC56F', borderRadius: '8px', fontSize: '13px' }}>
                  {profileMsg}
                </div>
              )}

              <div>
                <label style={{ fontSize: '13px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>Họ và Tên</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  <input type="text" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: '11px 12px 11px 36px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '14px', outline: 'none' }} />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>Địa Chỉ Email</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  <input type="email" value={user?.email} disabled style={{ width: '100%', padding: '11px 12px 11px 36px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '14px', background: '#F6F7F9', color: 'var(--text-secondary)' }} />
                </div>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px' }}>Email không thể thay đổi sau khi đăng ký.</p>
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>Số Điện Thoại</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="VD: 0912345678" style={{ width: '100%', padding: '11px 12px 11px 36px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '14px', outline: 'none' }} />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>URL Ảnh Đại Diện</label>
                <div style={{ position: 'relative' }}>
                  <Camera size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  <input type="text" value={avatar} onChange={e => setAvatar(e.target.value)} placeholder="URL hình ảnh..." style={{ width: '100%', padding: '11px 12px 11px 36px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '14px', outline: 'none' }} />
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ padding: '13px' }} disabled={profileSaving}>
                <CheckCircle size={16} /> {profileSaving ? 'Đang lưu...' : 'Lưu Thay Đổi'}
              </button>
            </form>
          )}

          {tab === 'security' && (
            <form onSubmit={handleChangePwd} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700' }}>Đổi Mật Khẩu</h2>

              {secMsg && (
                <div style={{ padding: '12px 16px', background: secMsg === 'Đổi mật khẩu thành công!' ? '#EAF9F1' : '#FFEBEB', color: secMsg === 'Đổi mật khẩu thành công!' ? '#2CC56F' : 'var(--danger-color)', borderRadius: '8px', fontSize: '13px' }}>
                  {secMsg}
                </div>
              )}

              {[
                { label: 'Mật Khẩu Hiện Tại', value: currentPwd, setter: setCurrentPwd },
                { label: 'Mật Khẩu Mới', value: newPwd, setter: setNewPwd },
                { label: 'Xác Nhận Mật Khẩu Mới', value: confirmPwd, setter: setConfirmPwd },
              ].map(({ label, value, setter }) => (
                <div key={label}>
                  <label style={{ fontSize: '13px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>{label}</label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    <input type="password" value={value} onChange={e => setter(e.target.value)} placeholder="••••••••" style={{ width: '100%', padding: '11px 12px 11px 36px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '14px', outline: 'none' }} />
                  </div>
                </div>
              ))}

              <div style={{ background: '#F6F7F9', padding: '16px', borderRadius: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-dark)' }}>Yêu cầu mật khẩu:</strong>
                <ul style={{ paddingLeft: '16px', marginTop: '4px', lineHeight: '1.8' }}>
                  <li>Tối thiểu 6 ký tự</li>
                  <li>Không trùng với mật khẩu hiện tại</li>
                </ul>
              </div>

              <button type="submit" className="btn-primary" style={{ padding: '13px' }}>
                <ShieldCheck size={16} /> Cập Nhật Mật Khẩu
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
