import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { dashboardService } from '../../services';
import { Activity, TrendingUp, BarChart2, PieChart, LineChart, Table2, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const widgetTemplates = [
  { type: 'stat', icon: Activity, label: 'Stat Card', desc: 'Show a KPI metric' },
  { type: 'chart-area', icon: TrendingUp, label: 'Area Chart', desc: 'Trend over time' },
  { type: 'chart-bar', icon: BarChart2, label: 'Bar Chart', desc: 'Compare categories' },
  { type: 'chart-pie', icon: PieChart, label: 'Pie Chart', desc: 'Part-to-whole ratio' },
  { type: 'chart-line', icon: LineChart, label: 'Line Chart', desc: 'Multi-series trend' },
  { type: 'table', icon: Table2, label: 'Data Table', desc: 'Tabular data view' },
];

export default function CreateDashboard() {
  const [form, setForm] = useState({ title: '', description: '', tags: '', isPublic: false });
  const [selectedWidgets, setSelectedWidgets] = useState([]);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const toggleWidget = (type) => {
    setSelectedWidgets(prev => prev.includes(type) ? prev.filter(w => w !== type) : [...prev, type]);
  };

  const handleSubmit = async () => {
    if (!form.title.trim()) { toast.error('Dashboard title is required'); return; }
    setLoading(true);
    try {
      const res = await dashboardService.create({
        ...form,
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      });
      // Add selected widgets
      for (const type of selectedWidgets) {
        await dashboardService.addWidget(res.data._id, { type, title: `${type} Widget` });
      }
      toast.success('Dashboard created successfully!');
      navigate('/my-dashboards');
    } catch {
      toast.error('Failed to create dashboard');
    } finally { setLoading(false); }
  };

  return (
    <div className="fade-in" style={{ maxWidth: 700, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Create Dashboard</h1>
          <p className="page-subtitle">Build a new dashboard with widgets</p>
        </div>
      </div>

      {/* Steps */}
      <div className="flex gap-2" style={{ marginBottom: 24 }}>
        {[1, 2].map(s => (
          <div key={s} onClick={() => step > s && setStep(s)} style={{
            flex: 1, padding: '12px 16px', borderRadius: 10,
            background: step === s ? 'var(--accent-purple-soft)' : 'var(--bg-card)',
            border: `1px solid ${step === s ? 'var(--accent-primary)' : 'var(--border)'}`,
            cursor: step > s ? 'pointer' : 'default',
            transition: 'var(--transition)',
          }}>
            <div style={{ fontSize: 12, color: step === s ? 'var(--accent-primary)' : 'var(--text-muted)', fontWeight: 600 }}>STEP {s}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: step === s ? 'var(--text-primary)' : 'var(--text-secondary)', marginTop: 2 }}>
              {s === 1 ? 'Basic Information' : 'Select Widgets'}
            </div>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="card">
          <div className="form-group">
            <label className="form-label">Dashboard Title *</label>
            <input className="form-input" placeholder="e.g. Sales Q4 Dashboard"
              value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-textarea" placeholder="Describe what this dashboard tracks..."
              value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Tags (comma-separated)</label>
            <input className="form-input" placeholder="sales, revenue, quarterly"
              value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} />
          </div>
          <div className="flex items-center gap-3" style={{ padding: '12px', background: 'var(--bg-input)', borderRadius: 8 }}>
            <label className="toggle">
              <input type="checkbox" checked={form.isPublic} onChange={e => setForm({ ...form, isPublic: e.target.checked })} />
              <span className="toggle-slider"></span>
            </label>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500 }}>Public Dashboard</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Visible to all users in the organization</div>
            </div>
          </div>
          <div className="flex justify-between" style={{ marginTop: 20 }}>
            <button className="btn btn-secondary" onClick={() => navigate('/my-dashboards')}>Cancel</button>
            <button className="btn btn-primary" onClick={() => form.title ? setStep(2) : toast.error('Title required')}>
              Next: Add Widgets →
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-header">
              <div className="card-title">Choose Widget Types</div>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selectedWidgets.length} selected</span>
            </div>
            <div className="grid grid-3" style={{ gap: 12 }}>
              {widgetTemplates.map(w => {
                const Icon = w.icon;
                const isSelected = selectedWidgets.includes(w.type);
                return (
                  <div key={w.type} onClick={() => toggleWidget(w.type)} style={{
                    padding: '16px', borderRadius: 10, cursor: 'pointer', transition: 'var(--transition)',
                    border: `2px solid ${isSelected ? 'var(--accent-primary)' : 'var(--border)'}`,
                    background: isSelected ? 'var(--accent-purple-soft)' : 'var(--bg-input)',
                  }}>
                    <div style={{ color: isSelected ? 'var(--accent-primary)' : 'var(--text-primary)', marginBottom: 8 }}>
                      <Icon size={26} strokeWidth={1.8} />
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>{w.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{w.desc}</div>
                    {isSelected && (
                      <div style={{ color: 'var(--accent-primary)', fontSize: 14, marginTop: 8, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Check size={16} /> Selected
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex justify-between">
            <button className="btn btn-secondary" onClick={() => setStep(1)}>← Back</button>
            <button className="btn btn-primary btn-lg" onClick={handleSubmit} disabled={loading}>
              {loading ? 'Creating...' : 'Create Dashboard'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

