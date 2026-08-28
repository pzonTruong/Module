import React, { useState } from 'react';
import { X } from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:5000';

export default function PositionDrawer({ isOpen, onClose, onSuccess, showToast }) {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    des: '',
    isActive: true
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.code.trim() || !formData.name.trim()) {
      showToast('Vui lòng nhập đầy đủ Mã vị trí và Tên vị trí', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/teacher-positions`, formData);
      if (res.data.success) {
        showToast('Tạo mới vị trí công tác thành công!', 'success');
        onSuccess();
        onClose();
        setFormData({ code: '', name: '', des: '', isActive: true });
      }
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || 'Lỗi xảy ra khi tạo vị trí công tác';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="drawer-overlay">
      <div className="drawer-content" style={{ maxWidth: '500px' }}>
        <div className="drawer-header">
          <h3 className="drawer-title">Tạo Mới Vị Trí Công Tác</h3>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div className="drawer-body">
            <div className="form-group">
              <label>Mã Vị Trí Công Tác (*) (Code duy nhất)</label>
              <input
                type="text"
                name="code"
                className="form-control"
                placeholder="Ví dụ: POS_GIANG_VIEN"
                value={formData.code}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Tên Vị Trí Công Tác (*)</label>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Ví dụ: Trưởng Bộ Môn"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Mô tả chi tiết</label>
              <textarea
                name="des"
                className="form-control"
                rows="4"
                placeholder="Mô tả công việc hoặc yêu cầu cho vị trí này..."
                value={formData.des}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
              <input
                type="checkbox"
                id="posIsActive"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <label htmlFor="posIsActive" style={{ margin: 0, cursor: 'pointer', color: 'var(--text-main)' }}>
                Trạng thái đang hoạt động
              </label>
            </div>
          </div>

          <div className="drawer-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Hủy bỏ
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Đang lưu...' : 'Tạo Vị Trí'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
