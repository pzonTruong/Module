import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:5000';

export default function TeacherDrawer({ isOpen, onClose, positions, onSuccess, showToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    address: '',
    identity: '',
    dob: '',
    isActive: true,
    startDate: '',
    endDate: '',
    selectedPositions: [],
    degrees: []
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

  const handlePositionToggle = (posId) => {
    setFormData((prev) => {
      const exists = prev.selectedPositions.includes(posId);
      if (exists) {
        return { ...prev, selectedPositions: prev.selectedPositions.filter((id) => id !== posId) };
      } else {
        return { ...prev, selectedPositions: [...prev.selectedPositions, posId] };
      }
    });
  };

  const handleAddDegree = () => {
    setFormData((prev) => ({
      ...prev,
      degrees: [
        ...prev.degrees,
        { type: 'Cử nhân', school: '', major: '', year: new Date().getFullYear(), isGraduated: true }
      ]
    }));
  };

  const handleDegreeChange = (index, field, value) => {
    setFormData((prev) => {
      const updatedDegrees = [...prev.degrees];
      updatedDegrees[index] = { ...updatedDegrees[index], [field]: value };
      return { ...prev, degrees: updatedDegrees };
    });
  };

  const handleRemoveDegree = (index) => {
    setFormData((prev) => ({
      ...prev,
      degrees: prev.degrees.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      showToast('Vui lòng điền đầy đủ Tên và Email', 'error');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        address: formData.address,
        identity: formData.identity,
        dob: formData.dob || undefined,
        isActive: formData.isActive,
        startDate: formData.startDate || undefined,
        endDate: formData.endDate || undefined,
        teacherPositions: formData.selectedPositions,
        degrees: formData.degrees
      };

      const res = await axios.post(`${API_BASE}/teachers`, payload);
      if (res.data.success) {
        showToast('Tạo giáo viên thành công! Mã tự sinh: ' + res.data.data.code, 'success');
        onSuccess();
        onClose();
        // Reset form
        setFormData({
          name: '',
          email: '',
          phoneNumber: '',
          address: '',
          identity: '',
          dob: '',
          isActive: true,
          startDate: '',
          endDate: '',
          selectedPositions: [],
          degrees: []
        });
      }
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || 'Có lỗi xảy ra khi tạo giáo viên';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="drawer-overlay">
      <div className="drawer-content">
        <div className="drawer-header">
          <h3 className="drawer-title">Tạo Thông Tin Giáo Viên Mới</h3>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div className="drawer-body">
            {/* THÔNG TIN CÁ NHÂN */}
            <h4 style={{ color: '#818cf8', marginBottom: '1rem', fontSize: '0.95rem' }}>THÔNG TIN CÁ NHÂN</h4>

            <div className="form-group">
              <label>Họ và Tên (*)</label>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Nhập họ và tên giáo viên"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email (*)</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="vi-du@domain.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Số điện thoại</label>
                <input
                  type="text"
                  name="phoneNumber"
                  className="form-control"
                  placeholder="0987654321"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Số CCCD / CMND</label>
                <input
                  type="text"
                  name="identity"
                  className="form-control"
                  placeholder="001095XXXXXX"
                  value={formData.identity}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Ngày sinh</label>
                <input
                  type="date"
                  name="dob"
                  className="form-control"
                  value={formData.dob}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Địa chỉ thường trú</label>
              <input
                type="text"
                name="address"
                className="form-control"
                placeholder="Nhập địa chỉ cư trú"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <hr style={{ borderColor: 'var(--border-color)', margin: '1.5rem 0' }} />

            {/* CÔNG TÁC & VỊ TRÍ */}
            <h4 style={{ color: '#818cf8', marginBottom: '1rem', fontSize: '0.95rem' }}>CÔNG TÁC & VỊ TRÍ</h4>

            <div className="form-row">
              <div className="form-group">
                <label>Ngày bắt đầu công tác</label>
                <input
                  type="date"
                  name="startDate"
                  className="form-control"
                  value={formData.startDate}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Ngày kết thúc công tác</label>
                <input
                  type="date"
                  name="endDate"
                  className="form-control"
                  value={formData.endDate}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Vị trí công tác</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.3rem' }}>
                {positions.map((pos) => {
                  const isChecked = formData.selectedPositions.includes(pos._id);
                  return (
                    <button
                      key={pos._id}
                      type="button"
                      onClick={() => handlePositionToggle(pos._id)}
                      className={`tag ${isChecked ? 'tag-position' : ''}`}
                      style={{
                        padding: '0.4rem 0.8rem',
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        border: isChecked ? '1px solid #818cf8' : '1px solid var(--border-color)',
                        background: isChecked ? 'rgba(79, 70, 229, 0.3)' : '#0f172a'
                      }}
                    >
                      {isChecked ? '✓ ' : '+ '} {pos.name} ({pos.code})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                id="isActive"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <label htmlFor="isActive" style={{ margin: 0, cursor: 'pointer', color: 'var(--text-main)' }}>
                Trạng thái đang hoạt động
              </label>
            </div>

            <hr style={{ borderColor: 'var(--border-color)', margin: '1.5rem 0' }} />

            {/* TRÌNH ĐỘ HỌC VẤN */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h4 style={{ color: '#818cf8', fontSize: '0.95rem' }}>TRÌNH ĐỘ HỌC VẤN / BẰNG CẤP</h4>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleAddDegree}
                style={{ padding: '0.3rem 0.7rem', fontSize: '0.8rem' }}
              >
                <Plus size={14} /> Thêm bằng cấp
              </button>
            </div>

            {formData.degrees.map((deg, idx) => (
              <div key={idx} className="degree-card">
                <button
                  type="button"
                  className="remove-degree-btn"
                  onClick={() => handleRemoveDegree(idx)}
                  title="Xóa bằng cấp này"
                >
                  <Trash2 size={16} />
                </button>
                <div className="form-row" style={{ marginBottom: '0.5rem' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Loại bằng</label>
                    <select
                      className="form-control"
                      value={deg.type}
                      onChange={(e) => handleDegreeChange(idx, 'type', e.target.value)}
                    >
                      <option value="Cử nhân">Cử nhân</option>
                      <option value="Thạc sĩ">Thạc sĩ</option>
                      <option value="Tiến sĩ">Tiến sĩ</option>
                      <option value="Chứng chỉ">Chứng chỉ</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Năm tốt nghiệp</label>
                    <input
                      type="number"
                      className="form-control"
                      value={deg.year}
                      onChange={(e) => handleDegreeChange(idx, 'year', Number(e.target.value))}
                    />
                  </div>
                </div>
                <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                  <label>Trường đào tạo</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Tên trường học"
                    value={deg.school}
                    onChange={(e) => handleDegreeChange(idx, 'school', e.target.value)}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>Chuyên ngành</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Tên chuyên ngành"
                    value={deg.major}
                    onChange={(e) => handleDegreeChange(idx, 'major', e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="drawer-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Hủy bỏ
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Đang luôn...' : 'Tạo mới Giáo viên'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
