import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Puzzle, Plug, TrendingUp } from 'lucide-react';
import { dashboardService } from '../../services';

const areaData = [
  { month: 'T1', revenue: 42000, users: 320 }, { month: 'T2', revenue: 58000, users: 410 },
  { month: 'T3', revenue: 51000, users: 380 }, { month: 'T4', revenue: 75000, users: 520 },
  { month: 'T5', revenue: 89000, users: 640 }, { month: 'T6', revenue: 95000, users: 710 },
  { month: 'T7', revenue: 112000, users: 820 }, { month: 'T8', revenue: 124500, users: 940 },
];

const barData = [
  { name: 'Mon', value: 42 }, { name: 'Tue', value: 67 }, { name: 'Wed', value: 53 },
  { name: 'Thu', value: 89 }, { name: 'Fri', value: 74 }, { name: 'Sat', value: 35 }, { name: 'Sun', value: 28 },
];

const pieData = [
  { name: 'Pro', value: 45 }, { name: 'Free', value: 30 }, { name: 'Enterprise', value: 25 },
];

const COLORS = ['#6366F1', '#10B981', '#F59E0B'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 14px' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: 12, marginBottom: 6 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 600 }}>
            {p.name}: {typeof p.value === 'number' && p.value > 1000 ? `₫${p.value.toLocaleString()}` : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { user } = useAuth();
  const [dashboards, setDashboards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardService.getAll()
      .then(res => setDashboards(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Total Dashboards', value: dashboards.length || 3, change: '+2', Icon: LayoutDashboard, color: 'purple' },
    { label: 'Active Widgets', value: 24, change: '+8', Icon: Puzzle, color: 'blue' },
    { label: 'Data Sources', value: 4, change: '+1', Icon: Plug, color: 'green' },
    { label: 'Reports Generated', value: 12, change: '+3', Icon: TrendingUp, color: 'orange' },
  ];

  return (
    <div className="fade-in">
      {/* Welcome */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700 }}>
          Good morning, {user?.name?.split(' ')[0]}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>
          Here's what's happening with your dashboards today.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        {stats.map((s) => {
          const Icon = s.Icon;
          return (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <div className={`stat-icon ${s.color}`}><Icon size={20} strokeWidth={1.8} /></div>
            <div className="stat-info">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-change up">▲ {s.change} this month</div>
            </div>
          </div>
        );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-2" style={{ marginBottom: 24 }}>
        {/* Revenue Chart */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Revenue Overview</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Monthly trend 2025</div>
            </div>
            <span className="badge badge-success">▲ +12.5%</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="Revenue (₫)" stroke="#6366F1" strokeWidth={2.5} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* User Distribution Pie */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">User Plan Distribution</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>By subscription plan</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" paddingAngle={4}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} strokeWidth={0} />)}
              </Pie>
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }} />
              <Legend iconType="circle" formatter={(v) => <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Weekly Activity + My Dashboards */}
      <div className="grid grid-2">
        {/* Bar chart */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Weekly Activity</div>
            <span className="badge badge-info">This week</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }} />
              <Bar dataKey="value" name="Sessions" radius={[6, 6, 0, 0]}>
                {barData.map((_, i) => <Cell key={i} fill={i === 3 ? '#6366F1' : 'rgba(99,102,241,0.4)'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* My Dashboards */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">My Dashboards</div>
            <Link to="/my-dashboards" className="btn btn-ghost btn-sm">View all →</Link>
          </div>
          {loading ? (
            <div className="loading-container" style={{ minHeight: 160 }}><div className="spinner"></div></div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {(dashboards.length > 0 ? dashboards : [
                { _id: '1', title: 'Sales Overview Dashboard', tags: ['sales'], views: 145, status: 'active' },
                { _id: '2', title: 'Marketing Analytics', tags: ['marketing'], views: 89, status: 'active' },
                { _id: '3', title: 'Financial Reports', tags: ['finance'], views: 34, status: 'active' },
              ]).slice(0, 4).map((db) => (
                <div key={db._id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--accent-purple-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--accent-primary)' }}><LayoutDashboard size={18} strokeWidth={1.8} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }} className="truncate">{db.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{db.views} views</div>
                  </div>
                  <span className="badge badge-success">Active</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
