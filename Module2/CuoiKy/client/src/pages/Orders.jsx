import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, CreditCard, ChevronDown, ChevronUp, Eye, XCircle, CheckCircle, Clock, Star } from 'lucide-react';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

const STATUS_MAP = {
  pending: { label: 'Chờ Xác Nhận', className: 'badge-pending', icon: <Clock size={12} /> },
  confirmed: { label: 'Đã Xác Nhận', className: 'badge-confirmed', icon: <CheckCircle size={12} /> },
  completed: { label: 'Hoàn Thành', className: 'badge-approved', icon: <CheckCircle size={12} /> },
  cancelled: { label: 'Đã Hủy', className: 'badge-cancelled', icon: <XCircle size={12} /> },
};

export default function OrderHistory() {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    if (!user) {
      setOrders([]);
      setLoading(false);
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [user, token]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await apiFetch('/orders', {}, token);
      setOrders(data);
    } catch (err) {
      console.error(err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (orderId) => {
    if (!window.confirm('Bạn có chắc chắn muốn hủy đơn thuê xe này?')) return;
    try {
      await apiFetch(`/orders/${orderId}/status`, { method: 'PATCH', body: JSON.stringify({ status: 'cancelled' }) }, token);
      fetchOrders();
    } catch (err) { alert(err.message); }
  };

  const filtered = filterStatus === 'all' ? orders : orders.filter(o => o.status === filterStatus);

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Lịch Sử Đặt Xe</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '14px' }}>Quản lý tất cả các đơn thuê xe của bạn</p>
        </div>
        <Link to="/search" className="btn-primary">+ Đặt Xe Mới</Link>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', background: 'var(--card-bg)', padding: '8px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)', width: 'fit-content' }}>
        {[
          { value: 'all', label: `Tất Cả (${orders.length})` },
          { value: 'pending', label: `Chờ Xử Lý (${orders.filter(o => o.status === 'pending').length})` },
          { value: 'confirmed', label: `Đã Xác Nhận (${orders.filter(o => o.status === 'confirmed').length})` },
          { value: 'completed', label: `Hoàn Thành (${orders.filter(o => o.status === 'completed').length})` },
          { value: 'cancelled', label: `Đã Hủy (${orders.filter(o => o.status === 'cancelled').length})` },
        ].map(f => (
          <button key={f.value} onClick={() => setFilterStatus(f.value)} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', fontWeight: '600', fontSize: '13px', cursor: 'pointer', background: filterStatus === f.value ? 'var(--primary-color)' : 'transparent', color: filterStatus === f.value ? '#fff' : 'var(--text-secondary)', transition: 'all 0.2s' }}>
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Đang tải đơn hàng...</p>
      ) : filtered.length === 0 ? (
        <div style={{ background: 'var(--card-bg)', padding: '60px', borderRadius: '10px', textAlign: 'center' }}>
          <h3 style={{ marginBottom: '8px' }}>Không có đơn hàng nào</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Hãy khám phá và đặt xe ngay!</p>
          <Link to="/search" className="btn-primary" style={{ display: 'inline-flex', marginTop: '16px' }}>Tìm Xe Ngay</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filtered.map(ord => {
            const st = STATUS_MAP[ord.status] || STATUS_MAP.pending;
            const isExpanded = expandedId === ord.id;

            return (
              <div key={ord.id} style={{ background: 'var(--card-bg)', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', overflow: 'hidden', border: `1px solid ${isExpanded ? 'var(--primary-color)' : 'transparent'}`, transition: 'border 0.2s' }}>
                {/* Card Header */}
                <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr auto', gap: '20px', padding: '20px 24px', alignItems: 'center', cursor: 'pointer' }} onClick={() => setExpandedId(isExpanded ? null : ord.id)}>
                  <img src={ord.vehicleImage} alt={ord.vehicleName} style={{ width: '100px', height: '68px', objectFit: 'cover', borderRadius: '8px' }} />

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: '17px', fontWeight: '700' }}>{ord.vehicleName}</h3>
                      <span className={`badge ${st.className}`} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {st.icon} {st.label}
                      </span>
                      {ord.paymentStatus === 'paid' && <span className="badge badge-paid">Đã Thanh Toán</span>}
                    </div>
                    <div style={{ display: 'flex', gap: '20px', fontSize: '13px', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={13} /> {ord.pickupDate} → {ord.dropoffDate} ({ord.totalDays} ngày)</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={13} /> {ord.pickupLocation}</span>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '4px' }}>
                      ${ord.totalAmount.toFixed(2)}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Mã đơn: #{ord.id}</div>
                    {isExpanded ? <ChevronUp size={18} color="var(--text-secondary)" /> : <ChevronDown size={18} color="var(--text-secondary)" />}
                  </div>
                </div>

                {/* Expanded Detail */}
                {isExpanded && (
                  <div style={{ borderTop: '1px solid var(--border-solid)', padding: '20px 24px', background: '#FAFBFC' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '20px', fontSize: '14px' }}>
                      <div>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '12px', display: 'block', marginBottom: '2px' }}>Địa điểm nhận xe</span>
                        <strong>{ord.pickupLocation}</strong>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '12px', display: 'block', marginBottom: '2px' }}>Địa điểm trả xe</span>
                        <strong>{ord.dropoffLocation}</strong>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '12px', display: 'block', marginBottom: '2px' }}>Phương thức thanh toán</span>
                        <strong>{ord.paymentMethod}</strong>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '12px', display: 'block', marginBottom: '2px' }}>Giá thuê/ngày</span>
                        <strong>${ord.pricePerDay}/ngày × {ord.totalDays} ngày</strong>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      <Link to={`/car/${ord.vehicleId}`} className="btn-outline" style={{ padding: '8px 16px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Eye size={14} /> Xem Chi Tiết Xe
                      </Link>
                      {ord.status === 'completed' && (
                        <Link to={`/reviews/${ord.vehicleId}`} className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Star size={14} /> Đánh Giá Xe
                        </Link>
                      )}
                      {ord.status === 'pending' && (
                        <button onClick={() => handleCancel(ord.id)} style={{ padding: '8px 16px', fontSize: '13px', background: 'none', border: '1px solid var(--danger-color)', color: 'var(--danger-color)', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <XCircle size={14} /> Hủy Đơn
                        </button>
                      )}
                      <Link to={`/tracking/${ord.id}`} className="btn-outline" style={{ padding: '8px 16px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        Theo Doi Tinh Trang
                      </Link>
                      <Link to="/payments" className="btn-outline" style={{ padding: '8px 16px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <CreditCard size={14} /> Xem Giao Dịch
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
