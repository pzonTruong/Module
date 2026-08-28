import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const AdminRoute = ({ children }) => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== 'Admin') {
    toast.error('Bạn cần đăng nhập với quyền Admin để truy cập trang này');
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default AdminRoute;
