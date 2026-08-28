import React, { useState, useEffect } from 'react';
import { PlusCircle, Car, ShoppingBag, DollarSign, Trash2, Edit } from 'lucide-react';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ProviderDashboard() {
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState('vehicles');

  const [vehicles, setVehicles] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // New vehicle form state
  const [name, setName] = useState('');
  const [type, setType] = useState('Sport');
  const [capacity, setCapacity] = useState('2 People');
  const [transmission, setTransmission] = useState('Manual');
  const [fuel, setFuel] = useState('80L');
  const [pricePerDay, setPricePerDay] = useState('85');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=600&q=80');
  const [location, setLocation] = useState('TP. Hồ Chí Minh');
  const [description, setDescription] = useState('');
  const [formMsg, setFormMsg] = useState('');

  useEffect(() => {
    fetchData();
  }, [user, token]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const carData = await apiFetch(`/vehicles?providerId=${user.id}`, {}, token);
      const orderData = await apiFetch('/orders', {}, token);
      setVehicles(carData);
      setOrders(orderData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateVehicle = async (e) => {
    e.preventDefault();
    try {
      setFormMsg('');
      await apiFetch('/vehicles', {
        method: 'POST',
        body: JSON.stringify({
          name,
          type,
          capacity,
          transmission,
          fuel,
          pricePerDay,
          image,
          location,
          description
        })
      }, token);

      setFormMsg('Đăng tin cho thuê xe thành công! (Xe đang chờ duyệt nếu cấp quyền provider).');
      setName('');
      setDescription('');
      fetchData();
      setActiveTab('vehicles');
    } catch (err) {
      setFormMsg(`Lỗi: ${err.message}`);
    }
  };

  const handleDeleteVehicle = async (vehicleId) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa tin đăng xe này?')) return;
    try {
      await apiFetch(`/vehicles/${vehicleId}`, { method: 'DELETE' }, token);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await apiFetch(`/orders/${orderId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus })
      }, token);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const totalRevenue = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="dashboard-grid">
      <aside className="dashboard-sidebar">
        <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '20px' }}>Kênh Nhà Cung Cấp</h3>
        <ul className="sidebar-menu">
          <li className={`menu-item ${activeTab === 'vehicles' ? 'active' : ''}`} onClick={() => setActiveTab('vehicles')}>
            <Car size={18} /> Danh Sách Xe ({vehicles.length})
          </li>
          <li className={`menu-item ${activeTab === 'add' ? 'active' : ''}`} onClick={() => setActiveTab('add')}>
            <PlusCircle size={18} /> Đăng Tin Thuê Xe Mới
          </li>
          <li className={`menu-item ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
            <ShoppingBag size={18} /> Quản Lý Đơn Hàng ({orders.length})
          </li>
          <li className={`menu-item ${activeTab === 'financial' ? 'active' : ''}`} onClick={() => setActiveTab('financial')}>
            <DollarSign size={18} /> Báo Cáo Tài Chính
          </li>
        </ul>
      </aside>

      <main>
        {/* Vehicles tab */}
        {activeTab === 'vehicles' && (
          <div>
            <div className="section-header">
              <h2 style={{ fontSize: '20px', fontWeight: '700' }}>Xe Đã Đăng Cho Thuê</h2>
              <button className="btn-primary" onClick={() => setActiveTab('add')}>
                <PlusCircle size={16} /> Đăng Xe Mới
              </button>
            </div>

            <table className="data-table">
              <thead>
                <tr>
                  <th>Tên Xe</th>
                  <th>Loại</th>
                  <th>Giá/Ngày</th>
                  <th>Địa Điểm</th>
                  <th>Trạng Thái Duyệt</th>
                  <th>Hành Động</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map(car => (
                  <tr key={car.id}>
                    <td style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: '700' }}>
                      <img src={car.image} alt={car.name} style={{ width: '50px', height: '35px', objectFit: 'cover', borderRadius: '4px' }} />
                      {car.name}
                    </td>
                    <td>{car.type}</td>
                    <td><strong>${car.pricePerDay}</strong></td>
                    <td>{car.location}</td>
                    <td>
                      <span className={`badge badge-${car.status === 'approved' ? 'approved' : car.status === 'pending' ? 'pending' : 'rejected'}`}>
                        {car.status === 'approved' ? 'Đã Duyệt' : car.status === 'pending' ? 'Chờ Duyệt' : 'Từ Chối'}
                      </span>
                    </td>
                    <td>
                      <button onClick={() => handleDeleteVehicle(car.id)} style={{ color: 'var(--danger-color)', background: 'none' }} title="Xóa">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Add Vehicle Tab */}
        {activeTab === 'add' && (
          <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>Form Đăng Tin Cho Thuê Xe Mới</h2>

            {formMsg && <p style={{ padding: '10px', background: '#EAF9F1', color: '#2CC56F', borderRadius: '8px', marginBottom: '16px' }}>{formMsg}</p>}

            <form onSubmit={handleCreateVehicle} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '700' }}>Tên xe:</label>
                <input type="text" placeholder="VD: Honda Civic 2026" value={name} onChange={e => setName(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-solid)', marginTop: '4px' }} />
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '700' }}>Dòng xe (Type):</label>
                <select value={type} onChange={e => setType(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-solid)', marginTop: '4px' }}>
                  <option value="Sport">Sport</option>
                  <option value="SUV">SUV</option>
                  <option value="Sedan">Sedan</option>
                  <option value="MPV">MPV</option>
                  <option value="Coupe">Coupe</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '700' }}>Sức chứa (Capacity):</label>
                <select value={capacity} onChange={e => setCapacity(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-solid)', marginTop: '4px' }}>
                  <option value="2 People">2 Người</option>
                  <option value="4 People">4 Người</option>
                  <option value="6 People">6 Người</option>
                  <option value="8 People">8 Người</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '700' }}>Giá thuê/ngày ($USD):</label>
                <input type="number" value={pricePerDay} onChange={e => setPricePerDay(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-solid)', marginTop: '4px' }} />
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '700' }}>Truyền động:</label>
                <select value={transmission} onChange={e => setTransmission(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-solid)', marginTop: '4px' }}>
                  <option value="Automatic">Automatic (Tự động)</option>
                  <option value="Manual">Manual (Số sàn)</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '700' }}>Địa điểm xe:</label>
                <input type="text" value={location} onChange={e => setLocation(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-solid)', marginTop: '4px' }} />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ fontSize: '13px', fontWeight: '700' }}>URL Hình Ảnh Xe:</label>
                <input type="text" value={image} onChange={e => setImage(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-solid)', marginTop: '4px' }} />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ fontSize: '13px', fontWeight: '700' }}>Mô tả chi tiết:</label>
                <textarea rows={3} value={description} onChange={e => setDescription(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-solid)', marginTop: '4px' }} />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px' }}>
                  Xác Nhận Đăng Xe
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>Đơn Đặt Xe Từ Khách Hàng</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Mã Đơn</th>
                  <th>Khách Hàng</th>
                  <th>Tên Xe</th>
                  <th>Thời Gian</th>
                  <th>Tổng Tiền</th>
                  <th>Trạng Thái</th>
                  <th>Thao Tác</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(ord => (
                  <tr key={ord.id}>
                    <td>#{ord.id}</td>
                    <td>{ord.customerName}</td>
                    <td>{ord.vehicleName}</td>
                    <td>{ord.pickupDate} ~ {ord.dropoffDate}</td>
                    <td><strong>${ord.totalAmount}</strong></td>
                    <td>
                      <span className={`badge badge-${ord.status}`}>{ord.status}</span>
                    </td>
                    <td>
                      {ord.status === 'pending' && (
                        <button className="btn-primary" style={{ padding: '4px 8px', fontSize: '12px' }} onClick={() => handleUpdateOrderStatus(ord.id, 'confirmed')}>
                          Xác Nhận
                        </button>
                      )}
                      {ord.status === 'confirmed' && (
                        <button className="btn-outline" style={{ padding: '4px 8px', fontSize: '12px' }} onClick={() => handleUpdateOrderStatus(ord.id, 'completed')}>
                          Hoàn Thành
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Financial Tab */}
        {activeTab === 'financial' && (
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>Báo Cáo Tài Chính & Doanh Thu</h2>
            <div className="stats-cards">
              <div className="stat-card">
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Tổng Doanh Thu</span>
                <div className="stat-value" style={{ color: 'var(--primary-color)' }}>${totalRevenue.toFixed(2)}</div>
              </div>
              <div className="stat-card">
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Tổng Đơn Thuê</span>
                <div className="stat-value">{orders.length}</div>
              </div>
              <div className="stat-card">
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Xe Đang Hoạt Động</span>
                <div className="stat-value">{vehicles.filter(v => v.status === 'approved').length}</div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
