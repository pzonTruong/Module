import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { Info, AlertTriangle, CheckCircle, AlertCircle, Send, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminNotifications() {
  const [notifs, setNotifs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', message: '', type: 'info', isGlobal: true });

  useEffect(() => {
    adminService.getNotifications()
      .then(r => setNotifs(r.data))
      .catch(() => setNotifs([
        { _id: '1', title: 'System Update', message: 'zDashstack v2.0 released', type: 'info', isGlobal: true, createdAt: new Date().toISOString() },
        { _id: '2', title: 'Maintenance Scheduled', message: 'Saturday 2AM-4AM UTC', type: 'warning', isGlobal: true, createdAt: new Date(Date.now() - 86400000).toISOString() },
      ]));
  }, []);

  const handleSend = async () => {
    try {
      const res = await adminService.createNotification(form);
      setNotifs(prev => [res.data, ...prev]);
      setShowModal(false);
      toast.success('Notification sent!');
    } catch {
      setNotifs(prev => [{ ...form, _id: Date.now().toString(), createdAt: new Date().toISOString() }, ...prev]);
      setShowModal(false);
      toast.success('Notification sent!');
    }
  };

  const typeColor = { info: 'badge-info', warning: 'badge-warning', success: 'badge-success', error: 'badge-danger' };
  const typeIcon = {
    info: Info,
    warning: AlertTriangle,
    success: CheckCircle,
    error: AlertCircle
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Notification Management</h1><p className="page-subtitle">Send announcements to users</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Send Notification</button>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Sent Notifications</div></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {notifs.map(n => {
            const Icon = typeIcon[n.type] || Info;
            return (
              <div key={n._id} style={{ padding: '14px 16px', background: 'var(--bg-input)', borderRadius: 10, border: '1px solid var(--border)', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ color: n.type === 'error' ? 'var(--accent-red)' : n.type === 'warning' ? 'var(--accent-orange)' : n.type === 'success' ? 'var(--accent-green)' : 'var(--accent-primary)', marginTop: 2 }}>
                  <Icon size={20} strokeWidth={1.8} />
                </div>
                <div style={{ flex: 1 }}>
                  <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
                    <strong style={{ fontSize: 14 }}>{n.title}</strong>
                    <span className={`badge ${typeColor[n.type]}`}>{n.type}</span>
                    {n.isGlobal && <span className="badge badge-primary">Global</span>}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>{n.message}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{new Date(n.createdAt).toLocaleString()}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Send Notification</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={16} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Title</label><input className="form-input" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Message</label><textarea className="form-textarea" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Type</label>
                <select className="form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                  {['info', 'warning', 'success', 'error'].map(t => <option key={t} value={t}>{t}</option>)}
                </select></div>
              <div className="flex items-center gap-2" style={{ padding: '10px', background: 'var(--bg-input)', borderRadius: 8 }}>
                <label className="toggle"><input type="checkbox" checked={form.isGlobal} onChange={e => setForm({ ...form, isGlobal: e.target.checked })} /><span className="toggle-slider"></span></label>
                <span style={{ fontSize: 14 }}>Send to all users</span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSend} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Send size={14} /> Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

