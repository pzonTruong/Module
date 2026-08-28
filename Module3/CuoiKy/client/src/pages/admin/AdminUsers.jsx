import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { Search, X } from 'lucide-react';
import toast from 'react-hot-toast';

const statusColors = { active: 'badge-success', inactive: 'badge-warning', banned: 'badge-danger' };
const planColors = { free: 'badge-muted', pro: 'badge-info', enterprise: 'badge-primary' };

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user', status: 'active', plan: 'free', department: '' });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await adminService.getUsers({ page, limit: 8, search, role: roleFilter, status: statusFilter });
      setUsers(res.data.users);
      setTotal(res.data.total);
    } catch {
      setUsers([
        { _id: '1', name: 'Admin System', email: 'admin@zdashstack.com', role: 'admin', status: 'active', plan: 'enterprise', department: 'IT', createdAt: new Date().toISOString() },
        { _id: '2', name: 'Nguyễn Văn An', email: 'an@zdashstack.com', role: 'user', status: 'active', plan: 'pro', department: 'Marketing', createdAt: new Date().toISOString() },
        { _id: '3', name: 'Trần Thị Bình', email: 'binh@zdashstack.com', role: 'user', status: 'active', plan: 'free', department: 'Sales', createdAt: new Date().toISOString() },
        { _id: '4', name: 'Lê Văn Cường', email: 'cuong@zdashstack.com', role: 'user', status: 'inactive', plan: 'free', department: 'Finance', createdAt: new Date().toISOString() },
        { _id: '5', name: 'Phạm Thị Dung', email: 'dung@zdashstack.com', role: 'user', status: 'active', plan: 'pro', department: 'Operations', createdAt: new Date().toISOString() },
      ]);
      setTotal(5);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(); }, [page, search, roleFilter, statusFilter]);

  const openCreate = () => { setEditUser(null); setForm({ name: '', email: '', password: '', role: 'user', status: 'active', plan: 'free', department: '' }); setShowModal(true); };
  const openEdit = (u) => { setEditUser(u); setForm({ name: u.name, email: u.email, password: '', role: u.role, status: u.status, plan: u.plan, department: u.department || '' }); setShowModal(true); };

  const handleSave = async () => {
    try {
      if (editUser) {
        const res = await adminService.updateUser(editUser._id, form);
        setUsers(prev => prev.map(u => u._id === editUser._id ? res.data : u));
        toast.success('User updated');
      } else {
        const res = await adminService.createUser(form);
        setUsers(prev => [res.data, ...prev]);
        toast.success('User created');
      }
      setShowModal(false);
    } catch { toast.error('Operation failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return;
    try {
      await adminService.deleteUser(id);
      setUsers(prev => prev.filter(u => u._id !== id));
      toast.success('User deleted');
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">User Management</h1><p className="page-subtitle">Manage system users and their access</p></div>
        <button className="btn btn-primary" onClick={openCreate}>+ Add User</button>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: 20, padding: '14px 20px' }}>
        <div className="flex items-center gap-3" style={{ flexWrap: 'wrap' }}>
          <div className="search-bar" style={{ flex: 1 }}>
            <span className="search-icon"><Search size={16} /></span>
            <input className="form-input" placeholder="Search by name or email..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <select className="form-select" style={{ width: 140 }} value={roleFilter} onChange={e => { setRoleFilter(e.target.value); setPage(1); }}>
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
          <select className="form-select" style={{ width: 140 }} value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="banned">Banned</option>
          </select>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Users ({total})</div>
        </div>
        {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
          <>
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th>User</th><th>Role</th><th>Department</th><th>Plan</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id}>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="avatar avatar-sm">{u.name?.split(' ').map(n => n[0]).slice(0, 2).join('')}</div>
                          <div><div style={{ fontWeight: 600, fontSize: 13 }}>{u.name}</div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{u.email}</div></div>
                        </div>
                      </td>
                      <td><span className={`badge ${u.role === 'admin' ? 'badge-danger' : 'badge-primary'}`}>{u.role}</span></td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{u.department || '—'}</td>
                      <td><span className={`badge ${planColors[u.plan]}`}>{u.plan}</span></td>
                      <td><span className={`badge ${statusColors[u.status]}`}>{u.status}</span></td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div className="flex gap-2">
                          <button className="btn btn-secondary btn-sm" onClick={() => openEdit(u)}>Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u._id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="pagination">
              <div className="pagination-info">Showing {users.length} of {total} users</div>
              <div className="pagination-btns">
                <button className="page-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
                {[...Array(Math.ceil(total / 8))].map((_, i) => (
                  <button key={i} className={`page-btn${page === i + 1 ? ' active' : ''}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
                ))}
                <button className="page-btn" disabled={page >= Math.ceil(total / 8)} onClick={() => setPage(p => p + 1)}>›</button>
              </div>
            </div>
          </>
        )}
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{editUser ? 'Edit User' : 'Create User'}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={16} /></button>
            </div>
            <div className="modal-body">
              <div className="grid grid-2" style={{ gap: 12 }}>
                <div className="form-group" style={{ gridColumn: '1/-1' }}><label className="form-label">Full Name</label><input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Email</label><input type="email" className="form-input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Password {editUser && '(leave blank to keep)'}</label><input type="password" className="form-input" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder={editUser ? '••••••' : ''} /></div>
                <div className="form-group"><label className="form-label">Role</label><select className="form-select" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}><option value="user">User</option><option value="admin">Admin</option></select></div>
                <div className="form-group"><label className="form-label">Status</label><select className="form-select" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}><option value="active">Active</option><option value="inactive">Inactive</option><option value="banned">Banned</option></select></div>
                <div className="form-group"><label className="form-label">Plan</label><select className="form-select" value={form.plan} onChange={e => setForm({ ...form, plan: e.target.value })}><option value="free">Free</option><option value="pro">Pro</option><option value="enterprise">Enterprise</option></select></div>
                <div className="form-group"><label className="form-label">Department</label><input className="form-input" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} /></div>
              </div>
            </div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>{editUser ? 'Update' : 'Create'}</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

