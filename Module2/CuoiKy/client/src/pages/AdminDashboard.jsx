import React, { useState, useEffect } from 'react';
import { ShieldCheck, CheckCircle, XCircle, Users, Car, ShoppingBag, BarChart3, Tag } from 'lucide-react';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const [overview, setOverview] = useState(null);
  const [allVehicles, setAllVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, [user, token]);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const report = await apiFetch('/reports/overview', {}, token);
      const cars = await apiFetch('/vehicles?status=all', {}, token);
      setOverview(report);
      setAllVehicles(cars);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveVehicle = async (vehicleId, status) => {
    try {
      await apiFetch(`/vehicles/${vehicleId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      }, token);
      fetchAdminData();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="dashboard-grid">
      <aside className="dashboard-sidebar">
        <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck color="var(--primary-color)" /> Quản Trị Hệ Thống
        </h3>
        <ul className="sidebar-menu">
          <li className={`menu-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            <BarChart3 size={18} /> Tổng Quan Báo Cáo
          </li>
          <li className={`menu-item ${activeTab === 'vehicles' ? 'active' : ''}`} onClick={() => setActiveTab('vehicles')}>
            <Car size={18} /> Duyệt Tin Thuê Xe ({allVehicles.filter(v => v.status === 'pending').length})
          </li>
        </ul>
      </aside>

      <main>
        {activeTab === 'overview' && (
          <div>
            <h2 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '20px' }}>Dashboard Báo Cáo Tổng Quan</h2>

            <div className="stats-cards">
              <div className="stat-card">
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Doanh Thu Toàn Hệ Thống</span>
                <div className="stat-value" style={{ color: 'var(--primary-color)' }}>
                  ${(overview?.totalRevenue || 0).toFixed(2)}
                </div>
              </div>
              <div className="stat-card">
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Tổng Đơn Thuê Xe</span>
                <div className="stat-value">{overview?.totalOrders || 0}</div>
              </div>
              <div className="stat-card">
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Tổng Xe Khả Dụng</span>
                <div className="stat-value">{overview?.totalVehicles || 0}</div>
              </div>
              <div className="stat-card">
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Số Xe Chờ Admin Duyệt</span>
                <div className="stat-value" style={{ color: '#FFB800' }}>{overview?.pendingVehicles || 0}</div>
              </div>
            </div>

            <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', marginTop: '24px', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>Đơn Hàng Mới Nhất</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Mã Đơn</th>
                    <th>Khách Hàng</th>
                    <th>Tên Xe</th>
                    <th>Tổng Tiền</th>
                    <th>Trạng Thái</th>
                  </tr>
                </thead>
                <tbody>
                  {(overview?.recentOrders || []).map(ord => (
                    <tr key={ord.id}>
                      <td>#{ord.id}</td>
                      <td>{ord.customerName}</td>
                      <td>{ord.vehicleName}</td>
                      <td><strong>${ord.totalAmount}</strong></td>
                      <td><span className={`badge badge-${ord.status}`}>{ord.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'vehicles' && (
          <div>
            <h2 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '20px' }}>Danh Sách Quản Lý & Kiểm Duyệt Xe</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Tên Xe</th>
                  <th>Nhà Cung Cấp</th>
                  <th>Giá/Ngày</th>
                  <th>Trạng Thái Hiện Tại</th>
                  <th>Hành Động Duyệt</th>
                </tr>
              </thead>
              <tbody>
                {allVehicles.map(car => (
                  <tr key={car.id}>
                    <td style={{ fontWeight: '700', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img src={car.image} alt={car.name} style={{ width: '50px', height: '35px', objectFit: 'cover', borderRadius: '4px' }} />
                      {car.name}
                    </td>
                    <td>{car.providerName || 'Car Rental Pro'}</td>
                    <td>${car.pricePerDay}</td>
                    <td>
                      <span className={`badge badge-${car.status === 'approved' ? 'approved' : car.status === 'pending' ? 'pending' : 'rejected'}`}>
                        {car.status}
                      </span>
                    </td>
                    <td>
                      {car.status !== 'approved' && (
                        <button className="btn-primary" style={{ padding: '6px 12px', fontSize: '12px', marginRight: '8px' }} onClick={() => handleApproveVehicle(car.id, 'approved')}>
                          <CheckCircle size={14} /> Phê Duyệt
                        </button>
                      )}
                      {car.status !== 'rejected' && (
                        <button className="btn-outline" style={{ padding: '6px 12px', fontSize: '12px', color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }} onClick={() => handleApproveVehicle(car.id, 'rejected')}>
                          <XCircle size={14} /> Từ Chối
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
