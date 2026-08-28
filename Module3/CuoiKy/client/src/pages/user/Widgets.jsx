import { useState } from 'react';
import { Activity, TrendingUp, BarChart2, PieChart, LineChart, Table2, X } from 'lucide-react';
import toast from 'react-hot-toast';

const widgetTypes = [
  { type: 'stat', icon: Activity, label: 'Stat Card' },
  { type: 'chart-area', icon: TrendingUp, label: 'Area Chart' },
  { type: 'chart-bar', icon: BarChart2, label: 'Bar Chart' },
  { type: 'chart-pie', icon: PieChart, label: 'Pie Chart' },
  { type: 'chart-line', icon: LineChart, label: 'Line Chart' },
  { type: 'table', icon: Table2, label: 'Data Table' },
];

const mockWidgets = [
  { id: 1, title: 'Total Revenue', type: 'stat', dataSource: 'sales_db', size: '3x2' },
  { id: 2, title: 'Revenue Trend', type: 'chart-area', dataSource: 'sales_db', size: '8x4' },
  { id: 3, title: 'User Distribution', type: 'chart-pie', dataSource: 'users_db', size: '4x4' },
  { id: 4, title: 'Weekly Activity', type: 'chart-bar', dataSource: 'analytics', size: '6x3' },
];

export default function Widgets() {
  const [widgets, setWidgets] = useState(mockWidgets);
  const [showModal, setShowModal] = useState(false);
  const [editWidget, setEditWidget] = useState(null);
  const [form, setForm] = useState({ title: '', type: 'stat', dataSource: '' });

  const handleSave = () => {
    if (!form.title) { toast.error('Widget title required'); return; }
    if (editWidget) {
      setWidgets(prev => prev.map(w => w.id === editWidget.id ? { ...w, ...form } : w));
      toast.success('Widget updated');
    } else {
      setWidgets(prev => [...prev, { ...form, id: Date.now(), size: '3x2' }]);
      toast.success('Widget added');
    }
    setShowModal(false);
    setEditWidget(null);
    setForm({ title: '', type: 'stat', dataSource: '' });
  };

  const openEdit = (w) => { setEditWidget(w); setForm({ title: w.title, type: w.type, dataSource: w.dataSource }); setShowModal(true); };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Widget Manager</h1><p className="page-subtitle">Add, edit and configure your dashboard widgets</p></div>
        <button className="btn btn-primary" onClick={() => { setEditWidget(null); setForm({ title: '', type: 'stat', dataSource: '' }); setShowModal(true); }}>+ Add Widget</button>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        {widgetTypes.map(wt => {
          const Icon = wt.icon;
          return (
            <div key={wt.type} className="card" style={{ textAlign: 'center', padding: 20, cursor: 'pointer', transition: 'var(--transition)' }}
              onClick={() => { setForm(f => ({ ...f, type: wt.type })); setShowModal(true); }}>
              <div style={{ color: 'var(--accent-primary)', marginBottom: 8, display: 'flex', justifyContent: 'center' }}>
                <Icon size={28} strokeWidth={1.8} />
              </div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>{wt.label}</div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">My Widgets ({widgets.length})</div></div>
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>Widget</th><th>Type</th><th>Data Source</th><th>Size</th><th>Actions</th></tr></thead>
            <tbody>
              {widgets.map(w => {
                const wt = widgetTypes.find(x => x.type === w.type);
                const Icon = wt?.icon || Activity;
                return (
                  <tr key={w.id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <Icon size={16} strokeWidth={1.8} style={{ color: 'var(--accent-primary)' }} />
                        <strong>{w.title}</strong>
                      </div>
                    </td>
                    <td><span className="badge badge-primary">{w.type}</span></td>
                    <td style={{ color: 'var(--text-secondary)' }}>{w.dataSource || '—'}</td>
                    <td><span className="badge badge-muted">{w.size}</span></td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn btn-secondary btn-sm" onClick={() => openEdit(w)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => { setWidgets(prev => prev.filter(x => x.id !== w.id)); toast.success('Deleted'); }}>Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{editWidget ? 'Edit Widget' : 'Add Widget'}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={16} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Widget Title</label><input className="form-input" placeholder="Revenue Chart" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Type</label>
                <select className="form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                  {widgetTypes.map(w => <option key={w.type} value={w.type}>{w.label}</option>)}
                </select></div>
              <div className="form-group"><label className="form-label">Data Source</label><input className="form-input" placeholder="sales_db, analytics..." value={form.dataSource} onChange={e => setForm({ ...form, dataSource: e.target.value })} /></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editWidget ? 'Update' : 'Add Widget'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

