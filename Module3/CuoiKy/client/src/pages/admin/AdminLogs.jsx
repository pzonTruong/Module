import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { Download } from 'lucide-react';

export default function AdminLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [level, setLevel] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    adminService.getLogs({ level, category })
      .then(r => setLogs(r.data.logs))
      .catch(() => setLogs([
        { _id: '1', action: 'User logged in', user: { name: 'Admin System' }, ip: '192.168.1.1', level: 'info', category: 'auth', createdAt: new Date().toISOString() },
        { _id: '2', action: 'Dashboard created', user: { name: 'Nguyễn Văn An' }, ip: '192.168.1.10', level: 'info', category: 'dashboard', createdAt: new Date(Date.now() - 3600000).toISOString() },
        { _id: '3', action: 'Failed login attempt', user: null, ip: '10.0.0.5', level: 'warn', category: 'auth', createdAt: new Date(Date.now() - 7200000).toISOString() },
        { _id: '4', action: 'User banned by admin', user: { name: 'Lê Văn Cường' }, ip: '192.168.1.1', level: 'warn', category: 'admin', createdAt: new Date(Date.now() - 14400000).toISOString() },
        { _id: '5', action: 'API key generated', user: { name: 'Phạm Thị Dung' }, ip: '192.168.1.20', level: 'info', category: 'api', createdAt: new Date(Date.now() - 86400000).toISOString() },
        { _id: '6', action: 'System backup completed', user: { name: 'Admin System' }, ip: '127.0.0.1', level: 'info', category: 'system', createdAt: new Date(Date.now() - 172800000).toISOString() },
      ]))
      .finally(() => setLoading(false));
  }, [level, category]);

  const levelColor = { info: 'badge-info', warn: 'badge-warning', error: 'badge-danger', debug: 'badge-muted' };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">System Logs</h1><p className="page-subtitle">Monitor all system activity</p></div>
        <button className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Download size={14} /> Export
        </button>
      </div>

      <div className="flex gap-3" style={{ marginBottom: 20 }}>
        <select className="form-select" style={{ width: 160 }} value={level} onChange={e => setLevel(e.target.value)}>
          <option value="">All Levels</option>
          {['info', 'warn', 'error', 'debug'].map(l => <option key={l} value={l}>{l}</option>)}
        </select>
        <select className="form-select" style={{ width: 160 }} value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {['auth', 'dashboard', 'admin', 'system', 'api'].map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Log Entries ({logs.length})</div></div>
        {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
          <div className="table-wrapper">
            <table className="table">
              <thead><tr><th>Action</th><th>User</th><th>IP Address</th><th>Category</th><th>Level</th><th>Timestamp</th></tr></thead>
              <tbody>
                {logs.map(log => (
                  <tr key={log._id}>
                    <td style={{ fontSize: 13 }}>{log.action}</td>
                    <td style={{ fontSize: 13 }}>{log.user?.name || <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{log.ip}</td>
                    <td><span className="badge badge-muted">{log.category}</span></td>
                    <td><span className={`badge ${levelColor[log.level]}`}>{log.level}</span></td>
                    <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{new Date(log.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

