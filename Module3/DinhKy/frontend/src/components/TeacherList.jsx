import React, { useState, useEffect } from 'react';
import { Search, Plus, ChevronLeft, ChevronRight, UserCheck, Users, Briefcase } from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:5000';

export default function TeacherList({ onOpenDrawer, positions, refreshTrigger, showToast }) {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 5, totalPages: 1 });

  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/teachers`, {
        params: { page, limit }
      });
      if (res.data.success) {
        setTeachers(res.data.data);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      console.error(err);
      showToast('Không thể kết nối đến backend API', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, [page, limit, refreshTrigger]);

  // Client-side search filter for display
  const filteredTeachers = teachers.filter((t) => {
    const name = t.userId?.name || '';
    const email = t.userId?.email || '';
    const code = t.code || '';
    const q = searchQuery.toLowerCase();
    return name.toLowerCase().includes(q) || email.toLowerCase().includes(q) || code.includes(q);
  });

  const activeCount = teachers.filter((t) => t.isActive).length;

  return (
    <div>
      {/* STATS OVERVIEW */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-info">
            <div className="stat-label">Tổng số Giáo viên</div>
            <div className="stat-value">{pagination.total}</div>
          </div>
          <div className="stat-icon indigo">
            <Users size={24} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <div className="stat-label">Đang Hoạt Động</div>
            <div className="stat-value">{activeCount}</div>
          </div>
          <div className="stat-icon green">
            <UserCheck size={24} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <div className="stat-label">Vị trí Công tác</div>
            <div className="stat-value">{positions.length}</div>
          </div>
          <div className="stat-icon cyan">
            <Briefcase size={24} />
          </div>
        </div>
      </div>

      {/* CONTENT CARD */}
      <div className="content-card">
        <div className="action-bar">
          <div className="search-box">
            <Search size={18} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Tìm kiếm theo Tên, Email, Mã GV..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <button className="btn-primary" onClick={onOpenDrawer}>
            <Plus size={18} /> Tạo mới Giáo viên
          </button>
        </div>

        {/* DATA TABLE */}
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Mã GV</th>
                <th>Thông tin Giáo viên</th>
                <th>Vị trí công tác</th>
                <th>Trình độ / Bằng cấp</th>
                <th>Địa chỉ</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                    Đang tải dữ liệu giáo viên...
                  </td>
                </tr>
              ) : filteredTeachers.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                    Chưa có thông tin giáo viên nào.
                  </td>
                </tr>
              ) : (
                filteredTeachers.map((t) => (
                  <tr key={t._id}>
                    <td>
                      <span className="code-badge">{t.code}</span>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{t.userId?.name || 'N/A'}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.userId?.email}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.userId?.phoneNumber}</div>
                    </td>
                    <td>
                      <div className="tag-list">
                        {t.teacherPositions && t.teacherPositions.length > 0 ? (
                          t.teacherPositions.map((pos) => (
                            <span key={pos._id || pos} className="tag tag-position">
                              {pos.name || 'Vị trí'}
                            </span>
                          ))
                        ) : (
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Chưa phân công</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="tag-list">
                        {t.degrees && t.degrees.length > 0 ? (
                          t.degrees.map((deg, idx) => (
                            <span key={idx} className="tag">
                              {deg.type} - {deg.school} ({deg.major})
                            </span>
                          ))
                        ) : (
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Chưa cập nhật</span>
                        )}
                      </div>
                    </td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      {t.userId?.address || 'N/A'}
                    </td>
                    <td>
                      {t.isActive ? (
                        <span className="badge badge-active">● Hoạt động</span>
                      ) : (
                        <span className="badge badge-inactive">● Tạm dừng</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION CONTROLS */}
        <div className="pagination-container">
          <div className="pagination-info">
            Trang {pagination.page} / {pagination.totalPages} (Tổng cộng {pagination.total} giáo viên)
          </div>

          <div className="pagination-controls">
            <select
              className="limit-select"
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
            >
              <option value={5}>5 / trang</option>
              <option value={10}>10 / trang</option>
              <option value={20}>20 / trang</option>
            </select>

            <button
              className="page-btn"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pNum) => (
              <button
                key={pNum}
                className={`page-btn ${pNum === page ? 'active' : ''}`}
                onClick={() => setPage(pNum)}
              >
                {pNum}
              </button>
            ))}

            <button
              className="page-btn"
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
