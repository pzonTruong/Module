import React, { useState, useEffect } from 'react';
import {
  History,
  TrendingUp,
  TrendingDown,
  ArrowRightLeft,
  Filter,
  Download,
  ShieldCheck,
  DollarSign,
  Activity,
  Layers,
} from 'lucide-react';
import api from '../../services/api';
import './transactions.css';

const TransactionHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [pairFilter, setPairFilter] = useState('ALL');

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await api.get(
        `/trading/orders?type=${typeFilter}&status=${statusFilter}&pair=${pairFilter}`
      );
      if (res.data.success) {
        setOrders(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [typeFilter, statusFilter, pairFilter]);

  // Aggregate stats
  const totalVolume = orders
    .filter((o) => o.status === 'COMPLETED')
    .reduce((sum, o) => sum + (o.total || 0), 0);

  const totalFee = orders
    .filter((o) => o.status === 'COMPLETED')
    .reduce((sum, o) => sum + (o.fee || 0), 0);

  const totalCompleted = orders.filter((o) => o.status === 'COMPLETED').length;

  return (
    <div className="tx-page">
      <div className="tx-header">
        <div className="auth-badge">
          <ShieldCheck size={14} />
          <span>Mã: TRD-TRD05</span>
        </div>
        <h1 className="page-title">
          <History className="text-cyan" /> Lịch Sử Giao Dịch Đã Thực Hiện
        </h1>
        <p className="page-subtitle">
          Theo dõi toàn bộ nhật ký các lệnh Mua, Bán, Hoán đổi và trạng thái khớp lệnh tài khoản Trader
        </p>
      </div>

      {/* Stats Bar */}
      <div className="tx-stats-grid">
        <div className="glass-card tx-stat-card">
          <div className="overview-icon icon-blue">
            <Layers size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tổng Lệnh Khớp</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>
              {totalCompleted} Lệnh
            </div>
          </div>
        </div>

        <div className="glass-card tx-stat-card">
          <div className="overview-icon icon-green">
            <DollarSign size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tổng Khối Lượng Giao Dịch</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}>
              ${totalVolume.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>
        </div>

        <div className="glass-card tx-stat-card">
          <div className="overview-icon icon-gold">
            <Activity size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tổng Phí Giao Dịch Đã Trả</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>
              ${totalFee.toFixed(3)} USDT
            </div>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="tx-filters-bar">
        <div className="tx-filter-group">
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Filter size={14} /> Bộ lọc:
          </span>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="ALL">Tất cả loại lệnh</option>
            <option value="BUY">Lệnh MUA (Buy)</option>
            <option value="SELL">Lệnh BÁN (Sell)</option>
            <option value="SWAP">Hoán đổi (Swap)</option>
          </select>

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="ALL">Tất cả trạng thái</option>
            <option value="COMPLETED">Thành công (Completed)</option>
            <option value="PENDING">Đang chờ (Pending)</option>
            <option value="CANCELLED">Đã hủy (Cancelled)</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="glass-card tx-table-container">
        <table className="crypto-table">
          <thead>
            <tr>
              <th>Mã Lệnh</th>
              <th>Thời Gian</th>
              <th>Cặp Giao Dịch</th>
              <th>Loại Lệnh</th>
              <th>Kiểu Lệnh</th>
              <th>Giá Thực Hiện</th>
              <th>Khối Lượng</th>
              <th>Tổng Giá Trị</th>
              <th>Phí GD</th>
              <th>Trạng Thái</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="10" style={{ textAlign: 'center', padding: '40px' }}>
                  <div className="loading-spinner"></div>
                  <p style={{ marginTop: '10px', color: 'var(--text-muted)' }}>Đang tải lịch sử giao dịch...</p>
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan="10" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  Không tìm thấy giao dịch nào phù hợp với bộ lọc.
                </td>
              </tr>
            ) : (
              orders.map((ord) => (
                <tr key={ord._id}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                    {ord.orderCode}
                  </td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {new Date(ord.createdAt).toLocaleString('vi-VN')}
                  </td>
                  <td style={{ fontWeight: 700, color: '#fff' }}>{ord.pair}</td>
                  <td>
                    <span className={`type-badge type-${ord.type}`}>
                      {ord.type === 'BUY' ? (
                        <TrendingUp size={12} />
                      ) : ord.type === 'SELL' ? (
                        <TrendingDown size={12} />
                      ) : (
                        <ArrowRightLeft size={12} />
                      )}
                      {ord.type}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {ord.orderType || 'MARKET'}
                  </td>
                  <td className="price-cell">
                    ${ord.price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                  </td>
                  <td className="num-cell">{ord.amount}</td>
                  <td className="price-cell" style={{ color: '#fff' }}>
                    ${ord.total?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="num-cell" style={{ color: 'var(--text-muted)' }}>
                    ${ord.fee?.toFixed(3)}
                  </td>
                  <td>
                    <span className={`status-badge-order status-${ord.status}`}>
                      {ord.status === 'COMPLETED'
                        ? 'Thành công'
                        : ord.status === 'PENDING'
                        ? 'Chờ khớp'
                        : 'Đã hủy'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionHistory;
