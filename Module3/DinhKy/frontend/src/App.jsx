import React, { useState, useEffect } from 'react';
import { GraduationCap, Users, Briefcase } from 'lucide-react';
import axios from 'axios';
import TeacherList from './components/TeacherList';
import TeacherDrawer from './components/TeacherDrawer';
import PositionList from './components/PositionList';
import PositionDrawer from './components/PositionDrawer';

const API_BASE = 'http://localhost:5000';

export default function App() {
  const [activeTab, setActiveTab] = useState('teachers'); // 'teachers' | 'positions'
  const [positions, setPositions] = useState([]);
  const [positionsLoading, setPositionsLoading] = useState(false);

  // Drawers state
  const [isTeacherDrawerOpen, setIsTeacherDrawerOpen] = useState(false);
  const [isPositionDrawerOpen, setIsPositionDrawerOpen] = useState(false);

  // Trigger refresh
  const [refreshTeachersTrigger, setRefreshTeachersTrigger] = useState(0);

  // Toast State
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const fetchPositions = async () => {
    setPositionsLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/teacher-positions`);
      if (res.data.success) {
        setPositions(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching positions:', err);
    } finally {
      setPositionsLoading(false);
    }
  };

  useEffect(() => {
    fetchPositions();
  }, []);

  return (
    <div className="app-container">
      {/* HEADER */}
      <header className="app-header">
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={24} />
          </div>
          <div>
            <h1 className="brand-title">Hệ Thống Quản Lý Giáo Viên</h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>MERN Stack • Kiểm Tra Định Kỳ Module 3</p>
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <nav className="nav-tabs">
          <button
            className={`tab-btn ${activeTab === 'teachers' ? 'active' : ''}`}
            onClick={() => setActiveTab('teachers')}
          >
            <Users size={18} /> Danh sách Giáo viên
          </button>
          <button
            className={`tab-btn ${activeTab === 'positions' ? 'active' : ''}`}
            onClick={() => setActiveTab('positions')}
          >
            <Briefcase size={18} /> Vị trí công tác
          </button>
        </nav>
      </header>

      {/* MAIN VIEW CONTENT */}
      <main>
        {activeTab === 'teachers' ? (
          <TeacherList
            onOpenDrawer={() => setIsTeacherDrawerOpen(true)}
            positions={positions}
            refreshTrigger={refreshTeachersTrigger}
            showToast={showToast}
          />
        ) : (
          <PositionList
            positions={positions}
            onOpenDrawer={() => setIsPositionDrawerOpen(true)}
            loading={positionsLoading}
          />
        )}
      </main>

      {/* DRAWERS */}
      <TeacherDrawer
        isOpen={isTeacherDrawerOpen}
        onClose={() => setIsTeacherDrawerOpen(false)}
        positions={positions}
        onSuccess={() => setRefreshTeachersTrigger((prev) => prev + 1)}
        showToast={showToast}
      />

      <PositionDrawer
        isOpen={isPositionDrawerOpen}
        onClose={() => setIsPositionDrawerOpen(false)}
        onSuccess={fetchPositions}
        showToast={showToast}
      />

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className={`toast-msg ${toast.type === 'error' ? 'toast-error' : 'toast-success'}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
