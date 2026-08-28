import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('cp_token') || null);
  const [loading, setLoading] = useState(true);

  // Load user profile on initial mount if token exists
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const res = await api.get('/auth/me');
          if (res.data.success) {
            setUser(res.data.data.user);
            localStorage.setItem('cp_user', JSON.stringify(res.data.data.user));
          }
        } catch (error) {
          console.error('Failed to load user info:', error);
          logout();
        }
      }
      setLoading(false);
    };

    loadUser();
  }, [token]);

  // Login action
  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data.success) {
        const { token: newToken, user: userData } = res.data.data;
        localStorage.setItem('cp_token', newToken);
        localStorage.setItem('cp_user', JSON.stringify(userData));
        setToken(newToken);
        setUser(userData);
        toast.success(`Chào mừng ${userData.fullname} trở lại!`);
        return { success: true };
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Đăng nhập thất bại';
      toast.error(msg);
      return { success: false, message: msg };
    }
  };

  // Register action
  const register = async (fullname, email, password, role = 'Viewer') => {
    try {
      const res = await api.post('/auth/register', {
        fullname,
        email,
        password,
        role,
      });
      if (res.data.success) {
        const { token: newToken, user: userData } = res.data.data;
        localStorage.setItem('cp_token', newToken);
        localStorage.setItem('cp_user', JSON.stringify(userData));
        setToken(newToken);
        setUser(userData);
        toast.success('Đăng ký tài khoản thành công!');
        return { success: true };
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Đăng ký thất bại';
      toast.error(msg);
      return { success: false, message: msg };
    }
  };

  // Logout action
  const logout = () => {
    localStorage.removeItem('cp_token');
    localStorage.removeItem('cp_user');
    setToken(null);
    setUser(null);
    toast.success('Đã đăng xuất tài khoản');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user,
        isViewer: user?.role === 'Viewer',
        isAdmin: user?.role === 'Admin',
        isTrader: user?.role === 'Trader',
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
