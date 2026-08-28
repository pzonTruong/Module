import React, { useState } from 'react';
import Pagination from './Pagination';

function TeacherList({ teachers, total, page, limit, totalPages, loading, onPageChange, onLimitChange, onRefresh }) {
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? 'N/A' : date.toLocaleDateString('vi-VN');
  };

  return (
    <div className="card-panel">
      <div className="panel-header">
        <div>
          <h2>Danh sách Giáo viên</h2>
          <p className="subtitle">Quản lý và thống kê toàn bộ hồ sơ giáo viên trong hệ thống</p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onRefresh}>
          🔄 Tải lại
        </button>
      </div>

      {loading ? (
        <div className="loading-spinner">Đang tải dữ liệu giáo viên...</div>
      ) : teachers.length === 0 ? (
        <div className="empty-state">
          <p>Chưa có dữ liệu giáo viên nào.</p>
        </div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Mã GV</th>
                  <th>Họ và tên</th>
                  <th>Email</th>
                  <th>Số điện thoại</th>
                  <th>Trạng thái</th>
                  <th>Vị trí công tác</th>
                  <th>Học vấn</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((teacher) => {
                  const user = teacher.userId || {};
                  const positions = teacher.teacherPositions || [];
                  const degrees = teacher.degrees || [];

                  return (
                    <tr key={teacher._id}>
                      <td>
                        <span className="code-badge">{teacher.code}</span>
                      </td>
                      <td>
                        <strong className="user-name">{user.name || 'N/A'}</strong>
                        {user.identity && <div className="text-muted text-xs">CCCD: {user.identity}</div>}
                      </td>
                      <td>{user.email || 'N/A'}</td>
                      <td>{user.phoneNumber || 'N/A'}</td>
                      <td>
                        <span className={`status-badge ${teacher.isActive ? 'active' : 'inactive'}`}>
                          {teacher.isActive ? 'Đang hoạt động' : 'Ngưng hoạt động'}
                        </span>
                      </td>
                      <td>
                        <div className="tags-list">
                          {positions.length > 0 ? (
                            positions.map((pos) => (
                              <span key={pos._id || pos.code} className="tag tag-position">
                                {pos.name}
                              </span>
                            ))
                          ) : (
                            <span className="text-muted">Chưa phân công</span>
                          )}
                        </div>
                      </td>
                      <td>
                        {degrees.length > 0 ? (
                          <div className="degree-preview">
                            <strong>{degrees[0].type}</strong> - {degrees[0].school} ({degrees[0].major})
                            {degrees.length > 1 && (
                              <span className="degree-more"> +{degrees.length - 1} bằng cấp</span>
                            )}
                          </div>
                        ) : (
                          <span className="text-muted">Chưa cập nhật</span>
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-action"
                          onClick={() => setSelectedTeacher(teacher)}
                          title="Xem chi tiết"
                        >
                          👁️ Chi tiết
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            total={total}
            limit={limit}
            onPageChange={onPageChange}
            onLimitChange={onLimitChange}
          />
        </>
      )}

      {/* Teacher Detail Modal */}
      {selectedTeacher && (
        <div className="modal-overlay" onClick={() => setSelectedTeacher(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Thông tin chi tiết Giáo viên</h3>
              <button type="button" className="close-btn" onClick={() => setSelectedTeacher(null)}>
                &times;
              </button>
            </div>

            <div className="modal-body">
              <div className="detail-grid">
                <div className="detail-item">
                  <label>Mã Giáo viên:</label>
                  <span>{selectedTeacher.code}</span>
                </div>
                <div className="detail-item">
                  <label>Họ và tên:</label>
                  <span>{selectedTeacher.userId?.name}</span>
                </div>
                <div className="detail-item">
                  <label>Email:</label>
                  <span>{selectedTeacher.userId?.email}</span>
                </div>
                <div className="detail-item">
                  <label>Số điện thoại:</label>
                  <span>{selectedTeacher.userId?.phoneNumber || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <label>Địa chỉ:</label>
                  <span>{selectedTeacher.userId?.address || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <label>Số CCCD/CMND:</label>
                  <span>{selectedTeacher.userId?.identity || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <label>Ngày sinh:</label>
                  <span>{formatDate(selectedTeacher.userId?.dob)}</span>
                </div>
                <div className="detail-item">
                  <label>Ngày bắt đầu công tác:</label>
                  <span>{formatDate(selectedTeacher.startDate)}</span>
                </div>
              </div>

              <div className="detail-section">
                <h4>Vị trí công tác ({selectedTeacher.teacherPositions?.length || 0})</h4>
                <div className="tags-list">
                  {selectedTeacher.teacherPositions?.map((pos) => (
                    <span key={pos._id || pos.code} className="tag tag-position">
                      {pos.name} ({pos.code})
                    </span>
                  ))}
                </div>
              </div>

              <div className="detail-section">
                <h4>Trình độ học vấn & Bằng cấp ({selectedTeacher.degrees?.length || 0})</h4>
                {selectedTeacher.degrees?.length > 0 ? (
                  <ul className="degrees-list">
                    {selectedTeacher.degrees.map((deg, idx) => (
                      <li key={idx}>
                        <strong>{deg.type}:</strong> {deg.school} - Chuyên ngành <em>{deg.major}</em> ({deg.year})
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted">Chưa có thông tin bằng cấp.</p>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={() => setSelectedTeacher(null)}>
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TeacherList;
