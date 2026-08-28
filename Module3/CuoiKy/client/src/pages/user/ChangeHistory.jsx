import { useEffect, useState } from 'react';
import { featureService } from '../../services';
import { BarChart2, Plug, Settings, Lock, FileText } from 'lucide-react';

const mockLogs = [
  { id: 1, action: 'Created dashboard: Sales Overview', category: 'dashboard', level: 'info', createdAt: new Date(Date.now() - 3600000).toISOString() },
  { id: 2, action: 'Widget added: Revenue Chart', category: 'dashboard', level: 'info', createdAt: new Date(Date.now() - 7200000).toISOString() },
  { id: 3, action: 'Integration connected: Google Analytics', category: 'api', level: 'info', createdAt: new Date(Date.now() - 14400000).toISOString() },
  { id: 4, action: 'Report generated: Q2 Sales', category: 'system', level: 'info', createdAt: new Date(Date.now() - 86400000).toISOString() },
  { id: 5, action: 'Dashboard shared with binh@zdashstack.com', category: 'dashboard', level: 'info', createdAt: new Date(Date.now() - 172800000).toISOString() },
  { id: 6, action: 'Widget deleted', category: 'dashboard', level: 'warn', createdAt: new Date(Date.now() - 259200000).toISOString() },
];

export default function ChangeHistory() {
  const [logs, setLogs] = useState(mockLogs);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    featureService.getActivity().then(r => setLogs(r.data)).catch(() => {});
  }, []);

  const categoryIcon = {
    dashboard: BarChart2,
    api: Plug,
    system: Settings,
    auth: Lock
  };
  const levelColor = { info: 'badge-info', warn: 'badge-warning', error: 'badge-danger' };

  const filtered = filter === 'all' ? logs : logs.filter(l => l.category === filter);

  const timeAgo = (date) => {
    const diff = Date.now() - new Date(date).getTime();
    const h = Math.floor(diff / 3600000);
    const d = Math.floor(diff / 86400000);
    if (d > 0) return `${d}d ago`;
    if (h > 0) return `${h}h ago`;
    return 'Just now';
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Change History</h1><p className="page-subtitle">Track all changes to your dashboards</p></div>
        <button className="btn btn-secondary" onClick={() => {}}>Export Log</button>
      </div>

      <div className="flex gap-2" style={{ marginBottom: 20 }}>
        {['all', 'dashboard', 'api', 'system', 'auth'].map(f => (
          <button key={f} className={`btn ${filter === f ? 'btn-primary' : 'btn-secondary'} btn-sm`} style={{ textTransform: 'capitalize' }} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div className="card">
        <div style={{ position: 'relative', paddingLeft: 28 }}>
          <div style={{ position: 'absolute', left: 11, top: 0, bottom: 0, width: 2, background: 'var(--border)', borderRadius: 1 }}></div>
          {filtered.map((log, i) => {
            const Icon = categoryIcon[log.category] || FileText;
            return (
              <div key={log.id || i} style={{ position: 'relative', paddingBottom: 20 }}>
                <div style={{ position: 'absolute', left: -28 + 11 - 6, top: 4, width: 12, height: 12, borderRadius: '50%', background: log.level === 'warn' ? 'var(--accent-orange)' : 'var(--accent-primary)', border: '2px solid var(--bg-card)', zIndex: 1 }}></div>
                <div style={{ marginLeft: 16, padding: '12px 14px', background: 'var(--bg-input)', borderRadius: 8, border: '1px solid var(--border)' }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon size={16} strokeWidth={1.8} style={{ color: 'var(--accent-primary)' }} />
                      <span style={{ fontSize: 14, fontWeight: 500 }}>{log.action}</span>
                    </div>
                    <span className={`badge ${levelColor[log.level] || 'badge-muted'}`}>{log.level}</span>
                  </div>
                  <div className="flex items-center gap-2" style={{ marginTop: 6 }}>
                    <span className="badge badge-muted" style={{ fontSize: 11 }}>{log.category}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{timeAgo(log.createdAt)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

