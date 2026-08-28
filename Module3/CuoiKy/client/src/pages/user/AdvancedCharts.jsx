import { useState } from 'react';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PolarRadiusAxis } from 'recharts';

const radarData = [
  { subject: 'Revenue', A: 85, B: 65 }, { subject: 'Users', A: 72, B: 80 },
  { subject: 'Retention', A: 60, B: 75 }, { subject: 'Growth', A: 90, B: 55 },
  { subject: 'Engagement', A: 78, B: 70 }, { subject: 'Conversion', A: 68, B: 85 },
];

const multiLineData = [
  { month: 'T1', product_a: 40, product_b: 24, product_c: 35 },
  { month: 'T2', product_a: 55, product_b: 45, product_c: 28 },
  { month: 'T3', product_a: 48, product_b: 60, product_c: 42 },
  { month: 'T4', product_a: 70, product_b: 55, product_c: 58 },
  { month: 'T5', product_a: 85, product_b: 70, product_c: 65 },
  { month: 'T6', product_a: 95, product_b: 78, product_c: 72 },
];

const areaData = [
  { month: 'T1', users: 320, sessions: 850 }, { month: 'T2', users: 410, sessions: 1200 },
  { month: 'T3', users: 380, sessions: 980 }, { month: 'T4', users: 520, sessions: 1500 },
  { month: 'T5', users: 640, sessions: 1850 }, { month: 'T6', users: 710, sessions: 2100 },
];

const tooltipStyle = { background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 };

export default function AdvancedCharts() {
  const [activeChart, setActiveChart] = useState('multi-line');

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Advanced Charts</h1><p className="page-subtitle">Deep-dive analytics with advanced visualizations</p></div>
      </div>

      <div className="flex gap-2" style={{ marginBottom: 20 }}>
        {[['multi-line', 'Multi-Line'], ['area', 'Area Overlap'], ['radar', 'Radar']].map(([id, label]) => (
          <button key={id} className={`btn ${activeChart === id ? 'btn-primary' : 'btn-secondary'} btn-sm`} onClick={() => setActiveChart(id)}>{label}</button>
        ))}
      </div>

      {activeChart === 'multi-line' && (
        <div className="card">
          <div className="card-header"><div className="card-title">Product Performance Comparison</div><span className="badge badge-primary">Multi-series</span></div>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={multiLineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend formatter={v => <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{v}</span>} />
              <Line type="monotone" dataKey="product_a" name="Product A" stroke="#6366F1" strokeWidth={2.5} dot={{ fill: '#6366F1', r: 4 }} />
              <Line type="monotone" dataKey="product_b" name="Product B" stroke="#10B981" strokeWidth={2.5} dot={{ fill: '#10B981', r: 4 }} />
              <Line type="monotone" dataKey="product_c" name="Product C" stroke="#F59E0B" strokeWidth={2.5} dot={{ fill: '#F59E0B', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeChart === 'area' && (
        <div className="card">
          <div className="card-header"><div className="card-title">Users vs Sessions Overlap</div><span className="badge badge-success">Area Chart</span></div>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="uGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} /><stop offset="95%" stopColor="#6366F1" stopOpacity={0} /></linearGradient>
                <linearGradient id="sGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10B981" stopOpacity={0.3} /><stop offset="95%" stopColor="#10B981" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend formatter={v => <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{v}</span>} />
              <Area type="monotone" dataKey="users" name="Users" stroke="#6366F1" strokeWidth={2} fill="url(#uGrad)" />
              <Area type="monotone" dataKey="sessions" name="Sessions" stroke="#10B981" strokeWidth={2} fill="url(#sGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeChart === 'radar' && (
        <div className="card">
          <div className="card-header"><div className="card-title">Performance Radar - Q2 vs Q3</div><span className="badge badge-info">Radar Chart</span></div>
          <ResponsiveContainer width="100%" height={360}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#94A3B8', fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748B', fontSize: 10 }} />
              <Radar name="Q2" dataKey="A" stroke="#6366F1" fill="#6366F1" fillOpacity={0.25} strokeWidth={2} />
              <Radar name="Q3" dataKey="B" stroke="#10B981" fill="#10B981" fillOpacity={0.2} strokeWidth={2} />
              <Legend formatter={v => <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{v}</span>} />
              <Tooltip contentStyle={tooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
