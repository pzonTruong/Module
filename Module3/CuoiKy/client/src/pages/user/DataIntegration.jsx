import { useState, useEffect } from 'react';
import { featureService } from '../../services';
import { Plug, Database, Cloud, Globe, Folder, CheckCircle, AlertTriangle, RefreshCw, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function DataIntegration() {
  const [integrations, setIntegrations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', type: 'api', provider: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    featureService.getIntegrations()
      .then(r => setIntegrations(r.data))
      .catch(() => setIntegrations([
        { _id: '1', name: 'Google Analytics', type: 'api', provider: 'Google', status: 'connected', lastSync: new Date().toISOString() },
        { _id: '2', name: 'PostgreSQL DB', type: 'database', provider: 'PostgreSQL', status: 'connected', lastSync: new Date().toISOString() },
        { _id: '3', name: 'Salesforce CRM', type: 'third-party', provider: 'Salesforce', status: 'disconnected' },
      ]))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async () => {
    try {
      const res = await featureService.createIntegration(form);
      setIntegrations(prev => [res.data, ...prev]);
      setShowModal(false);
      toast.success('Integration added');
    } catch { toast.error('Failed to add integration'); }
  };

  const handleDelete = async (id) => {
    try {
      await featureService.deleteIntegration(id);
      setIntegrations(prev => prev.filter(i => i._id !== id));
      toast.success('Integration removed');
    } catch { toast.error('Failed'); }
  };

  const typeIcons = {
    api: Plug,
    database: Database,
    cloud: Cloud,
    'third-party': Globe,
    file: Folder
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Data Integration</h1><p className="page-subtitle">Connect external data sources to your dashboards</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Add Integration</button>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 20 }}>
        {[{ l: 'Total Sources', v: integrations.length, c: 'purple', Icon: Plug },
          { l: 'Connected', v: integrations.filter(i => i.status === 'connected').length, c: 'green', Icon: CheckCircle },
          { l: 'Disconnected', v: integrations.filter(i => i.status !== 'connected').length, c: 'orange', Icon: AlertTriangle },
          { l: 'Last Sync', v: 'Just now', c: 'blue', Icon: RefreshCw }].map(s => {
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
        <div className="card-header"><div className="card-title">Connected Sources</div></div>
        {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
          <div className="table-wrapper">
            <table className="table">
              <thead><tr><th>Name</th><th>Type</th><th>Provider</th><th>Status</th><th>Last Sync</th><th>Actions</th></tr></thead>
              <tbody>
                {integrations.map(i => {
                  const Icon = typeIcons[i.type] || Plug;
                  return (
                    <tr key={i._id}>
                      <td>
                        <div className="flex items-center gap-2">
                          <Icon size={16} strokeWidth={1.8} style={{ color: 'var(--accent-primary)' }} />
                          <strong>{i.name}</strong>
                        </div>
                      </td>
                      <td><span className="badge badge-muted">{i.type}</span></td>
                      <td>{i.provider}</td>
                      <td><span className={`badge ${i.status === 'connected' ? 'badge-success' : 'badge-warning'}`}>{i.status}</span></td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{i.lastSync ? new Date(i.lastSync).toLocaleDateString() : '—'}</td>
                      <td>
                        <div className="flex gap-2">
                          <button className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <RefreshCw size={12} /> Sync
                          </button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(i._id)}>Remove</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Add Data Integration</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={16} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Name</label>
                <input className="form-input" placeholder="My Integration" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Type</label>
                <select className="form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                  {['api', 'database', 'cloud', 'third-party', 'file'].map(t => <option key={t} value={t}>{t}</option>)}
                </select></div>
              <div className="form-group"><label className="form-label">Provider</label>
                <input className="form-input" placeholder="e.g. Google, MySQL" value={form.provider} onChange={e => setForm({ ...form, provider: e.target.value })} /></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAdd}>Add Integration</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

