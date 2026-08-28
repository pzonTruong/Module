import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const AlertContext = createContext();

export const AlertProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeAlertsCount, setActiveAlertsCount] = useState(0);

  const fetchAlerts = async () => {
    if (!isAuthenticated) return;
    try {
      setLoading(true);
      const res = await api.get('/alerts');
      if (res.data.success) {
        setAlerts(res.data.data);
        const active = res.data.data.filter((a) => a.status === 'ACTIVE').length;
        setActiveAlertsCount(active);
      }
    } catch (error) {
      console.error('Error fetching alerts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchAlerts();
      // Poll every 30 seconds for price alert evaluations
      const interval = setInterval(fetchAlerts, 30000);
      return () => clearInterval(interval);
    } else {
      setAlerts([]);
      setActiveAlertsCount(0);
    }
  }, [isAuthenticated]);

  return (
    <AlertContext.Provider
      value={{
        alerts,
        loading,
        activeAlertsCount,
        fetchAlerts,
        setAlerts,
      }}
    >
      {children}
    </AlertContext.Provider>
  );
};

export const useAlert = () => useContext(AlertContext);
