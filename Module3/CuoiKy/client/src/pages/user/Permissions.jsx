import { useState } from 'react';
import toast from 'react-hot-toast';

const mockDashboards = [
  { id: '1', title: 'Sales Overview Dashboard' },
  { id: '2', title: 'Marketing Analytics' },
  { id: '3', title: 'Financial Reports' },
];

const roles = ['viewer', 'commenter', 'editor', 'owner'];

const mockPerms = [
  { id: 1, user: 'Trần Thị Bình', email: 'binh@zdashstack.com', avatar: 'TB', dashboard: 'Sales Overview Dashboard', role: 'viewer' },
  { id: 2, user: 'Lê Văn Cường', email: 'cuong@zdashstack.com', avatar: 'LC', dashboard: 'Marketing Analytics', role: 'editor' },
];

export default function Permissions() {
  const [perms, setPerms] = useState(mockPerms);
  const [selectedDashboard, setSelectedDashboard] = useState('all');

  const updateRole = (id, role) => {
    setPerms(prev => prev.map(p => p.id === id ? { ...p, role } : p));
    toast.success('Permission updated');
  };

  const filtered = selectedDashboard === 'all' ? perms : perms.filter(p => p.dashboard === selectedDashboard);

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Access Permissions</h1><p className="page-subtitle">Manage who can access your dashboards</p></div>
      </div>

      <div className="flex items-center gap-3" style={{ marginBottom: 20 }}>
        <select className="form-select" style={{ width: 260 }} value={selectedDashboard} onChange={e => setSelectedDashboard(e.target.value)}>
          <option value="all">All Dashboards</option>
          {mockDashboards.map(d => <option key={d.id} value={d.title}>{d.title}</option>)}
        </select>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Shared Access</div></div>
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>User</th><th>Dashboard</th><th>Role</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="avatar avatar-sm">{p.avatar}</div>
                      <div><div style={{ fontWeight: 600, fontSize: 13 }}>{p.user}</div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.email}</div></div>
                    </div>
                  </td>
                  <td style={{ fontSize: 13 }}>{p.dashboard}</td>
                  <td>
                    <select className="form-select" style={{ width: 120 }} value={p.role} onChange={e => updateRole(p.id, e.target.value)}>
                      {roles.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => { setPerms(prev => prev.filter(x => x.id !== p.id)); toast.success('Access revoked'); }}>Revoke</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
