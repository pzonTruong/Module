import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dashboardService } from '../../services';
import { Search, BarChart2, Globe, Lock, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

export default function MyDashboards() {
  const [dashboards, setDashboards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => { fetchDashboards(); }, []);

  const fetchDashboards = async () => {
    try {
      const res = await dashboardService.getAll();
      setDashboards(res.data);
    } catch {
      setDashboards([
        { _id: '1', title: 'Sales Overview', description: 'Revenue and sales tracking', tags: ['sales'], views: 145, status: 'active', isPublic: false, createdAt: new Date().toISOString() },
        { _id: '2', title: 'Marketing Analytics', description: 'Campaign performance', tags: ['marketing'], views: 89, status: 'active', isPublic: true, createdAt: new Date().toISOString() },
        { _id: '3', title: 'Financial Reports', description: 'Monthly financial data', tags: ['finance'], views: 34, status: 'active', isPublic: false, createdAt: new Date().toISOString() },
      ]);
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this dashboard?')) return;
    try {
      await dashboardService.delete(id);
      setDashboards(prev => prev.filter(d => d._id !== id));
      toast.success('Dashboard deleted');
    } catch { toast.error('Delete failed'); }
  };

  const filtered = dashboards.filter(d => d.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Dashboards</h1>
          <p className="page-subtitle">Manage and organize your dashboards</p>
        </div>
        <Link to="/create-dashboard" className="btn btn-primary">
          + Create Dashboard
        </Link>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: 20, padding: '16px 20px' }}>
        <div className="flex items-center gap-3">
          <div className="search-bar flex-1">
            <span className="search-icon"><Search size={16} /></span>
            <input className="form-input" placeholder="Search dashboards..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="form-select" style={{ width: 160 }}>
            <option>All Status</option>
            <option>Active</option>
            <option>Archived</option>
          </select>
        </div>
      </div>

      {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
        <div className="grid grid-auto">
          {filtered.map(db => (
            <div key={db._id} className="card" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Thumbnail */}
              <div style={{ height: 120, background: 'linear-gradient(135deg, var(--accent-purple-soft), rgba(99,102,241,0.05))', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)', marginBottom: 4 }}>
                <BarChart2 size={36} strokeWidth={1.8} />
              </div>
              <div className="flex items-center gap-2">
                <span className={`badge ${db.isPublic ? 'badge-info' : 'badge-muted'}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  {db.isPublic ? <><Globe size={12} /> Public</> : <><Lock size={12} /> Private</>}
                </span>
                <span className="badge badge-success">{db.status}</span>
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{db.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{db.description}</div>
              </div>
              <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                {(db.tags || []).map(t => <span key={t} className="badge badge-primary">{t}</span>)}
              </div>
              <div className="flex items-center justify-between" style={{ marginTop: 'auto', paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Eye size={13} /> {db.views} views
                </span>
                <div className="flex gap-2">
                  <Link to={`/share`} className="btn btn-ghost btn-sm">Share</Link>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(db._id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="empty-state" style={{ gridColumn: '1/-1' }}>
              <div className="empty-state-icon" style={{ display: 'flex', justifyContent: 'center' }}>
                <BarChart2 size={40} />
              </div>
              <h3>No dashboards found</h3>
              <p>Create your first dashboard to get started</p>
              <Link to="/create-dashboard" className="btn btn-primary">Create Dashboard</Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

