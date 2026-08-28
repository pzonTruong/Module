import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';

// Auth pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// User Dashboard
import Dashboard from './pages/dashboard/Dashboard';

// User pages
import MyDashboards from './pages/user/MyDashboards';
import CreateDashboard from './pages/user/CreateDashboard';
import DataIntegration from './pages/user/DataIntegration';
import Reports from './pages/user/Reports';
import Alerts from './pages/user/Alerts';
import ShareDashboard from './pages/user/ShareDashboard';
import SupportRequest from './pages/user/SupportRequest';
import Account from './pages/user/Account';
import Widgets from './pages/user/Widgets';
import Customize from './pages/user/Customize';
import ChangeHistory from './pages/user/ChangeHistory';
import ExportData from './pages/user/ExportData';
import AutoReports from './pages/user/AutoReports';
import ThirdParty from './pages/user/ThirdParty';
import AdvancedCharts from './pages/user/AdvancedCharts';
import Permissions from './pages/user/Permissions';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminAccess from './pages/admin/AdminAccess';
import AdminNotifications from './pages/admin/AdminNotifications';
import AdminSupport from './pages/admin/AdminSupport';
import AdminLogs from './pages/admin/AdminLogs';
import {
  AdminIntegrations, AdminDashboards, AdminReports, AdminSecurity,
  AdminAPI, AdminPayments, AdminPackages, AdminSessions, AdminEventLogs, AdminBackup
} from './pages/admin/AdminPages';

import './styles/global.css';
import './styles/components.css';

// Protected route
const ProtectedRoute = ({ children, adminOnly }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-container" style={{ minHeight: '100vh' }}><div className="spinner"></div></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
};

// App layout (sidebar + header + content)
const AppLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="app-layout">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className={`main-content${collapsed ? ' collapsed' : ''}`}>
        <Header collapsed={collapsed} />
        <div className="page-wrapper">
          {children}
        </div>
      </div>
    </div>
  );
};

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={user ? <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />

      {/* User routes */}
      <Route path="/dashboard" element={<ProtectedRoute><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/my-dashboards" element={<ProtectedRoute><AppLayout><MyDashboards /></AppLayout></ProtectedRoute>} />
      <Route path="/create-dashboard" element={<ProtectedRoute><AppLayout><CreateDashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/data-integration" element={<ProtectedRoute><AppLayout><DataIntegration /></AppLayout></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute><AppLayout><Reports /></AppLayout></ProtectedRoute>} />
      <Route path="/alerts" element={<ProtectedRoute><AppLayout><Alerts /></AppLayout></ProtectedRoute>} />
      <Route path="/share" element={<ProtectedRoute><AppLayout><ShareDashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/support" element={<ProtectedRoute><AppLayout><SupportRequest /></AppLayout></ProtectedRoute>} />
      <Route path="/account" element={<ProtectedRoute><AppLayout><Account /></AppLayout></ProtectedRoute>} />
      <Route path="/widgets" element={<ProtectedRoute><AppLayout><Widgets /></AppLayout></ProtectedRoute>} />
      <Route path="/customize" element={<ProtectedRoute><AppLayout><Customize /></AppLayout></ProtectedRoute>} />
      <Route path="/history" element={<ProtectedRoute><AppLayout><ChangeHistory /></AppLayout></ProtectedRoute>} />
      <Route path="/export" element={<ProtectedRoute><AppLayout><ExportData /></AppLayout></ProtectedRoute>} />
      <Route path="/auto-reports" element={<ProtectedRoute><AppLayout><AutoReports /></AppLayout></ProtectedRoute>} />
      <Route path="/third-party" element={<ProtectedRoute><AppLayout><ThirdParty /></AppLayout></ProtectedRoute>} />
      <Route path="/advanced-charts" element={<ProtectedRoute><AppLayout><AdvancedCharts /></AppLayout></ProtectedRoute>} />
      <Route path="/permissions" element={<ProtectedRoute><AppLayout><Permissions /></AppLayout></ProtectedRoute>} />

      {/* Admin routes */}
      <Route path="/admin/dashboard" element={<ProtectedRoute adminOnly><AppLayout><AdminDashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute adminOnly><AppLayout><AdminUsers /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/access" element={<ProtectedRoute adminOnly><AppLayout><AdminAccess /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/dashboards" element={<ProtectedRoute adminOnly><AppLayout><AdminDashboards /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/integrations" element={<ProtectedRoute adminOnly><AppLayout><AdminIntegrations /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/notifications" element={<ProtectedRoute adminOnly><AppLayout><AdminNotifications /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/support" element={<ProtectedRoute adminOnly><AppLayout><AdminSupport /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/reports" element={<ProtectedRoute adminOnly><AppLayout><AdminReports /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/security" element={<ProtectedRoute adminOnly><AppLayout><AdminSecurity /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/api" element={<ProtectedRoute adminOnly><AppLayout><AdminAPI /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/payments" element={<ProtectedRoute adminOnly><AppLayout><AdminPayments /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/packages" element={<ProtectedRoute adminOnly><AppLayout><AdminPackages /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/sessions" element={<ProtectedRoute adminOnly><AppLayout><AdminSessions /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/logs" element={<ProtectedRoute adminOnly><AppLayout><AdminLogs /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/event-logs" element={<ProtectedRoute adminOnly><AppLayout><AdminEventLogs /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/backup" element={<ProtectedRoute adminOnly><AppLayout><AdminBackup /></AppLayout></ProtectedRoute>} />

      {/* Redirects */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: '#1E2235', color: '#F1F5F9', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', fontSize: '14px' },
            success: { iconTheme: { primary: '#10B981', secondary: '#1E2235' } },
            error: { iconTheme: { primary: '#EF4444', secondary: '#1E2235' } },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}
