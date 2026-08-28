import React from 'react';

function Header({ activeTab, setActiveTab, onOpenTeacherDrawer, onOpenPositionDrawer }) {
  return (
    <header className="app-header">
      <div className="header-container">
        <div className="logo-section">
          <div className="logo-icon">🎓</div>
          <div>
            <h1 className="app-title">Hệ thống Quản lý Giáo viên</h1>
            <p className="app-subtitle">Module 4 - Kiểm tra định kỳ Web Fullstack</p>
          </div>
        </div>

        <nav className="nav-tabs">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'teachers' ? 'active' : ''}`}
            onClick={() => setActiveTab('teachers')}
          >
            👨‍🏫 Danh sách Giáo viên
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'positions' ? 'active' : ''}`}
            onClick={() => setActiveTab('positions')}
          >
            📋 Vị trí công tác
          </button>
        </nav>

        <div className="header-actions">
          {activeTab === 'teachers' ? (
            <button type="button" className="btn btn-primary" onClick={onOpenTeacherDrawer}>
              + Tạo mới Giáo viên
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={onOpenPositionDrawer}>
              + Tạo Vị trí công tác
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
