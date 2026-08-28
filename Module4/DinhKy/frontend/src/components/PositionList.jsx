import React from 'react';

function PositionList({ positions, loading, onRefresh }) {
  return (
    <div className="card-panel">
      <div className="panel-header">
        <div>
          <h2>Danh sách Vị trí công tác</h2>
          <p className="subtitle">Quản lý định danh các vị trí và chức vụ chuyên môn trong cơ sở giáo dục</p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onRefresh}>
          🔄 Tải lại
        </button>
      </div>

      {loading ? (
        <div className="loading-spinner">Đang tải danh sách vị trí...</div>
      ) : positions.length === 0 ? (
        <div className="empty-state">
          <p>Chưa có dữ liệu vị trí công tác nào.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Mã vị trí</th>
                <th>Tên vị trí</th>
                <th>Mô tả</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((pos, index) => (
                <tr key={pos._id || pos.code}>
                  <td>{index + 1}</td>
                  <td>
                    <span className="code-badge pos-code">{pos.code}</span>
                  </td>
                  <td>
                    <strong className="pos-name">{pos.name}</strong>
                  </td>
                  <td>{pos.des || <span className="text-muted">Không có mô tả</span>}</td>
                  <td>
                    <span className={`status-badge ${pos.isActive ? 'active' : 'inactive'}`}>
                      {pos.isActive ? 'Hoạt động' : 'Ngưng hoạt động'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default PositionList;
