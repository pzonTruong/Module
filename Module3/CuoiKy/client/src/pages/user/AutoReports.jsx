import { useState } from 'react';
import { Bot, X } from 'lucide-react';
import toast from 'react-hot-toast';

const scheduleOptions = ['Daily at 8:00 AM', 'Weekly on Monday', 'Monthly on 1st', 'Quarterly'];

export default function AutoReports() {
  const [schedules, setSchedules] = useState([
    { id: 1, title: 'Monthly Sales Report', dashboard: 'Sales Overview', schedule: 'Monthly on 1st', format: 'PDF', status: true, nextRun: 'Sep 1, 2025' },
    { id: 2, title: 'Weekly Marketing Digest', dashboard: 'Marketing Analytics', schedule: 'Weekly on Monday', format: 'Excel', status: true, nextRun: 'Sep 2, 2025' },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', dashboard: '', schedule: scheduleOptions[0], format: 'pdf' });

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Automated Reports</h1><p className="page-subtitle">Schedule automatic report generation</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Schedule</button>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Active Schedules</div></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {schedules.map(s => (
            <div key={s.id} style={{ padding: '16px', background: 'var(--bg-input)', borderRadius: 10, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--accent-purple-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)' }}>
                <Bot size={22} strokeWidth={1.8} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s.dashboard} · {s.schedule} · {s.format}</div>
                <div style={{ fontSize: 12, color: 'var(--accent-green)', marginTop: 2 }}>Next run: {s.nextRun}</div>
              </div>
              <label className="toggle">
                <input type="checkbox" checked={s.status} onChange={() => setSchedules(prev => prev.map(x => x.id === s.id ? { ...x, status: !x.status } : x))} />
                <span className="toggle-slider"></span>
              </label>
              <button className="btn btn-danger btn-sm" onClick={() => { setSchedules(prev => prev.filter(x => x.id !== s.id)); toast.success('Removed'); }}>Remove</button>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Create Auto Report</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={16} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Report Name</label><input className="form-input" placeholder="Monthly Analytics" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Dashboard</label><input className="form-input" placeholder="Dashboard name" value={form.dashboard} onChange={e => setForm({ ...form, dashboard: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Schedule</label>
                <select className="form-select" value={form.schedule} onChange={e => setForm({ ...form, schedule: e.target.value })}>
                  {scheduleOptions.map(s => <option key={s} value={s}>{s}</option>)}
                </select></div>
              <div className="form-group"><label className="form-label">Format</label>
                <select className="form-select" value={form.format} onChange={e => setForm({ ...form, format: e.target.value })}>
                  {['pdf', 'csv', 'excel', 'json'].map(f => <option key={f} value={f}>{f.toUpperCase()}</option>)}
                </select></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { setSchedules(prev => [...prev, { ...form, id: Date.now(), status: true, nextRun: 'Scheduled' }]); setShowModal(false); toast.success('Schedule created!'); }}>Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

