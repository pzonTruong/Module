// Admin Integrations, Reports, Security, API, Payments, Packages, Sessions, EventLogs, Backup
// Grouped in one export for quick scaffolding

import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { HardDrive, Package, CheckCircle, Download, Upload } from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminIntegrations() {
  const [integrations, setIntegrations] = useState([]);
  useEffect(() => { adminService.getIntegrations().then(r => setIntegrations(r.data)).catch(() => setIntegrations([
    { _id: '1', name: 'Google Analytics', type: 'api', provider: 'Google', owner: { name: 'Nguyễn Văn An' }, status: 'connected' },
    { _id: '2', name: 'PostgreSQL DB', type: 'database', provider: 'PostgreSQL', owner: { name: 'Nguyễn Văn An' }, status: 'connected' },
    { _id: '3', name: 'AWS S3', type: 'cloud', provider: 'Amazon', owner: { name: 'Phạm Thị Dung' }, status: 'connected' },
    { _id: '4', name: 'Salesforce', type: 'third-party', provider: 'Salesforce', owner: { name: 'Nguyễn Văn An' }, status: 'disconnected' },
  ])); }, []);

  return (
    <div className="fade-in">
      <div className="page-header"><div><h1 className="page-title">Data Integration Management</h1><p className="page-subtitle">Manage all system data sources</p></div></div>
      <div className="card">
        <div className="table-wrapper"><table className="table">
          <thead><tr><th>Name</th><th>Type</th><th>Provider</th><th>Owner</th><th>Status</th></tr></thead>
          <tbody>{integrations.map(i => (
            <tr key={i._id}>
              <td><strong>{i.name}</strong></td>
              <td><span className="badge badge-muted">{i.type}</span></td>
              <td>{i.provider}</td>
              <td>{i.owner?.name}</td>
              <td><span className={`badge ${i.status === 'connected' ? 'badge-success' : 'badge-warning'}`}>{i.status}</span></td>
            </tr>
          ))}</tbody>
        </table></div>
      </div>
    </div>
  );
}

export function AdminDashboards() {
  const [dashboards, setDashboards] = useState([]);
  useEffect(() => { adminService.getDashboards().then(r => setDashboards(r.data)).catch(() => setDashboards([
    { _id: '1', title: 'Sales Overview', owner: { name: 'Nguyễn Văn An' }, isPublic: false, status: 'active', views: 145, createdAt: new Date().toISOString() },
    { _id: '2', title: 'Marketing Analytics', owner: { name: 'Nguyễn Văn An' }, isPublic: true, status: 'active', views: 89, createdAt: new Date().toISOString() },
    { _id: '3', title: 'Financial Reports', owner: { name: 'Phạm Thị Dung' }, isPublic: false, status: 'active', views: 34, createdAt: new Date().toISOString() },
  ])); }, []);

  return (
    <div className="fade-in">
      <div className="page-header"><div><h1 className="page-title">Dashboard Management</h1><p className="page-subtitle">View all system dashboards</p></div></div>
      <div className="card">
        <div className="table-wrapper"><table className="table">
          <thead><tr><th>Title</th><th>Owner</th><th>Visibility</th><th>Status</th><th>Views</th><th>Created</th><th>Actions</th></tr></thead>
          <tbody>{dashboards.map(d => (
            <tr key={d._id}>
              <td><strong>{d.title}</strong></td>
              <td>{d.owner?.name}</td>
              <td><span className={`badge ${d.isPublic ? 'badge-info' : 'badge-muted'}`}>{d.isPublic ? 'Public' : 'Private'}</span></td>
              <td><span className="badge badge-success">{d.status}</span></td>
              <td>{d.views}</td>
              <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{new Date(d.createdAt).toLocaleDateString()}</td>
              <td><button className="btn btn-danger btn-sm" onClick={() => { setDashboards(prev => prev.filter(x => x._id !== d._id)); toast.success('Deleted'); }}>Delete</button></td>
            </tr>
          ))}</tbody>
        </table></div>
      </div>
    </div>
  );
}

