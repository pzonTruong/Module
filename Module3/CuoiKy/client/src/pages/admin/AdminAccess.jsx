import { useState } from 'react';
import { Check } from 'lucide-react';
import toast from 'react-hot-toast';

const roles = ['Admin', 'Manager', 'Editor', 'Viewer', 'Guest'];
const mockGroups = [
  { id: 1, name: 'Marketing Team', members: 8, role: 'Editor', perms: ['Read', 'Write', 'Export'] },
  { id: 2, name: 'Finance Analysts', members: 4, role: 'Viewer', perms: ['Read', 'Export'] },
  { id: 3, name: 'IT Admins', members: 2, role: 'Admin', perms: ['Read', 'Write', 'Delete', 'Admin', 'Export'] },
];

export default function AdminAccess() {
  const [groups, setGroups] = useState(mockGroups);
  const allPerms = ['Read', 'Write', 'Delete', 'Admin', 'Export', 'Share'];

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Access Control</h1><p className="page-subtitle">Manage roles and permissions for users and groups</p></div>
        <button className="btn btn-primary" onClick={() => toast.success('Feature coming soon')}>+ New Group</button>
      </div>

      <div className="grid grid-2" style={{ gap: 20 }}>
        {/* Role Matrix */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Permission Matrix</div>
          <div className="table-wrapper">
            <table className="table">
              <thead><tr><th>Permission</th>{roles.map(r => <th key={r} style={{ textAlign: 'center' }}>{r}</th>)}</tr></thead>
              <tbody>
                {allPerms.map(perm => (
                  <tr key={perm}>
                    <td><strong>{perm}</strong></td>
                    {roles.map(r => {
                      const has = (r === 'Admin') || (r === 'Manager' && ['Read', 'Write', 'Export', 'Share'].includes(perm)) || (r === 'Editor' && ['Read', 'Write'].includes(perm)) || (r === 'Viewer' && perm === 'Read') || false;
                      return (
                        <td key={r} style={{ textAlign: 'center' }}>
                          {has ? <Check size={16} color="var(--accent-green)" style={{ margin: '0 auto' }} /> : '—'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Groups */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Groups</div>
          {groups.map(g => (
            <div key={g.id} style={{ padding: '14px', background: 'var(--bg-input)', borderRadius: 10, marginBottom: 10, border: '1px solid var(--border)' }}>
              <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
                <div>
                  <div style={{ fontWeight: 700 }}>{g.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{g.members} members · {g.role}</div>
                </div>
                <span className={`badge ${g.role === 'Admin' ? 'badge-danger' : g.role === 'Editor' ? 'badge-primary' : 'badge-muted'}`}>{g.role}</span>
              </div>
              <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                {g.perms.map(p => <span key={p} className="badge badge-info" style={{ fontSize: 11 }}>{p}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

