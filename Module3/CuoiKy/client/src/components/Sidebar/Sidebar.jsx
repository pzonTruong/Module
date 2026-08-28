import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, Users, ShieldCheck, BarChart2, Plug, Bell, Headphones,
  TrendingUp, FileText, Bookmark, Lock, KeyRound, CreditCard, Package,
  Monitor, HardDrive, PlusSquare, Puzzle, Paintbrush, Share2, Clock,
  Settings, Database, Globe, Download, Bot, LineChart, AlertTriangle,
  UserCircle, ChevronLeft, ChevronRight, LogOut, Zap
} from 'lucide-react';

const adminNav = [
  {
    section: 'Overview', items: [
      { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    ]
  },
  {
    section: 'Management', items: [
      { path: '/admin/users', icon: Users, label: 'Users' },
      { path: '/admin/access', icon: ShieldCheck, label: 'Access Control' },
      { path: '/admin/dashboards', icon: BarChart2, label: 'Dashboards' },
      { path: '/admin/integrations', icon: Plug, label: 'Integrations' },
      { path: '/admin/notifications', icon: Bell, label: 'Notifications' },
      { path: '/admin/support', icon: Headphones, label: 'Support' },
    ]
  },
  {
    section: 'Analytics', items: [
      { path: '/admin/reports', icon: TrendingUp, label: 'Reports' },
      { path: '/admin/logs', icon: FileText, label: 'System Logs' },
      { path: '/admin/event-logs', icon: Bookmark, label: 'Event Logs' },
    ]
  },
  {
    section: 'System', items: [
      { path: '/admin/security', icon: Lock, label: 'Security' },
      { path: '/admin/api', icon: KeyRound, label: 'API Keys' },
      { path: '/admin/payments', icon: CreditCard, label: 'Payments' },
      { path: '/admin/packages', icon: Package, label: 'Packages' },
      { path: '/admin/sessions', icon: Monitor, label: 'Sessions' },
      { path: '/admin/backup', icon: HardDrive, label: 'Backup' },
    ]
  },
];

const userNav = [
  {
    section: 'Overview', items: [
      { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    ]
  },
  {
    section: 'Dashboards', items: [
      { path: '/my-dashboards', icon: BarChart2, label: 'My Dashboards' },
      { path: '/create-dashboard', icon: PlusSquare, label: 'Create Dashboard' },
      { path: '/widgets', icon: Puzzle, label: 'Widget Manager' },
      { path: '/customize', icon: Paintbrush, label: 'Customize' },
      { path: '/share', icon: Share2, label: 'Share' },
      { path: '/history', icon: Clock, label: 'Change History' },
      { path: '/permissions', icon: Lock, label: 'Permissions' },
    ]
  },
  {
    section: 'Data', items: [
      { path: '/data-integration', icon: Database, label: 'Data Integration' },
      { path: '/third-party', icon: Globe, label: 'Third-Party Apps' },
      { path: '/export', icon: Download, label: 'Export Data' },
    ]
  },
  {
    section: 'Analytics', items: [
      { path: '/reports', icon: TrendingUp, label: 'Reports' },
      { path: '/auto-reports', icon: Bot, label: 'Auto Reports' },
      { path: '/advanced-charts', icon: LineChart, label: 'Advanced Charts' },
      { path: '/alerts', icon: AlertTriangle, label: 'Alerts' },
    ]
  },
  {
    section: 'Account', items: [
      { path: '/account', icon: UserCircle, label: 'My Account' },
      { path: '/support', icon: Headphones, label: 'Support' },
    ]
  },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const nav = isAdmin ? adminNav : userNav;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name?.split(' ').map(n => n[0]).slice(0, 2).join('') || 'U';

  return (
    <>
      <aside className={`sidebar${collapsed ? ' collapsed' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="logo-icon">
            <Zap size={18} color="white" />
          </div>
          <span className="logo-text">zDashstack</span>
          {!collapsed && <span className="logo-badge">v2.0</span>}
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {nav.map((section) => (
            <div key={section.section}>
              <div className="nav-section-label">{section.section}</div>
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
                    data-tooltip={collapsed ? item.label : undefined}
                  >
                    <span className="nav-icon">
                      <Icon size={16} strokeWidth={1.8} />
                    </span>
                    <span className="nav-label">{item.label}</span>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <div className="sidebar-user" onClick={handleLogout} title="Click to logout">
            <div className="avatar avatar-sm">{initials}</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user?.name}</div>
              <div className="sidebar-user-role" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <LogOut size={11} /> Logout
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Toggle Button */}
      <button
        className={`sidebar-toggle${collapsed ? ' collapsed' : ''}`}
        onClick={() => setCollapsed(!collapsed)}
        aria-label="Toggle sidebar"
      >
        {collapsed
          ? <ChevronRight size={14} />
          : <ChevronLeft size={14} />
        }
      </button>
    </>
  );
}
