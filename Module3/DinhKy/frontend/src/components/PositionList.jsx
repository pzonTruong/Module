import React, { useState } from 'react';
import { Search, Plus } from 'lucide-react';

export default function PositionList({ positions, onOpenDrawer, loading }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPositions = positions.filter(
    (p) =>
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.des?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="content-card">
      <div className="action-bar">
        <div className="search-box">
          <Search size={18} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Tìm theo Mã hoặc Tên vị trí..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <button className="btn-primary" onClick={onOpenDrawer}>
          <Plus size={18} /> Tạo mới Vị trí công tác
        </button>
      </div>

      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>STT</th>
              <th>Mã vị trí</th>
              <th>Tên vị trí công tác</th>
              <th>Mô tả</th>
              <th>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  Đang tải danh sách vị trí công tác...
                </td>
              </tr>
            ) : filteredPositions.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  Chưa có vị trí công tác nào.
                </td>
              </tr>
            ) : (
              filteredPositions.map((pos, idx) => (
                <tr key={pos._id}>
                  <td style={{ color: 'var(--text-muted)' }}>{idx + 1}</td>
                  <td>
                    <span className="code-badge">{pos.code}</span>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--text-main)' }}>{pos.name}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{pos.des || 'Không có mô tả'}</td>
                  <td>
                    {pos.isActive ? (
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
    </div>
  );
}
