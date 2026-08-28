import React, { useState } from 'react';

function TeacherDrawer({ isOpen, onClose, positions, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    address: '',
    identity: '',
    dob: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    isActive: true,
    teacherPositions: [],
    degrees: [
      {
        type: 'Cử nhân',
        school: '',
        major: '',
        year: new Date().getFullYear(),
        isGraduated: true,
      },
    ],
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

  const handlePositionToggle = (posId) => {
    setFormData((prev) => {
      const current = prev.teacherPositions;
      if (current.includes(posId)) {
        return { ...prev, teacherPositions: current.filter((id) => id !== posId) };
      } else {
        return { ...prev, teacherPositions: [...current, posId] };
      }
    });
  };

  const handleDegreeChange = (index, field, value) => {
    setFormData((prev) => {
      const newDegrees = [...prev.degrees];
      newDegrees[index] = { ...newDegrees[index], [field]: value };
      return { ...prev, degrees: newDegrees };
    });
  };

  const addDegreeRow = () => {
    setFormData((prev) => ({
      ...prev,
      degrees: [
        ...prev.degrees,
        { type: 'Thạc sĩ', school: '', major: '', year: new Date().getFullYear(), isGraduated: true },
      ],
    }));
  };

  const removeDegreeRow = (index) => {
    setFormData((prev) => ({
      ...prev,
      degrees: prev.degrees.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMsg('Vui lòng nhập Họ tên và Email');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/teachers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Lỗi khi tạo giáo viên');
      }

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
      <div className="drawer-container" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3>Tạo mới Giáo viên</h3>
          <button type="button" className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="drawer-body">
          {errorMsg && <div className="alert alert-error">{errorMsg}</div>}

          {/* Personal Info */}
          <div className="form-section">
            <h4 className="section-title">1. Thông tin cá nhân</h4>

            <div className="form-group">
              <label className="required">Họ và tên</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Nhập họ và tên giáo viên"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="required">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@edu.vn"
                  required
                />
              </div>

              <div className="form-group">
                <label>Số điện thoại</label>
                <input
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="0912345678"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Số CCCD/CMND</label>
                <input
                  type="text"
                  name="identity"
                  value={formData.identity}
                  onChange={handleChange}
                  placeholder="001095..."
                />
              </div>

              <div className="form-group">
                <label>Ngày sinh</label>
                <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label>Địa chỉ thường trú</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Nhập địa chỉ"
              />
            </div>
          </div>

          {/* Work Info */}
          <div className="form-section">
            <h4 className="section-title">2. Thông tin công tác</h4>

            <div className="form-row">
              <div className="form-group">
                <label>Ngày bắt đầu công tác</label>
                <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label>Ngày kết thúc công tác</label>
                <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label>Vị trí công tác</label>
              <div className="checkbox-grid">
                {positions.length > 0 ? (
                  positions.map((pos) => (
                    <label key={pos._id} className="checkbox-item">
                      <input
                        type="checkbox"
                        checked={formData.teacherPositions.includes(pos._id)}
                        onChange={() => handlePositionToggle(pos._id)}
                      />
                      <span>
                        {pos.name} ({pos.code})
                      </span>
                    </label>
                  ))
                ) : (
                  <p className="text-muted">Chưa có danh sách vị trí công tác.</p>
                )}
              </div>
            </div>

            <div className="form-group">
              <label className="checkbox-item">
                <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} />
                <span>Trạng thái hoạt động</span>
              </label>
            </div>
          </div>

          {/* Degrees Info */}
          <div className="form-section">
            <div className="section-header-row">
              <h4 className="section-title">3. Trình độ học vấn & Bằng cấp</h4>
              <button type="button" className="btn btn-sm btn-outline" onClick={addDegreeRow}>
                + Thêm bằng cấp
              </button>
            </div>

            {formData.degrees.map((deg, index) => (
              <div key={index} className="degree-box">
                <div className="degree-box-header">
                  <span>Bằng cấp #{index + 1}</span>
                  {formData.degrees.length > 1 && (
                    <button type="button" className="text-danger-btn" onClick={() => removeDegreeRow(index)}>
                      Xóa
                    </button>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Loại bằng</label>
                    <select
                      value={deg.type}
                      onChange={(e) => handleDegreeChange(index, 'type', e.target.value)}
                    >
                      <option value="Cử nhân">Cử nhân</option>
                      <option value="Thạc sĩ">Thạc sĩ</option>
                      <option value="Tiến sĩ">Tiến sĩ</option>
                      <option value="Khác">Khác</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Năm tốt nghiệp</label>
                    <input
                      type="number"
                      value={deg.year}
                      onChange={(e) => handleDegreeChange(index, 'year', Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Trường đào tạo</label>
                  <input
                    type="text"
                    value={deg.school}
                    onChange={(e) => handleDegreeChange(index, 'school', e.target.value)}
                    placeholder="Tên trường đại học / cao đẳng"
                  />
                </div>

                <div className="form-group">
                  <label>Chuyên ngành</label>
                  <input
                    type="text"
                    value={deg.major}
                    onChange={(e) => handleDegreeChange(index, 'major', e.target.value)}
                    placeholder="Chuyên ngành đào tạo"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="drawer-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
              Hủy bỏ
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Đang lưu...' : 'Lưu thông tin'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TeacherDrawer;
