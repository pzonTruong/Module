import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { featureService } from '../../services';
import toast from 'react-hot-toast';

const COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444'];

const trendData = [
  { month: 'T1', views: 320, exports: 45 }, { month: 'T2', views: 410, exports: 60 },
  { month: 'T3', views: 380, exports: 52 }, { month: 'T4', views: 520, exports: 78 },
  { month: 'T5', views: 640, exports: 95 }, { month: 'T6', views: 710, exports: 110 },
];

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', format: 'pdf' });

  useEffect(() => {
    featureService.getReports()
      .then(r => setReports(r.data))
      .catch(() => setReports([
        { _id: '1', title: 'Q2 Sales Report', type: 'manual', format: 'pdf', status: 'generated', createdAt: new Date().toISOString() },
        { _id: '2', title: 'Monthly Marketing', type: 'auto', format: 'excel', status: 'generated', createdAt: new Date().toISOString() },
        { _id: '3', title: 'Weekly Finance', type: 'auto', format: 'csv', status: 'pending', createdAt: new Date().toISOString() },
      ]))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async () => {
    try {
      const res = await featureService.createReport(form);
      setReports(prev => [res.data, ...prev]);
      setShowModal(false);
      toast.success('Report created');
    } catch { toast.error('Failed'); }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Reports</h1><p className="page-subtitle">View and analyze reports from your dashboards</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Report</button>
      </div>

      <div className="grid grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="card-header"><div className="card-title">Dashboard Views</div></div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10 }} />
              <Line type="monotone" dataKey="views" stroke="#6366F1" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">Export Activity</div></div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={trendData} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10 }} />
              <Bar dataKey="exports" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">All Reports</div></div>
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>Title</th><th>Type</th><th>Format</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
            <tbody>
              {reports.map(r => (
                <tr key={r._id}>
                  <td><strong>{r.title}</strong></td>
                  <td><span className={`badge ${r.type === 'auto' ? 'badge-primary' : 'badge-muted'}`}>{r.type}</span></td>
                  <td><span className="badge badge-info">{r.format?.toUpperCase()}</span></td>
                  <td><span className={`badge ${r.status === 'generated' ? 'badge-success' : 'badge-warning'}`}>{r.status}</span></td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{new Date(r.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn btn-secondary btn-sm">⬇ Download</button>
                      <button className="btn btn-danger btn-sm" onClick={() => setReports(prev => prev.filter(x => x._id !== r._id))}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><div className="modal-title">Create Report</div><button className="modal-close" onClick={() => setShowModal(false)}>×</button></div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Report Title</label>
                <input className="form-input" placeholder="Q3 Analytics Report" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Format</label>
                <select className="form-select" value={form.format} onChange={e => setForm({ ...form, format: e.target.value })}>
                  {['pdf', 'csv', 'excel', 'json'].map(f => <option key={f} value={f}>{f.toUpperCase()}</option>)}
                </select></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleCreate}>Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
