import { useState } from 'react';
import { Copy, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';

const mockUsers = [
  { id: 1, name: 'Trần Thị Bình', email: 'binh@zdashstack.com', role: 'viewer', avatar: 'TB' },
  { id: 2, name: 'Lê Văn Cường', email: 'cuong@zdashstack.com', role: 'editor', avatar: 'LC' },
];

export default function ShareDashboard() {
  const [sharedUsers, setSharedUsers] = useState(mockUsers);
  const [email, setEmail] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleShare = () => {
    if (!email) { toast.error('Enter an email'); return; }
    setSharedUsers(prev => [...prev, { id: Date.now(), name: email.split('@')[0], email, role: 'viewer', avatar: email[0].toUpperCase() }]);
    setEmail('');
    toast.success(`Shared with ${email}`);
  };

  const copyLink = () => {
    navigator.clipboard.writeText('http://localhost:5173/dashboard/shared/abc123');
    setLinkCopied(true);
    toast.success('Link copied!');
    setTimeout(() => setLinkCopied(false), 2000);
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Share Dashboard</h1><p className="page-subtitle">Share your dashboards with team members</p></div>
      </div>

      <div className="grid grid-2" style={{ gap: 20 }}>
        <div>
          {/* Share Link */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-title" style={{ marginBottom: 12 }}>Public Link</div>
            <div className="flex items-center gap-2" style={{ padding: '12px', background: 'var(--bg-input)', borderRadius: 8, marginBottom: 12 }}>
              <div className="flex items-center gap-2">
                <label className="toggle">
                  <input type="checkbox" checked={isPublic} onChange={e => setIsPublic(e.target.checked)} />
                  <span className="toggle-slider"></span>
                </label>
                <span style={{ fontSize: 14 }}>Enable public link</span>
              </div>
            </div>
            {isPublic && (
              <div className="flex gap-2">
                <input className="form-input" readOnly value="http://localhost:5173/dashboard/shared/abc123" style={{ flex: 1 }} />
                <button className="btn btn-primary" onClick={copyLink} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  {linkCopied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy</>}
                </button>
              </div>
            )}
          </div>

          {/* Invite by email */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 12 }}>Invite Users</div>
            <div className="flex gap-2">
              <input className="form-input" placeholder="Enter email address..." value={email} onChange={e => setEmail(e.target.value)} style={{ flex: 1 }}
                onKeyDown={e => e.key === 'Enter' && handleShare()} />
              <button className="btn btn-primary" onClick={handleShare}>Invite</button>
            </div>
          </div>
        </div>

        {/* Shared users */}
        <div className="card">
          <div className="card-header"><div className="card-title">Shared With</div><span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{sharedUsers.length} users</span></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {sharedUsers.map(u => (
              <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <div className="avatar">{u.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{u.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{u.email}</div>
                </div>
                <select className="form-select" value={u.role} style={{ width: 110 }}
                  onChange={e => setSharedUsers(prev => prev.map(x => x.id === u.id ? { ...x, role: e.target.value } : x))}>
                  <option value="viewer">Viewer</option>
                  <option value="editor">Editor</option>
                </select>
                <button className="btn btn-ghost btn-sm" onClick={() => setSharedUsers(prev => prev.filter(x => x.id !== u.id))}><X size={14} /></button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

