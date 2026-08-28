import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Search, Bell, Settings, ChevronDown, LogOut, User, Sliders } from 'lucide-react';
import { useState } from 'react';

const routeNames = {
  '/dashboard': 'Dashboard',
  '/my-dashboards': 'My Dashboards',
  '/create-dashboard': 'Create Dashboard',
  '/widgets': 'Widget Manager',
  '/customize': 'Customize',
  '/share': 'Share Dashboard',
  '/history': 'Change History',
  '/permissions': 'Permissions',
  '/data-integration': 'Data Integration',
  '/third-party': 'Third-Party Apps',
  '/export': 'Export Data',
  '/reports': 'Reports',
  '/auto-reports': 'Auto Reports',
  '/advanced-charts': 'Advanced Charts',
  '/alerts': 'Alerts',
  '/account': 'My Account',
  '/support': 'Support',
  '/admin/dashboard': 'Admin Dashboard',
  '/admin/users': 'User Management',
  '/admin/access': 'Access Control',
  '/admin/dashboards': 'Dashboard Management',
  '/admin/integrations': 'Data Integrations',
  '/admin/notifications': 'Notifications',
  '/admin/support': 'Support Management',
  '/admin/reports': 'Reports',
  '/admin/security': 'Security',
  '/admin/api': 'API Management',
  '/admin/payments': 'Payments',
  '/admin/packages': 'Service Packages',
  '/admin/sessions': 'Login Sessions',
  '/admin/logs': 'System Logs',
  '/admin/event-logs': 'Event Logs',
  '/admin/backup': 'Data Backup',
};

export default function Header({ collapsed }) {
  const { pathname } = useLocation();
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const pageName = routeNames[pathname] || 'Dashboard';
  const [showDropdown, setShowDropdown] = useState(false);

  const initials = user?.name?.split(' ').map(n => n[0]).slice(0, 2).join('') || 'U';
  const homePath = isAdmin ? '/admin/dashboard' : '/dashboard';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className={`header${collapsed ? ' collapsed' : ''}`}>
      <div className="header-left">
        <div className="breadcrumb">
          <Link to={homePath} style={{ color: 'var(--text-secondary)', textDecoration: 'none' }} className="hover:text-primary">
            zDashstack
          </Link>
          <span className="separator">/</span>
          <span className="current">{pageName}</span>
        </div>
      </div>

      <div className="header-right">
        <div
          className="header-btn"
          title="Search"
          onClick={() => navigate(isAdmin ? '/admin/users' : '/my-dashboards')}
        >
          <Search size={16} strokeWidth={1.8} />
        </div>
        <div
          className="header-btn"
          title="Notifications"
          onClick={() => navigate(isAdmin ? '/admin/notifications' : '/alerts')}
        >
          <Bell size={16} strokeWidth={1.8} />
          <span className="notif-dot"></span>
        </div>
        <div
          className="header-btn"
          title="Settings"
          onClick={() => navigate(isAdmin ? '/admin/security' : '/account')}
        >
          <Settings size={16} strokeWidth={1.8} />
        </div>

        {/* User dropdown */}
        <div style={{ position: 'relative' }}>
          <div
            className="header-user"
            onClick={() => setShowDropdown(v => !v)}
          >
            <div className="avatar avatar-sm">{initials}</div>
            <div className="header-user-name">{user?.name?.split(' ')[0]}</div>
            <ChevronDown size={13} color="var(--text-muted)" />
          </div>

          {showDropdown && (
            <>
              {/* Backdrop */}
              <div
                style={{ position: 'fixed', inset: 0, zIndex: 149 }}
                onClick={() => setShowDropdown(false)}
              />
              <div className="dropdown-menu" style={{ right: 0, top: 'calc(100% + 8px)', zIndex: 150 }}>
                <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{user?.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{user?.email}</div>
                  <span className={`badge ${user?.role === 'admin' ? 'badge-danger' : 'badge-primary'}`} style={{ marginTop: 6, display: 'inline-block' }}>{user?.role}</span>
                </div>
                <div className="dropdown-item" onClick={() => { navigate('/account'); setShowDropdown(false); }}>
                  <User size={14} /> My Profile
                </div>
                {!isAdmin && (
                  <div className="dropdown-item" onClick={() => { navigate('/customize'); setShowDropdown(false); }}>
                    <Sliders size={14} /> Customize
                  </div>
                )}
                <div className="dropdown-divider"></div>
                <div className="dropdown-item danger" onClick={handleLogout}>
                  <LogOut size={14} /> Logout
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

