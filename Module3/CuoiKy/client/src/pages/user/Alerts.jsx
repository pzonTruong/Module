import { useState } from 'react';
import { Bell, BellOff, CheckCircle, Zap, X } from 'lucide-react';
import toast from 'react-hot-toast';

const mockAlerts = [
  { id: 1, name: 'Revenue Drop Alert', metric: 'Revenue', condition: '< ₫50,000,000', channel: 'Email', status: true, triggered: 0 },
  { id: 2, name: 'User Spike Alert', metric: 'Active Users', condition: '> 2000', channel: 'Email + Slack', status: true, triggered: 2 },
  { id: 3, name: 'Dashboard Offline', metric: 'Status', condition: '= offline', channel: 'SMS', status: false, triggered: 1 },
];

export default function Alerts() {
  const [alerts, setAlerts] = useState(mockAlerts);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', metric: '', condition: '', channel: 'email' });

  const toggleAlert = (id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: !a.status } : a));
    toast.success('Alert updated');
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Alert Settings</h1><p className="page-subtitle">Get notified when data changes</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Alert</button>
      </div>

      <div className="grid grid-3" style={{ marginBottom: 24 }}>
        {[{ l: 'Total Alerts', v: alerts.length, c: 'purple', Icon: Bell },
          { l: 'Active', v: alerts.filter(a => a.status).length, c: 'green', Icon: CheckCircle },
          { l: 'Triggered', v: alerts.reduce((s, a) => s + a.triggered, 0), c: 'orange', Icon: Zap }].map(s => {
          const Icon = s.Icon;
          return (
            <div key={s.l} className={`stat-card ${s.c}`}>
              <div className={`stat-icon ${s.c}`}><Icon size={20} strokeWidth={1.8} /></div>
              <div className="stat-info"><div className="stat-label">{s.l}</div><div className="stat-value">{s.v}</div></div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">My Alerts</div></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {alerts.map(a => (
            <div key={a.id} style={{ padding: '16px', background: 'var(--bg-input)', borderRadius: 10, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ color: a.status ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
                {a.status ? <Bell size={24} /> : <BellOff size={24} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{a.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                  When <strong style={{ color: 'var(--text-primary)' }}>{a.metric}</strong> {a.condition} → Notify via {a.channel}
                </div>
                {a.triggered > 0 && (
                  <div style={{ fontSize: 12, color: 'var(--accent-orange)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Zap size={12} /> Triggered {a.triggered} time(s)
                  </div>
                )}
              </div>
              <label className="toggle">
                <input type="checkbox" checked={a.status} onChange={() => toggleAlert(a.id)} />
                <span className="toggle-slider"></span>
              </label>
              <button className="btn btn-danger btn-sm" onClick={() => setAlerts(prev => prev.filter(x => x.id !== a.id))}>Remove</button>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Create Alert</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={16} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Alert Name</label><input className="form-input" placeholder="Revenue Drop Alert" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Metric</label><input className="form-input" placeholder="Revenue, Users..." value={form.metric} onChange={e => setForm({ ...form, metric: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Condition</label><input className="form-input" placeholder="< 50000000" value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Notification Channel</label>
                <select className="form-select" value={form.channel} onChange={e => setForm({ ...form, channel: e.target.value })}>
                  {['Email', 'SMS', 'Slack', 'Email + Slack', 'Push Notification'].map(c => <option key={c} value={c}>{c}</option>)}
                </select></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { setAlerts(prev => [...prev, { ...form, id: Date.now(), status: true, triggered: 0 }]); setShowModal(false); toast.success('Alert created'); }}>Create Alert</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

