import { useState } from 'react';
import { BarChart2, MessageSquare, Cloud, Layers, CreditCard, FileText, Zap, Table2 } from 'lucide-react';
import toast from 'react-hot-toast';

const apps = [
  { id: 'ga', name: 'Google Analytics', icon: BarChart2, category: 'Analytics', status: 'connected', desc: 'Track website traffic and user behavior' },
  { id: 'slack', name: 'Slack', icon: MessageSquare, category: 'Communication', status: 'disconnected', desc: 'Send alerts and reports to Slack channels' },
  { id: 'salesforce', name: 'Salesforce', icon: Cloud, category: 'CRM', status: 'disconnected', desc: 'Import CRM data and sales metrics' },
  { id: 'hubspot', name: 'HubSpot', icon: Layers, category: 'Marketing', status: 'disconnected', desc: 'Marketing automation and contact data' },
  { id: 'stripe', name: 'Stripe', icon: CreditCard, category: 'Payments', status: 'connected', desc: 'Payment and revenue analytics' },
  { id: 'notion', name: 'Notion', icon: FileText, category: 'Productivity', status: 'disconnected', desc: 'Sync data with Notion databases' },
  { id: 'zapier', name: 'Zapier', icon: Zap, category: 'Automation', status: 'disconnected', desc: 'Connect 5000+ apps via automation' },
  { id: 'sheets', name: 'Google Sheets', icon: Table2, category: 'Spreadsheet', status: 'connected', desc: 'Import/export data from Google Sheets' },
];

export default function ThirdParty() {
  const [integrations, setIntegrations] = useState(apps);
  const [filter, setFilter] = useState('All');

  const toggleApp = (id) => {
    setIntegrations(prev => prev.map(a => {
      if (a.id !== id) return a;
      const next = a.status === 'connected' ? 'disconnected' : 'connected';
      toast.success(`${a.name} ${next === 'connected' ? 'connected' : 'disconnected'}`);
      return { ...a, status: next };
    }));
  };

  const categories = ['All', ...new Set(apps.map(a => a.category))];
  const filtered = filter === 'All' ? integrations : integrations.filter(a => a.category === filter);

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Third-Party Integrations</h1><p className="page-subtitle">Connect your favorite apps and services</p></div>
        <div className="flex items-center gap-2">
          <span className="badge badge-success">{integrations.filter(a => a.status === 'connected').length} Connected</span>
        </div>
      </div>

      <div className="flex gap-2" style={{ marginBottom: 20 }}>
        {categories.map(c => (
          <button key={c} className={`btn ${filter === c ? 'btn-primary' : 'btn-secondary'} btn-sm`} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>

      <div className="grid grid-auto">
        {filtered.map(app => {
          const Icon = app.icon;
          return (
            <div key={app.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="flex items-center gap-12" style={{ gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--bg-input)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)', flexShrink: 0 }}>
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{app.name}</div>
                  <span className="badge badge-muted" style={{ fontSize: 11 }}>{app.category}</span>
                </div>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', flex: 1 }}>{app.desc}</p>
              <div className="flex items-center justify-between">
                <span className={`badge ${app.status === 'connected' ? 'badge-success' : 'badge-muted'}`}>{app.status}</span>
                <button className={`btn ${app.status === 'connected' ? 'btn-danger' : 'btn-primary'} btn-sm`} onClick={() => toggleApp(app.id)}>
                  {app.status === 'connected' ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