export function AdminReports() {
  const [reports, setReports] = useState([]);
  useEffect(() => { adminService.getReports().then(r => setReports(r.data)).catch(() => setReports([
    { _id: '1', title: 'Q2 Sales Report', owner: { name: 'Nguyễn Văn An' }, type: 'manual', format: 'pdf', status: 'generated', createdAt: new Date().toISOString() },
    { _id: '2', title: 'Monthly Marketing Report', owner: { name: 'Nguyễn Văn An' }, type: 'auto', format: 'excel', status: 'generated', createdAt: new Date(Date.now() - 86400000).toISOString() },
    { _id: '3', title: 'Weekly Finance Summary', owner: { name: 'Phạm Thị Dung' }, type: 'auto', format: 'csv', status: 'pending', createdAt: new Date(Date.now() - 172800000).toISOString() },
  ])); }, []);

  return (
    <div className="fade-in">
      <div className="page-header"><div><h1 className="page-title">System Reports</h1><p className="page-subtitle">All generated reports</p></div></div>
      <div className="card">
        <div className="table-wrapper"><table className="table">
          <thead><tr><th>Title</th><th>Owner</th><th>Type</th><th>Format</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>{reports.map(r => (
            <tr key={r._id}>
              <td><strong>{r.title}</strong></td>
              <td>{r.owner?.name}</td>
              <td><span className={`badge ${r.type === 'auto' ? 'badge-primary' : 'badge-muted'}`}>{r.type}</span></td>
              <td><span className="badge badge-info">{r.format?.toUpperCase()}</span></td>
              <td><span className={`badge ${r.status === 'generated' ? 'badge-success' : 'badge-warning'}`}>{r.status}</span></td>
              <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{new Date(r.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}</tbody>
        </table></div>
      </div>
    </div>
  );
}

export function AdminSecurity() {
  const settings = [
    { label: 'Two-Factor Authentication', desc: 'Require 2FA for all admin accounts', enabled: true },
    { label: 'Session Timeout', desc: 'Auto-logout after 30 minutes of inactivity', enabled: true },
    { label: 'IP Whitelist', desc: 'Restrict access to specific IP ranges', enabled: false },
    { label: 'Password Complexity', desc: 'Enforce strong password requirements', enabled: true },
    { label: 'Login Attempt Limit', desc: 'Lock accounts after 5 failed attempts', enabled: true },
    { label: 'Audit Logging', desc: 'Log all security-related events', enabled: true },
    { label: 'Data Encryption at Rest', desc: 'Encrypt all stored user data', enabled: true },
    { label: 'SSL/TLS Enforcement', desc: 'Force HTTPS for all connections', enabled: true },
  ];
  const [sec, setSec] = useState(settings);

  return (
    <div className="fade-in">
      <div className="page-header"><div><h1 className="page-title">Security Management</h1><p className="page-subtitle">Configure system security settings</p></div>
        <button className="btn btn-primary" onClick={() => toast.success('Security settings saved!')}>Save Settings</button>
      </div>
      <div className="card">
        <div className="card-title" style={{ marginBottom: 16 }}>Security Configuration</div>
        {sec.map((s, i) => (
          <div key={s.label} className="flex items-center justify-between" style={{ padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{s.label}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s.desc}</div>
            </div>
            <label className="toggle">
              <input type="checkbox" checked={s.enabled} onChange={e => setSec(prev => prev.map((x, j) => j === i ? { ...x, enabled: e.target.checked } : x))} />
              <span className="toggle-slider"></span>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminAPI() {
  const [keys, setKeys] = useState([
    { id: 1, name: 'Production API Key', key: 'zds_prod_••••••••••••abc123', scope: 'read:write', status: 'active', created: '2025-01-15', lastUsed: '2025-08-26' },
    { id: 2, name: 'Analytics Key', key: 'zds_read_••••••••••••def456', scope: 'read', status: 'active', created: '2025-03-20', lastUsed: '2025-08-20' },
    { id: 3, name: 'Legacy Integration', key: 'zds_••••••••••••ghi789', scope: 'read', status: 'revoked', created: '2024-12-01', lastUsed: '2025-07-01' },
  ]);

  return (
    <div className="fade-in">
      <div className="page-header"><div><h1 className="page-title">API Management</h1><p className="page-subtitle">Manage API keys and access</p></div>
        <button className="btn btn-primary" onClick={() => { setKeys(prev => [...prev, { id: Date.now(), name: 'New API Key', key: 'zds_new_••••••••••••' + Math.random().toString(36).slice(2, 8), scope: 'read', status: 'active', created: new Date().toLocaleDateString(), lastUsed: '—' }]); toast.success('New API key generated'); }}>+ Generate Key</button>
      </div>
      <div className="card">
        <div className="table-wrapper"><table className="table">
          <thead><tr><th>Name</th><th>Key</th><th>Scope</th><th>Status</th><th>Created</th><th>Last Used</th><th>Actions</th></tr></thead>
          <tbody>{keys.map(k => (
            <tr key={k.id}>
              <td><strong>{k.name}</strong></td>
              <td><code style={{ fontSize: 12, color: 'var(--accent-primary)', background: 'var(--bg-input)', padding: '2px 8px', borderRadius: 4 }}>{k.key}</code></td>
              <td><span className="badge badge-muted">{k.scope}</span></td>
              <td><span className={`badge ${k.status === 'active' ? 'badge-success' : 'badge-danger'}`}>{k.status}</span></td>
              <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{k.created}</td>
              <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{k.lastUsed}</td>
              <td><button className="btn btn-danger btn-sm" onClick={() => { setKeys(prev => prev.map(x => x.id === k.id ? { ...x, status: 'revoked' } : x)); toast.success('Key revoked'); }}>Revoke</button></td>
            </tr>
          ))}</tbody>
        </table></div>
      </div>
    </div>
  );
}

export function AdminPayments() {
  const plans = [
    { name: 'Free', price: '₫0', users: 624, revenue: '₫0', features: ['5 dashboards', '10 widgets', 'Community support'] },
    { name: 'Pro', price: '₫299,000/mo', users: 487, revenue: '₫145,813,000', features: ['Unlimited dashboards', 'Advanced charts', 'Email support', 'API access'] },
    { name: 'Enterprise', price: '₫999,000/mo', users: 173, revenue: '₫172,827,000', features: ['Everything in Pro', 'Custom integrations', 'Dedicated support', 'SLA 99.9%'] },
  ];

  return (
    <div className="fade-in">
      <div className="page-header"><div><h1 className="page-title">Payment Accounts</h1><p className="page-subtitle">Revenue and subscription overview</p></div></div>
      <div className="grid grid-3" style={{ marginBottom: 24 }}>
        {plans.map(p => (
          <div key={p.name} className="card" style={{ border: p.name === 'Pro' ? '2px solid var(--accent-primary)' : '1px solid var(--border)' }}>
            {p.name === 'Pro' && <div style={{ fontSize: 11, background: 'var(--accent-primary)', color: 'white', textAlign: 'center', padding: '4px', borderRadius: '10px 10px 0 0', margin: '-24px -24px 16px', fontWeight: 700 }}>MOST POPULAR</div>}
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>{p.name}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent-primary)', marginBottom: 8 }}>{p.price}</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>{p.users} subscribers</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent-green)', marginBottom: 12 }}>{p.revenue}/mo</div>
            {p.features.map(f => <div key={f} style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>✓ {f}</div>)}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminPackages() {
  return (
    <div className="fade-in">
      <div className="page-header"><div><h1 className="page-title">Service Packages</h1><p className="page-subtitle">Manage subscription plans</p></div>
        <button className="btn btn-primary" onClick={() => toast.success('Saved!')}>Save Changes</button>
      </div>
      <div className="grid grid-3">
        {[{ name: 'Free', color: 'var(--text-muted)', limit: 5 }, { name: 'Pro', color: 'var(--accent-primary)', limit: -1 }, { name: 'Enterprise', color: 'var(--accent-green)', limit: -1 }].map(pkg => (
          <div key={pkg.name} className="card">
            <div style={{ fontWeight: 700, fontSize: 16, color: pkg.color, marginBottom: 16 }}>{pkg.name} Plan</div>
            <div className="form-group"><label className="form-label">Max Dashboards</label><input className="form-input" defaultValue={pkg.limit === -1 ? 'Unlimited' : pkg.limit} /></div>
            <div className="form-group"><label className="form-label">Max Widgets per Dashboard</label><input className="form-input" defaultValue={pkg.limit === -1 ? 'Unlimited' : pkg.limit * 4} /></div>
            <div className="form-group"><label className="form-label">API Access</label>
              <select className="form-select" defaultValue={pkg.name === 'Free' ? 'no' : 'yes'}><option value="yes">Yes</option><option value="no">No</option></select></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminSessions() {
  const sessions = [
    { id: 1, user: 'Admin System', email: 'admin@zdashstack.com', ip: '192.168.1.1', browser: 'Chrome 126', os: 'Windows 11', status: 'active', lastActive: 'Just now' },
    { id: 2, user: 'Nguyễn Văn An', email: 'an@zdashstack.com', ip: '192.168.1.10', browser: 'Firefox 125', os: 'macOS', status: 'active', lastActive: '5 min ago' },
    { id: 3, user: 'Trần Thị Bình', email: 'binh@zdashstack.com', ip: '10.0.0.45', browser: 'Safari 17', os: 'iOS', status: 'idle', lastActive: '1 hour ago' },
    { id: 4, user: 'Phạm Thị Dung', email: 'dung@zdashstack.com', ip: '172.16.0.20', browser: 'Edge 125', os: 'Windows 10', status: 'expired', lastActive: '2 days ago' },
  ];

  return (
    <div className="fade-in">
      <div className="page-header"><div><h1 className="page-title">Login Sessions</h1><p className="page-subtitle">Monitor active user sessions</p></div></div>
      <div className="card">
        <div className="table-wrapper"><table className="table">
          <thead><tr><th>User</th><th>IP</th><th>Browser/OS</th><th>Status</th><th>Last Active</th><th>Actions</th></tr></thead>
          <tbody>{sessions.map(s => (
            <tr key={s.id}>
              <td><div><div style={{ fontWeight: 600, fontSize: 13 }}>{s.user}</div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.email}</div></div></td>
              <td style={{ fontFamily: 'monospace', fontSize: 13 }}>{s.ip}</td>
              <td style={{ fontSize: 13 }}>{s.browser} · {s.os}</td>
              <td><span className={`badge ${s.status === 'active' ? 'badge-success' : s.status === 'idle' ? 'badge-warning' : 'badge-muted'}`}>{s.status}</span></td>
              <td style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{s.lastActive}</td>
              <td><button className="btn btn-danger btn-sm" onClick={() => toast.success('Session terminated')}>Terminate</button></td>
            </tr>
          ))}</tbody>
        </table></div>
      </div>
    </div>
  );
}

export function AdminEventLogs() {
  const events = [
    { id: 1, event: 'USER_LOGIN', user: 'admin@zdashstack.com', ip: '192.168.1.1', severity: 'info', timestamp: new Date().toISOString() },
    { id: 2, event: 'DASHBOARD_CREATED', user: 'an@zdashstack.com', ip: '192.168.1.10', severity: 'info', timestamp: new Date(Date.now()-3600000).toISOString() },
    { id: 3, event: 'FAILED_LOGIN', user: 'unknown@hack.com', ip: '185.100.87.12', severity: 'warn', timestamp: new Date(Date.now()-7200000).toISOString() },
    { id: 4, event: 'USER_BANNED', user: 'cuong@zdashstack.com', ip: '192.168.1.1', severity: 'warn', timestamp: new Date(Date.now()-86400000).toISOString() },
    { id: 5, event: 'API_KEY_GENERATED', user: 'dung@zdashstack.com', ip: '192.168.1.20', severity: 'info', timestamp: new Date(Date.now()-172800000).toISOString() },
  ];

  const sevColor = { info: 'badge-info', warn: 'badge-warning', error: 'badge-danger' };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Event Logs</h1><p className="page-subtitle">Critical system event history</p></div>
        <button className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Download size={14} /> Export
        </button>
      </div>
      <div className="card">
        <div className="table-wrapper"><table className="table">
          <thead><tr><th>Event</th><th>User</th><th>IP</th><th>Severity</th><th>Timestamp</th></tr></thead>
          <tbody>{events.map(e => (
            <tr key={e.id}>
              <td><code style={{ fontSize: 12, color: 'var(--accent-primary)', background: 'var(--bg-input)', padding: '2px 8px', borderRadius: 4 }}>{e.event}</code></td>
              <td style={{ fontSize: 13 }}>{e.user}</td>
              <td style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text-muted)' }}>{e.ip}</td>
              <td><span className={`badge ${sevColor[e.severity]}`}>{e.severity}</span></td>
              <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{new Date(e.timestamp).toLocaleString()}</td>
            </tr>
          ))}</tbody>
        </table></div>
      </div>
    </div>
  );
}

export function AdminBackup() {
  const backups = [
    { id: 1, name: 'Full Backup - Aug 26', size: '2.4 GB', type: 'full', status: 'completed', createdAt: new Date().toISOString() },
    { id: 2, name: 'Daily Backup - Aug 25', size: '1.8 GB', type: 'incremental', status: 'completed', createdAt: new Date(Date.now()-86400000).toISOString() },
    { id: 3, name: 'Weekly Backup - Aug 19', size: '2.1 GB', type: 'full', status: 'completed', createdAt: new Date(Date.now()-604800000).toISOString() },
  ];

  return (
    <div className="fade-in">
      <div className="page-header"><div><h1 className="page-title">Data Backup</h1><p className="page-subtitle">Manage system backups and restoration</p></div>
        <button className="btn btn-primary" onClick={() => toast.success('Backup initiated!')} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Upload size={14} /> Create Backup
        </button>
      </div>

      <div className="grid grid-3" style={{ marginBottom: 24 }}>
        {[{ l: 'Total Backups', v: backups.length, c: 'purple', Icon: HardDrive },
          { l: 'Total Size', v: '6.3 GB', c: 'blue', Icon: Package },
          { l: 'Last Backup', v: 'Today', c: 'green', Icon: CheckCircle }].map(s => {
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
        <div className="table-wrapper"><table className="table">
          <thead><tr><th>Name</th><th>Size</th><th>Type</th><th>Status</th><th>Created</th><th>Actions</th></tr></thead>
          <tbody>{backups.map(b => (
            <tr key={b.id}>
              <td><strong>{b.name}</strong></td>
              <td>{b.size}</td>
              <td><span className="badge badge-muted">{b.type}</span></td>
              <td><span className="badge badge-success">{b.status}</span></td>
              <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{new Date(b.createdAt).toLocaleDateString()}</td>
              <td>
                <div className="flex gap-2">
                  <button className="btn btn-secondary btn-sm" onClick={() => toast.success('Restoring...')}>Restore</button>
                  <button className="btn btn-ghost btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Download size={12} /> Download
                  </button>
                </div>
              </td>
            </tr>
          ))}</tbody>
        </table></div>
      </div>
    </div>
  );
}
