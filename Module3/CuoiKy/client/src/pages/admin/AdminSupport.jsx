import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { Headphones, Mail, Settings, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const priorityColor = { low: 'badge-muted', medium: 'badge-info', high: 'badge-warning', critical: 'badge-danger' };
const statusColor = { open: 'badge-warning', 'in-progress': 'badge-info', resolved: 'badge-success', closed: 'badge-muted' };

export default function AdminSupport() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    adminService.getTickets()
      .then(r => setTickets(r.data))
      .catch(() => setTickets([
        { _id: '1', title: 'Cannot connect Google Analytics', category: 'technical', priority: 'high', status: 'in-progress', owner: { name: 'Nguyễn Văn An', email: 'an@zdashstack.com' }, createdAt: new Date().toISOString() },
        { _id: '2', title: 'Dashboard not loading widgets', category: 'bug', priority: 'critical', status: 'open', owner: { name: 'Trần Thị Bình', email: 'binh@zdashstack.com' }, createdAt: new Date(Date.now() - 86400000).toISOString() },
        { _id: '3', title: 'Billing question about Pro plan', category: 'billing', priority: 'high', status: 'resolved', owner: { name: 'Nguyễn Văn An' }, createdAt: new Date(Date.now() - 172800000).toISOString() },
        { _id: '4', title: 'Request for bulk export feature', category: 'feature', priority: 'low', status: 'open', owner: { name: 'Phạm Thị Dung' }, createdAt: new Date(Date.now() - 259200000).toISOString() },
      ]))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await adminService.updateTicket(id, { status });
      setTickets(prev => prev.map(t => t._id === id ? { ...t, status } : t));
      toast.success('Status updated');
    } catch { toast.error('Failed'); }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Support Management</h1><p className="page-subtitle">Handle user support tickets</p></div>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 20 }}>
        {[{ l: 'Total', v: tickets.length, c: 'purple', Icon: Headphones },
          { l: 'Open', v: tickets.filter(t => t.status === 'open').length, c: 'orange', Icon: Mail },
          { l: 'In Progress', v: tickets.filter(t => t.status === 'in-progress').length, c: 'blue', Icon: Settings },
          { l: 'Resolved', v: tickets.filter(t => t.status === 'resolved').length, c: 'green', Icon: CheckCircle }].map(s => {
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
        <div className="card-header"><div className="card-title">All Tickets</div></div>
        {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
          <div className="table-wrapper">
            <table className="table">
              <thead><tr><th>Title</th><th>User</th><th>Category</th><th>Priority</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
              <tbody>
                {tickets.map(t => (
                  <tr key={t._id}>
                    <td><strong style={{ fontSize: 13 }}>{t.title}</strong></td>
                    <td style={{ fontSize: 13 }}>{t.owner?.name}</td>
                    <td><span className="badge badge-muted">{t.category}</span></td>
                    <td><span className={`badge ${priorityColor[t.priority]}`}>{t.priority}</span></td>
                    <td>
                      <select className="form-select" style={{ width: 120 }} value={t.status} onChange={e => updateStatus(t._id, e.target.value)}>
                        {['open', 'in-progress', 'resolved', 'closed'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{new Date(t.createdAt).toLocaleDateString()}</td>
                    <td><button className="btn btn-secondary btn-sm">View</button></td>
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

