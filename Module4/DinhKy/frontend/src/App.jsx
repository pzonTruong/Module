import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import TeacherList from './components/TeacherList';
import TeacherDrawer from './components/TeacherDrawer';
import PositionList from './components/PositionList';
import PositionDrawer from './components/PositionDrawer';
import './index.css';

const API_BASE = 'http://localhost:5000';

function App() {
  const [activeTab, setActiveTab] = useState('teachers');

  // Teachers State
  const [teachers, setTeachers] = useState([]);
  const [totalTeachers, setTotalTeachers] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [teachersLoading, setTeachersLoading] = useState(false);

  // Positions State
  const [positions, setPositions] = useState([]);
  const [positionsLoading, setPositionsLoading] = useState(false);

  // Drawer States
  const [isTeacherDrawerOpen, setIsTeacherDrawerOpen] = useState(false);
  const [isPositionDrawerOpen, setIsPositionDrawerOpen] = useState(false);

  // Fetch Teachers
  const fetchTeachers = useCallback(async () => {
    try {
      setTeachersLoading(true);
      const res = await fetch(`${API_BASE}/teachers?page=${page}&limit=${limit}`);
      const data = await res.json();
      if (data.success) {
        setTeachers(data.data || []);
        setTotalTeachers(data.total || 0);
        setTotalPages(data.totalPages || 1);
      }
    } catch (error) {
      console.error('Error loading teachers:', error);
    } finally {
      setTeachersLoading(false);
    }
  }, [page, limit]);

  // Fetch Positions
  const fetchPositions = useCallback(async () => {
    try {
      setPositionsLoading(true);
      const res = await fetch(`${API_BASE}/teacher-positions`);
      const data = await res.json();
      if (data.success) {
        setPositions(data.data || []);
      }
    } catch (error) {
      console.error('Error loading positions:', error);
    } finally {
      setPositionsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTeachers();
  }, [fetchTeachers]);

  useEffect(() => {
    fetchPositions();
  }, [fetchPositions]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1);
  };

  return (
    <div className="app-layout">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenTeacherDrawer={() => setIsTeacherDrawerOpen(true)}
        onOpenPositionDrawer={() => setIsPositionDrawerOpen(true)}
      />

      <main className="main-content">
        {activeTab === 'teachers' ? (
          <TeacherList
            teachers={teachers}
            total={totalTeachers}
            page={page}
            limit={limit}
            totalPages={totalPages}
            loading={teachersLoading}
            onPageChange={handlePageChange}
            onLimitChange={handleLimitChange}
            onRefresh={fetchTeachers}
          />
        ) : (
          <PositionList positions={positions} loading={positionsLoading} onRefresh={fetchPositions} />
        )}
      </main>

      <TeacherDrawer
        isOpen={isTeacherDrawerOpen}
        onClose={() => setIsTeacherDrawerOpen(false)}
        positions={positions}
        onSuccess={() => {
          fetchTeachers();
        }}
      />

      <PositionDrawer
        isOpen={isPositionDrawerOpen}
        onClose={() => setIsPositionDrawerOpen(false)}
        onSuccess={() => {
          fetchPositions();
        }}
      />
    </div>
  );
}

export default App;
