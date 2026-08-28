import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Calendar, Clock, CheckCircle, Truck, Star, ChevronRight, Phone } from 'lucide-react';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

const TRACKING_STEPS = [
  { key: 'pending', label: 'Đặt Xe Thành Công', desc: 'Đơn hàng của bạn đã được ghi nhận', icon: <CheckCircle size={20} /> },
  { key: 'confirmed', label: 'Nhà Cung Cấp Xác Nhận', desc: 'Xe đã được nhà cung cấp xác nhận và chuẩn bị', icon: <Truck size={20} /> },
  { key: 'in_progress', label: 'Đang Thuê Xe', desc: 'Xe đang trong quá trình cho thuê', icon: <MapPin size={20} /> },
  { key: 'completed', label: 'Hoàn Thành', desc: 'Xe đã được trả và đơn hàng hoàn tất', icon: <Star size={20} /> },
];

export default function VehicleTracking() {
  const { orderId } = useParams();
  const { token } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/orders', {}, token).then(orders => {
      const found = orders.find(o => o.id === orderId);
      setOrder(found || null);
    }).catch(console.error).finally(() => setLoading(false));
  }, [orderId, token]);

  const getStepIndex = (status) => {
    const map = { pending: 0, confirmed: 1, in_progress: 2, completed: 3 };
    return map[status] ?? 0;
  };

  if (loading) return <p style={{ padding: '40px', textAlign: 'center' }}>Đang tải thông tin theo dõi...</p>;
  if (!order) return (
    <div style={{ textAlign: 'center', padding: '60px' }}>
      <h2>Không tìm thấy đơn hàng</h2>
      <Link to="/orders" className="btn-primary" style={{ display: 'inline-flex', marginTop: '16px' }}>← Về Lịch Sử Đơn Hàng</Link>
    </div>
  );

  const currentStep = getStepIndex(order.status);

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
        <Link to="/orders" style={{ color: 'var(--text-secondary)' }}>Lịch Sử Đặt Xe</Link>
        <ChevronRight size={14} />
        <span style={{ color: 'var(--text-dark)', fontWeight: '600' }}>Theo Dõi Tình Trạng Xe</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '24px', alignItems: 'start' }}>
        {/* Left: Progress Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Status Banner */}
          <div style={{ background: order.status === 'cancelled' ? '#FFEBEB' : 'linear-gradient(135deg, #3563E9, #54A6FF)', padding: '24px', borderRadius: '12px', color: order.status === 'cancelled' ? 'var(--danger-color)' : '#fff' }}>
            <p style={{ fontSize: '13px', fontWeight: '700', opacity: 0.85, marginBottom: '4px' }}>Mã đơn hàng #{order.id}</p>
            <h2 style={{ fontSize: '22px', fontWeight: '800' }}>
              {order.status === 'cancelled' ? 'Đơn Hàng Đã Bị Hủy' :
               order.status === 'completed' ? 'Đơn Hàng Đã Hoàn Thành' :
               order.status === 'confirmed' ? 'Xe Đã Sẵn Sàng Cho Bạn' :
               'Đang Chờ Xác Nhận'}
            </h2>
            <p style={{ fontSize: '14px', opacity: 0.9, marginTop: '4px' }}>
              Thời gian thuê: {order.pickupDate} → {order.dropoffDate} ({order.totalDays} ngày)
            </p>
          </div>

          {/* Progress Steps */}
          {order.status !== 'cancelled' && (
            <div style={{ background: 'var(--card-bg)', padding: '28px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '24px' }}>Lộ Trình Xử Lý Đơn Hàng</h3>
              <div style={{ position: 'relative' }}>
                {/* Vertical line */}
                <div style={{ position: 'absolute', left: '20px', top: '0', bottom: '0', width: '2px', background: '#E0E9F4', zIndex: 0 }} />

                {TRACKING_STEPS.map((step, idx) => {
                  const isCompleted = idx <= currentStep;
                  const isCurrent = idx === currentStep;
                  return (
                    <div key={step.key} style={{ display: 'flex', gap: '20px', marginBottom: idx < TRACKING_STEPS.length - 1 ? '28px' : 0, position: 'relative', zIndex: 1 }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, background: isCompleted ? 'var(--primary-color)' : '#E0E9F4', color: isCompleted ? '#fff' : 'var(--text-secondary)', border: isCurrent ? '3px solid #54A6FF' : 'none', transition: 'all 0.3s', boxShadow: isCurrent ? '0 0 0 6px rgba(84,166,255,0.2)' : 'none' }}>
                        {step.icon}
                      </div>
                      <div style={{ paddingTop: '8px' }}>
                        <div style={{ fontSize: '15px', fontWeight: '700', color: isCompleted ? 'var(--text-dark)' : 'var(--text-secondary)' }}>
                          {step.label}
                          {isCurrent && <span style={{ marginLeft: '8px', fontSize: '11px', padding: '2px 8px', background: 'var(--primary-color)', color: '#fff', borderRadius: '10px' }}>Hiện tại</span>}
                        </div>
                        <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>{step.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Actions */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {order.status === 'completed' && (
              <Link to={`/reviews/${order.vehicleId}`} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Star size={16} /> Đánh Giá Xe Ngay
              </Link>
            )}
            <Link to="/orders" className="btn-outline">← Về Lịch Sử Đơn Hàng</Link>
            <Link to="/support" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Phone size={16} /> Liên Hệ Hỗ Trợ
            </Link>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', position: 'sticky', top: '88px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Chi Tiết Đơn Hàng</h3>

          <img src={order.vehicleImage} alt={order.vehicleName} style={{ width: '100%', height: '140px', objectFit: 'contain', background: '#F6F7F9', borderRadius: '8px', marginBottom: '16px' }} />

          <h4 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '16px' }}>{order.vehicleName}</h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={14} /> Nhận xe</span>
              <strong>{order.pickupLocation}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={14} /> Trả xe</span>
              <strong>{order.dropoffLocation}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={14} /> Ngày nhận</span>
              <strong>{order.pickupDate}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={14} /> Ngày trả</span>
              <strong>{order.dropoffDate}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={14} /> Số ngày</span>
              <strong>{order.totalDays} ngày</strong>
            </div>
            <div style={{ borderTop: '1px solid var(--border-solid)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: '800' }}>
              <span>Tổng Tiền</span>
              <span style={{ color: 'var(--primary-color)' }}>${order.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
