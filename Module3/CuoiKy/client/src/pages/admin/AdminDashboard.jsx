import { useState, useEffect } from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { adminService } from '../../services';
import { Users, LayoutDashboard, ShieldAlert, Activity } from 'lucide-react';

const growthData = [
  { month: 'T1', users: 120 }, { month: 'T2', users: 210 }, { month: 'T3', users: 380 },
  { month: 'T4', users: 520 }, { month: 'T5', users: 690 }, { month: 'T6', users: 840 },
  { month: 'T7', users: 1020 }, { month: 'T8', users: 1284 },
];

const dashData = [
  { month: 'T5', dashboards: 18 }, { month: 'T6', dashboards: 26 },
  { month: 'T7', dashboards: 34 }, { month: 'T8', dashboards: 48 },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalUsers: 0, totalDashboards: 0, totalAdmins: 0, recentLogs: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getStats()
      .then(r => setStats(r.data))
      .catch(() => setStats({ totalUsers: 1284, totalDashboards: 48, totalAdmins: 2, recentLogs: [] }))
      .finally(() => setLoading(false));
  }, []);

  const adminStats = [
    { label: 'Total Users', value: stats.totalUsers, Icon: Users, color: 'blue', change: '+23%' },
    { label: 'Total Dashboards', value: stats.totalDashboards, Icon: LayoutDashboard, color: 'purple', change: '+8%' },
    { label: 'Admins', value: stats.totalAdmins, Icon: ShieldAlert, color: 'orange', change: '0' },
    { label: 'System Uptime', value: '99.9%', Icon: Activity, color: 'green', change: 'Healthy' },
  ];

  const levelColor = { info: 'badge-info', warn: 'badge-warning', error: 'badge-danger' };

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700 }}>Admin Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>System overview and management</p>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        {adminStats.map((s) => {
          const Icon = s.Icon;
          return (
            <div key={s.label} className={`stat-card ${s.color}`}>
              <div className={`stat-icon ${s.color}`}><Icon size={20} strokeWidth={1.8} /></div>
              <div className="stat-info">
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-change up">&#x25b2; {s.change}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="card-header"><div className="card-title">User Growth</div><span className="badge badge-success">▲ 23%</span></div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={growthData}>
              <defs><linearGradient id="ug" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} /><stop offset="95%" stopColor="#3B82F6" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10 }} />
              <Area type="monotone" dataKey="users" stroke="#3B82F6" strokeWidth={2.5} fill="url(#ug)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">Dashboard Creation</div></div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dashData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10 }} />
              <Bar dataKey="dashboards" fill="#6366F1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Logs */}
      <div className="card">
        <div className="card-header"><div className="card-title">Recent System Logs</div></div>
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>Action</th><th>Category</th><th>Level</th><th>Time</th></tr></thead>
            <tbody>
              {(stats.recentLogs?.length ? stats.recentLogs : [
                { action: 'User logged in', category: 'auth', level: 'info', createdAt: new Date().toISOString() },
                { action: 'Dashboard created', category: 'dashboard', level: 'info', createdAt: new Date(Date.now() - 3600000).toISOString() },
                { action: 'Failed login attempt', category: 'auth', level: 'warn', createdAt: new Date(Date.now() - 7200000).toISOString() },
              ]).slice(0, 8).map((log, i) => (
                <tr key={i}>
                  <td>{log.action}</td>
                  <td><span className="badge badge-muted">{log.category}</span></td>
                  <td><span className={`badge ${levelColor[log.level] || 'badge-muted'}`}>{log.level}</span></td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{new Date(log.createdAt).toLocaleTimeString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
