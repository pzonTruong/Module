import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, DollarSign, Download, Search, Filter, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function PaymentManagement() {
  const { user, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      setOrders([]);
      setLoading(false);
      navigate('/login');
      return;
    }
    apiFetch('/orders', {}, token).then(data => {
      setOrders(data);
    }).catch(console.error).finally(() => setLoading(false));
  }, [user, token]);

  const filtered = orders.filter(o =>
    o.vehicleName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.paymentMethod?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalSpent = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.totalAmount, 0);
  const totalTransactions = orders.length;
  const paidCount = orders.filter(o => o.paymentStatus === 'paid' && o.status !== 'cancelled').length;

  const pmLabel = (method) => {
    if (method?.includes('Credit')) return 'The tin dung';
    if (method?.includes('MoMo')) return 'Vi MoMo';
    if (method?.includes('Bank')) return 'Chuyen khoan';
    return 'Khac';
  };

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px' }}>Quản Lý Thanh Toán</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Theo dõi toàn bộ lịch sử giao dịch thanh toán của bạn</p>
      </div>

      {/* Stats Summary */}
      <div className="stats-cards" style={{ marginBottom: '28px' }}>
        <div className="stat-card" style={{ borderLeft: '4px solid var(--primary-color)' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}><DollarSign size={14} /> Tổng Chi Tiêu</span>
          <div className="stat-value" style={{ color: 'var(--primary-color)' }}>${totalSpent.toFixed(2)}</div>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid #2CC56F' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}><CreditCard size={14} /> Đã Thanh Toán</span>
          <div className="stat-value" style={{ color: '#2CC56F' }}>{paidCount}</div>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid #FFB800' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}><ArrowUpRight size={14} /> Tổng Giao Dịch</span>
          <div className="stat-value">{totalTransactions}</div>
        </div>
      </div>

      {/* Transaction Table */}
      <div style={{ background: 'var(--card-bg)', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
        {/* Table Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-solid)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Lịch Sử Giao Dịch ({filtered.length})</h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
              <input type="text" placeholder="Tìm theo xe, mã GD, PTTT..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ padding: '8px 12px 8px 32px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '13px', outline: 'none', width: '240px' }} />
            </div>
          </div>
        </div>

        {loading ? (
          <p style={{ padding: '40px', textAlign: 'center' }}>Đang tải giao dịch...</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Mã Giao Dịch</th>
                <th>Xe Thuê</th>
                <th>Thời Gian Thuê</th>
                <th>Phương Thức</th>
                <th>Trạng Thái</th>
                <th>Số Tiền</th>
                <th>Hành Động</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan="7" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px' }}>Không có giao dịch nào</td></tr>
              ) : (
                filtered.map(ord => (
                  <tr key={ord.id}>
                    <td style={{ fontFamily: 'monospace', fontSize: '13px', color: 'var(--primary-color)', fontWeight: '700' }}>#{ord.id}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={ord.vehicleImage} alt={ord.vehicleName} style={{ width: '44px', height: '32px', objectFit: 'cover', borderRadius: '4px' }} />
                        <span style={{ fontSize: '14px', fontWeight: '600' }}>{ord.vehicleName}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{ord.pickupDate} → {ord.dropoffDate}<br /><strong style={{ color: 'var(--text-dark)' }}>{ord.totalDays} ngày</strong></td>
                    <td>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600' }}>
                        {ord.paymentMethod}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${ord.status === 'completed' || ord.status === 'confirmed' ? 'badge-approved' : ord.status === 'cancelled' ? 'badge-cancelled' : 'badge-pending'}`}>
                        {ord.status === 'completed' ? 'Hoàn Thành' : ord.status === 'confirmed' ? 'Đã Xác Nhận' : ord.status === 'cancelled' ? 'Đã Hủy' : 'Chờ Xử Lý'}
                      </span>
                    </td>
                    <td style={{ fontWeight: '800', fontSize: '16px', color: ord.status === 'cancelled' ? 'var(--text-secondary)' : 'var(--primary-color)' }}>
                      {ord.status === 'cancelled' ? <s>${ord.totalAmount.toFixed(2)}</s> : `$${ord.totalAmount.toFixed(2)}`}
                    </td>
                    <td>
                      <Link to={`/tracking/${ord.id}`} style={{ fontSize: '12px', color: 'var(--primary-color)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <ArrowUpRight size={14} /> Chi Tiết
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
