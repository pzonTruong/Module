import React, { useState } from 'react';

function PositionDrawer({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    des: '',
    isActive: true,
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.code.trim()) {
      setErrorMsg('Vui lòng nhập Tên vị trí và Mã vị trí');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/teacher-positions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Lỗi khi tạo vị trí công tác');
      }

      // Reset form
      setFormData({
        name: '',
        code: '',
        des: '',
        isActive: true,
      });

      onSuccess();
      onClose();
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer-container drawer-sm" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3>Tạo mới Vị trí công tác</h3>
          <button type="button" className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="drawer-body">
          {errorMsg && <div className="alert alert-error">{errorMsg}</div>}

          <div className="form-group">
            <label className="required">Mã vị trí (Code)</label>
            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={handleChange}
              placeholder="VD: POS05, GV_CHINH..."
              required
            />
          </div>

          <div className="form-group">
            <label className="required">Tên vị trí công tác</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="VD: Giảng viên cao cấp"
              required
            />
          </div>

          <div className="form-group">
            <label>Mô tả chi tiết</label>
            <textarea
              name="des"
              rows={4}
              value={formData.des}
              onChange={handleChange}
              placeholder="Mô tả nhiệm vụ, vai trò vị trí này..."
            />
          </div>

          <div className="form-group">
            <label className="checkbox-item">
              <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} />
              <span>Kích hoạt (Hoạt động)</span>
            </label>
          </div>

          <div className="drawer-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
              Hủy bỏ
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Đang lưu...' : 'Tạo mới'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PositionDrawer;
