import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bell,
  Plus,
  Trash2,
  ToggleLeft,
  ToggleRight,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import api from '../../services/api';
import { useAlert } from '../../context/AlertContext';
import toast from 'react-hot-toast';
import './alert.css';

const PriceAlert = () => {
  const [searchParams] = useSearchParams();
  const defaultSymbol = searchParams.get('symbol') || 'BTC';
  const defaultPrice = searchParams.get('price') || '';

  const { alerts, loading, fetchAlerts } = useAlert();
  const [availableCoins, setAvailableCoins] = useState([]);

  // Form states
  const [cryptoSymbol, setCryptoSymbol] = useState(defaultSymbol);
  const [targetPrice, setTargetPrice] = useState(defaultPrice);
  const [condition, setCondition] = useState('ABOVE');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Load available cryptos for dropdown
  useEffect(() => {
    const loadCoins = async () => {
      try {
        const res = await api.get('/crypto?limit=50');
        if (res.data.success) {
          setAvailableCoins(res.data.data);
          if (!defaultPrice) {
            const current = res.data.data.find((c) => c.symbol === defaultSymbol);
            if (current) setTargetPrice(current.currentPrice);
          }
        }
      } catch (err) {
        console.error('Failed to load coins:', err);
      }
    };
    loadCoins();
  }, [defaultSymbol]);

  // Handle symbol change to autofill current price
  const handleSymbolChange = (e) => {
    const symbol = e.target.value;
    setCryptoSymbol(symbol);
    const coin = availableCoins.find((c) => c.symbol === symbol);
    if (coin) {
      setTargetPrice(coin.currentPrice);
    }
  };

  // Submit new price alert
  const handleCreateAlert = async (e) => {
    e.preventDefault();
    if (!cryptoSymbol || !targetPrice) {
      toast.error('Vui lòng chọn loại coin và mức giá mục tiêu');
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.post('/alerts', {
        cryptoSymbol,
        targetPrice: Number(targetPrice),
        condition,
        note,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        setNote('');
        fetchAlerts();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Không thể tạo cảnh báo');
    } finally {
      setSubmitting(false);
    }
  };

  // Toggle alert active / disabled
  const handleToggle = async (id) => {
    try {
      const res = await api.patch(`/alerts/${id}/toggle`);
      if (res.data.success) {
        toast.success(res.data.message);
        fetchAlerts();
      }
    } catch (err) {
      toast.error('Lỗi khi chuyển trạng thái cảnh báo');
    }
  };

  // Delete alert
  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa cảnh báo giá này?')) return;
    try {
      const res = await api.delete(`/alerts/${id}`);
      if (res.data.success) {
        toast.success(res.data.message);
        fetchAlerts();
      }
    } catch (err) {
      toast.error('Lỗi khi xóa cảnh báo');
    }
  };

  const activeCount = alerts.filter((a) => a.status === 'ACTIVE').length;
  const triggeredCount = alerts.filter((a) => a.isTargetMet).length;

  return (
    <div className="alert-page">
      <div className="alert-header">
        <div>
          <div className="auth-badge">
            <ShieldCheck size={14} />
            <span>Mã: VWR-ALRT01</span>
          </div>
          <h1 className="page-title">
            <Bell className="text-cyan" /> Cài Đặt & Quản Lý Cảnh Báo Giá
          </h1>
          <p className="page-subtitle">
            Hệ thống tự động theo dõi biến động thị trường và gửi thông báo khi giá chạm mức mục tiêu
          </p>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="alert-stats-bar">
        <div className="glass-card alert-stat-card">
          <div className="stat-icon-wrap" style={{ background: 'rgba(0, 242, 254, 0.15)', color: 'var(--accent-cyan)' }}>
            <Bell size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tổng Cảnh Báo</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>{alerts.length}</div>
          </div>
        </div>

        <div className="glass-card alert-stat-card">
          <div className="stat-icon-wrap" style={{ background: 'rgba(0, 245, 155, 0.15)', color: 'var(--accent-green)' }}>
            <Clock size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Đang Hoạt Động</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}>
              {activeCount}
            </div>
          </div>
        </div>

        <div className="glass-card alert-stat-card">
          <div className="stat-icon-wrap" style={{ background: 'rgba(255, 184, 0, 0.15)', color: 'var(--accent-gold)' }}>
            <AlertTriangle size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Đã Đạt Ngưỡng Giá</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--accent-gold)' }}>
              {triggeredCount}
            </div>
          </div>
        </div>
      </div>

      {/* Create Alert Form Card */}
      <div className="glass-card alert-form-card">
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={18} className="text-cyan" /> Tạo Cảnh Báo Giá Mới
        </h3>

        <form onSubmit={handleCreateAlert}>
          <div className="alert-form-grid">
            <div className="form-group">
              <label>Đồng Tiền Điện Tử</label>
              <select value={cryptoSymbol} onChange={handleSymbolChange}>
                {availableCoins.map((coin) => (
                  <option key={coin.symbol} value={coin.symbol}>
                    {coin.name} ({coin.symbol}) - Hiện tại: ${coin.currentPrice?.toLocaleString()}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Điều Kiện Kích Hoạt</label>
              <select value={condition} onChange={(e) => setCondition(e.target.value)}>
                <option value="ABOVE">Giá VƯỢT LÊN TRÊN mức (&gt;=)</option>
                <option value="BELOW">Giá GIẢM XUỐNG DƯỚI mức (&lt;=)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Mức Giá Mục Tiêu ($ USD)</label>
              <input
                type="number"
                step="any"
                placeholder="Ví dụ: 100000"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="alert-form-full">
            <div className="form-group">
              <label>Ghi Chú Mục Đích (Tùy chọn)</label>
              <input
                type="text"
                placeholder="Ví dụ: Chốt lời đỉnh cũ, Bắt đáy sóng hồi..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={submitting}>
              <Plus size={16} />
              <span>{submitting ? 'Đang tạo...' : 'Thiết Lập Cảnh Báo'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Alerts List */}
      <div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>
          Danh Sách Cảnh Báo Đã Thiết Lập ({alerts.length})
        </h3>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <div className="loading-spinner"></div>
            <p style={{ marginTop: '12px', color: 'var(--text-muted)' }}>Đang tải danh sách cảnh báo...</p>
          </div>
        ) : alerts.length === 0 ? (
          <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Bell size={40} style={{ opacity: 0.3, marginBottom: '12px' }} />
            <p>Bạn chưa thiết lập cảnh báo giá nào. Hãy điền form bên trên để tạo cảnh báo đầu tiên!</p>
          </div>
        ) : (
          <div className="alerts-list">
            {alerts.map((alert) => {
              const isAbove = alert.condition === 'ABOVE';
              return (
                <div key={alert._id} className={`glass-card alert-card status-${alert.status}`}>
                  <div className="alert-coin-group">
                    <div>
                      <span className="alert-coin-symbol">{alert.cryptoSymbol}</span>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{alert.cryptoName}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Giá hiện tại</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#fff' }}>
                        ${alert.currentPrice?.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div className="alert-condition-info">
                    <div className="alert-target-price">
                      ${alert.targetPrice?.toLocaleString()}
                    </div>
                    <span className={`alert-condition-badge ${isAbove ? 'badge-above' : 'badge-below'}`}>
                      {isAbove ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {isAbove ? 'Khi giá vượt lên trên' : 'Khi giá giảm xuống dưới'}
                    </span>
                  </div>

                  <div className="alert-note-text">
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Ghi chú</div>
                    <div>{alert.note || 'Không có ghi chú'}</div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Trạng thái</div>
                    {alert.isTargetMet ? (
                      <span style={{ color: 'var(--accent-gold)', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <AlertTriangle size={14} /> ĐÃ ĐẠT MỤC TIÊU
                      </span>
                    ) : alert.status === 'ACTIVE' ? (
                      <span style={{ color: 'var(--accent-green)', fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <CheckCircle size={14} /> Đang theo dõi
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.85rem' }}>
                        Đang tạm dừng
                      </span>
                    )}
                  </div>

                  <div className="alert-actions-group">
                    <button
                      className={`toggle-switch-btn ${alert.status === 'ACTIVE' ? 'active' : ''}`}
                      onClick={() => handleToggle(alert._id)}
                      title="Bật / Tắt theo dõi"
                    >
                      {alert.status === 'ACTIVE' ? (
                        <>
                          <ToggleRight size={18} />
                          <span>Đang Bật</span>
                        </>
                      ) : (
                        <>
                          <ToggleLeft size={18} />
                          <span>Tạm Dừng</span>
                        </>
                      )}
                    </button>

                    <button
                      className="btn-danger"
                      onClick={() => handleDelete(alert._id)}
                      title="Xóa cảnh báo này"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PriceAlert;
