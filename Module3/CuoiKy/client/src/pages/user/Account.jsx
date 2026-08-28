import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { userService } from '../../services';
import { Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Account() {
  const { user, updateUser } = useAuth();
  const [tab, setTab] = useState('profile');
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', department: user?.department || '' });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await userService.updateProfile(form);
      updateUser(res.data);
      toast.success('Profile updated!');
    } catch { toast.error('Update failed'); }
    finally { setLoading(false); }
  };

  const handleChangePw = async () => {
    if (pwForm.newPassword !== pwForm.confirmPassword) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    try {
      await userService.changePassword({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      toast.success('Password changed!');
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
    finally { setLoading(false); }
  };

  const initials = user?.name?.split(' ').map(n => n[0]).slice(0, 2).join('') || 'U';

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">My Account</h1><p className="page-subtitle">Manage your profile and preferences</p></div>
      </div>

      {/* Profile header */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="flex items-center gap-20" style={{ gap: 20 }}>
          <div className="avatar avatar-xl">{initials}</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{user?.name}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 4 }}>{user?.email}</div>
            <div className="flex gap-2" style={{ marginTop: 8 }}>
              <span className={`badge ${user?.role === 'admin' ? 'badge-danger' : 'badge-primary'}`}>{user?.role}</span>
              <span className="badge badge-success">{user?.plan || 'free'} plan</span>
              <span className="badge badge-muted">{user?.status || 'active'}</span>
            </div>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <button className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ImageIcon size={14} /> Change Avatar
            </button>
          </div>
        </div>
      </div>

      <div className="tabs">
        {['profile', 'security', 'notifications', 'preferences'].map(t => (
          <div key={t} className={`tab${tab === t ? ' active' : ''}`} onClick={() => setTab(t)} style={{ textTransform: 'capitalize' }}>{t}</div>
        ))}
      </div>

      {tab === 'profile' && (
        <div className="card" style={{ maxWidth: 560 }}>
          <div className="card-title" style={{ marginBottom: 20 }}>Personal Information</div>
          <div className="form-group"><label className="form-label">Full Name</label>
            <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
          <div className="form-group"><label className="form-label">Email</label>
            <input className="form-input" value={user?.email} disabled style={{ opacity: 0.6 }} /></div>
          <div className="grid grid-2" style={{ gap: 12 }}>
            <div className="form-group"><label className="form-label">Phone</label>
              <input className="form-input" placeholder="+84..." value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Department</label>
              <input className="form-input" placeholder="Marketing" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} /></div>
          </div>
          <button className="btn btn-primary" onClick={handleSave} disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</button>
        </div>
      )}

      {tab === 'security' && (
        <div className="card" style={{ maxWidth: 560 }}>
          <div className="card-title" style={{ marginBottom: 20 }}>Change Password</div>
          <div className="form-group"><label className="form-label">Current Password</label>
            <input type="password" className="form-input" value={pwForm.currentPassword} onChange={e => setPwForm({ ...pwForm, currentPassword: e.target.value })} /></div>
          <div className="form-group"><label className="form-label">New Password</label>
            <input type="password" className="form-input" value={pwForm.newPassword} onChange={e => setPwForm({ ...pwForm, newPassword: e.target.value })} /></div>
          <div className="form-group"><label className="form-label">Confirm New Password</label>
            <input type="password" className="form-input" value={pwForm.confirmPassword} onChange={e => setPwForm({ ...pwForm, confirmPassword: e.target.value })} /></div>
          <button className="btn btn-primary" onClick={handleChangePw} disabled={loading}>{loading ? 'Changing...' : 'Change Password'}</button>
        </div>
      )}

      {tab === 'notifications' && (
        <div className="card" style={{ maxWidth: 560 }}>
          <div className="card-title" style={{ marginBottom: 20 }}>Notification Preferences</div>
          {['Email alerts', 'Push notifications', 'Weekly digest', 'System updates', 'New dashboard shared'].map(item => (
            <div key={item} className="flex items-center justify-between" style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 14 }}>{item}</span>
              <label className="toggle"><input type="checkbox" defaultChecked /><span className="toggle-slider"></span></label>
            </div>
          ))}
        </div>
      )}

      {tab === 'preferences' && (
        <div className="card" style={{ maxWidth: 560 }}>
          <div className="card-title" style={{ marginBottom: 20 }}>App Preferences</div>
          <div className="form-group"><label className="form-label">Language</label>
            <select className="form-select"><option>English</option><option>Tiếng Việt</option></select></div>
          <div className="form-group"><label className="form-label">Timezone</label>
            <select className="form-select"><option>Asia/Ho_Chi_Minh (UTC+7)</option><option>UTC</option></select></div>
          <div className="form-group"><label className="form-label">Date Format</label>
            <select className="form-select"><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select></div>
          <button className="btn btn-primary">Save Preferences</button>
        </div>
      )}
    </div>
  );
}
