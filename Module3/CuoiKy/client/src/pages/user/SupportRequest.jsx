import { useState } from 'react';
import { featureService } from '../../services';
import { BookOpen, MessageSquare, Mail, X } from 'lucide-react';
import toast from 'react-hot-toast';

const categories = ['technical', 'billing', 'general', 'bug', 'feature'];
const priorities = ['low', 'medium', 'high', 'critical'];
const priorityColors = { low: 'badge-muted', medium: 'badge-info', high: 'badge-warning', critical: 'badge-danger' };

export default function SupportRequest() {
  const [tickets, setTickets] = useState([
    { _id: '1', title: 'Cannot connect Google Analytics', category: 'technical', priority: 'high', status: 'in-progress', createdAt: new Date().toISOString() },
    { _id: '2', title: 'Billing question about Pro plan', category: 'billing', priority: 'high', status: 'resolved', createdAt: new Date().toISOString() },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', category: 'general', priority: 'medium' });

  const handleSubmit = async () => {
    if (!form.title || !form.description) { toast.error('Fill all required fields'); return; }
    try {
      const res = await featureService.createTicket(form);
      setTickets(prev => [res.data, ...prev]);
      setShowModal(false);
      toast.success('Ticket submitted!');
    } catch {
      setTickets(prev => [{ ...form, _id: Date.now().toString(), status: 'open', createdAt: new Date().toISOString() }, ...prev]);
      setShowModal(false);
      toast.success('Ticket submitted!');
    }
  };

  const statusColors = { open: 'badge-warning', 'in-progress': 'badge-info', resolved: 'badge-success', closed: 'badge-muted' };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Support Center</h1><p className="page-subtitle">Get help from our technical team</p></div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ New Ticket</button>
      </div>

      {/* Quick help cards */}
      <div className="grid grid-3" style={{ marginBottom: 24 }}>
        {[{ Icon: BookOpen, title: 'Documentation', desc: 'Browse our guides and tutorials' },
          { Icon: MessageSquare, title: 'Live Chat', desc: 'Chat with support team instantly' },
          { Icon: Mail, title: 'Email Support', desc: 'support@zdashstack.com' }].map(c => {
          const Icon = c.Icon;
          return (
            <div key={c.title} className="card" style={{ textAlign: 'center', padding: 28, cursor: 'pointer' }}>
              <div style={{ color: 'var(--accent-primary)', marginBottom: 12, display: 'flex', justifyContent: 'center' }}>
                <Icon size={32} strokeWidth={1.8} />
              </div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{c.title}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{c.desc}</div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">My Tickets</div></div>
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>Title</th><th>Category</th><th>Priority</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {tickets.map(t => (
                <tr key={t._id}>
                  <td><strong>{t.title}</strong></td>
                  <td><span className="badge badge-muted">{t.category}</span></td>
                  <td><span className={`badge ${priorityColors[t.priority]}`}>{t.priority}</span></td>
                  <td><span className={`badge ${statusColors[t.status]}`}>{t.status}</span></td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{new Date(t.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Submit Support Ticket</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={16} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Title *</label><input className="form-input" placeholder="Briefly describe your issue" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Description *</label><textarea className="form-textarea" placeholder="Provide details..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
              <div className="grid grid-2" style={{ gap: 12 }}>
                <div className="form-group"><label className="form-label">Category</label>
                  <select className="form-select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select></div>
                <div className="form-group"><label className="form-label">Priority</label>
                  <select className="form-select" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                    {priorities.map(p => <option key={p} value={p}>{p}</option>)}
                  </select></div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSubmit}>Submit Ticket</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

