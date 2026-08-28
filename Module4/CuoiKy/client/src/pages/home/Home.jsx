import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  TrendingDown,
  BarChart2,
  Bell,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe2,
  Coins,
  LineChart,
} from 'lucide-react';
import api from '../../services/api';
import Sparkline from '../../components/MiniChart/Sparkline';
import './home.css';

const Home = () => {
  const [topCoins, setTopCoins] = useState([]);

  useEffect(() => {
    const loadTopCoins = async () => {
      try {
        const res = await api.get('/crypto?limit=4');
        if (res.data.success) {
          setTopCoins(res.data.data);
        }
      } catch (err) {
        console.error('Failed to load top coins:', err);
      }
    };
    loadTopCoins();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-tag">
          <Zap size={14} />
          <span>Sàn Giao Dịch & Nền Tảng Phân Tích Tiền Điện Tử</span>
        </div>
        <h1 className="hero-title">
          Theo Dõi Thị Trường & Phân Tích <br />
          <span className="hero-gradient-text">Chuẩn Xác Nhất Thế Hệ Mới</span>
        </h1>
        <p className="hero-desc">
          Khám phá hệ sinh thái Crypto Planet dành cho <strong>Viewer</strong>. Cung cấp dữ liệu bảng giá trực tuyến, biểu đồ kỹ thuật chuyên sâu, hệ thống cảnh báo giá tự động và hỗ trợ kỹ thuật 24/7.
        </p>
        <div className="hero-actions">
          <Link to="/market" className="btn-primary" style={{ padding: '12px 28px', fontSize: '1.05rem' }}>
            <TrendingUp size={18} />
            <span>Xem Bảng Giá Thị Trường</span>
            <ArrowRight size={18} />
          </Link>
          <Link to="/charts?symbol=BTC" className="btn-secondary" style={{ padding: '12px 24px', fontSize: '1.05rem' }}>
            <BarChart2 size={18} />
            <span>Biểu Đồ Kỹ Thuật BTC</span>
          </Link>
        </div>
      </section>

      {/* Top 4 Cryptos Highlight Cards */}
      <div className="top-crypto-grid">
        {topCoins.map((coin) => {
          const isPos = coin.change24h >= 0;
          return (
            <Link
              to={`/charts?symbol=${coin.symbol}`}
              key={coin.symbol}
              className="glass-card top-crypto-card"
            >
              <div className="card-top">
                <div className="card-coin">
                  <img src={coin.icon} alt={coin.name} className="card-coin-icon" />
                  <div>
                    <div className="card-coin-name">{coin.name}</div>
                    <div className="card-coin-symbol">{coin.symbol}/USDT</div>
                  </div>
                </div>
                <span className={isPos ? 'badge-up' : 'badge-down'}>
                  {isPos ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {isPos ? '+' : ''}{coin.change24h}%
                </span>
              </div>

              <div className="card-price">
                ${coin.currentPrice?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
              </div>

              <div>
                <Sparkline data={coin.sparkline} isPositive={isPos} width={220} height={40} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Feature Modules Showcase for Viewer */}
      <section className="feature-showcase-section">
        <div className="section-header">
          <h2 className="section-title">Hệ Thống Tính Năng Dành Cho Viewer</h2>
          <p className="section-subtitle">
            Tất cả các công cụ phân tích và theo dõi tài sản đều được thiết kế tối ưu, tốc độ cao
          </p>
        </div>

        <div className="features-grid">
          {/* VWR-VEW01 */}
          <div className="glass-card feature-card">
            <div className="feature-icon-wrapper" style={{ background: 'rgba(0, 242, 254, 0.15)', color: 'var(--accent-cyan)' }}>
              <Coins size={24} />
            </div>
            <div className="feature-code-badge">MÃ: VWR-VEW01</div>
            <h3 className="feature-title">Thông Tin Thị Trường</h3>
            <p className="feature-desc">
              Theo dõi bảng giá thời gian thực của hàng chục loại tiền điện tử, biến động 24h, khối lượng giao dịch, vốn hóa và bộ lọc danh mục thông minh.
            </p>
            <Link to="/market" className="feature-link">
              <span>Mở trang thị trường</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* VWR-CHRT01 */}
          <div className="glass-card feature-card">
            <div className="feature-icon-wrapper" style={{ background: 'rgba(0, 245, 155, 0.15)', color: 'var(--accent-green)' }}>
              <LineChart size={24} />
            </div>
            <div className="feature-code-badge">MÃ: VWR-CHRT01</div>
            <h3 className="feature-title">Biểu Đồ Phân Tích Kỹ Thuật</h3>
            <p className="feature-desc">
              Biểu đồ trực quan với nhiều khung thời gian (1H - 1Y), tích hợp chỉ số kỹ thuật RSI, Moving Average (MA 20/50) và sổ lệnh Order Book trực tiếp.
            </p>
            <Link to="/charts" className="feature-link">
              <span>Mở biểu đồ phân tích</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* VWR-ALRT01 */}
          <div className="glass-card feature-card">
            <div className="feature-icon-wrapper" style={{ background: 'rgba(255, 184, 0, 0.15)', color: 'var(--accent-gold)' }}>
              <Bell size={24} />
            </div>
            <div className="feature-code-badge">MÃ: VWR-ALRT01</div>
            <h3 className="feature-title">Cài Đặt Cảnh Báo Giá</h3>
            <p className="feature-desc">
              Cài đặt mức giá mục tiêu cho từng đồng coin (vượt ngưỡng hoặc giảm dưới ngưỡng), hệ thống tự động kiểm tra và cảnh báo tới người dùng.
            </p>
            <Link to="/alerts" className="feature-link">
              <span>Quản lý cảnh báo</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* VWR-SPT01 */}
          <div className="glass-card feature-card">
            <div className="feature-icon-wrapper" style={{ background: 'rgba(138, 43, 226, 0.15)', color: '#c084fc' }}>
              <HelpCircle size={24} />
            </div>
            <div className="feature-code-badge">MÃ: VWR-SPT01</div>
            <h3 className="feature-title">Yêu Cầu Hỗ Trợ Kỹ Thuật</h3>
            <p className="feature-desc">
              Gửi phiếu hỗ trợ (Support Ticket) có mã theo dõi, phân loại vấn đề, mức độ ưu tiên và trao đổi trực tiếp với ban quản trị hệ thống.
            </p>
            <Link to="/support" className="feature-link">
              <span>Gửi phiếu hỗ trợ</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* VWR-LOG01 */}
          <div className="glass-card feature-card">
            <div className="feature-icon-wrapper" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' }}>
              <ShieldCheck size={24} />
            </div>
            <div className="feature-code-badge">MÃ: VWR-LOG01</div>
            <h3 className="feature-title">Đăng Nhập & Bảo Mật</h3>
            <p className="feature-desc">
              Xác thực JWT token bảo mật, mã hóa mật khẩu bcrypt, hỗ trợ phiên đăng nhập an toàn và tính năng đăng nhập mẫu thử nghiệm (Quick Demo).
            </p>
            <Link to="/login" className="feature-link">
              <span>Đăng nhập hệ thống</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* VWR-REG01 */}
          <div className="glass-card feature-card">
            <div className="feature-icon-wrapper" style={{ background: 'rgba(255, 59, 105, 0.15)', color: 'var(--accent-red)' }}>
              <Globe2 size={24} />
            </div>
            <div className="feature-code-badge">MÃ: VWR-REG01</div>
            <h3 className="feature-title">Đăng Ký Tài Khoản Mới</h3>
            <p className="feature-desc">
              Khởi tạo tài khoản Viewer nhanh chóng chỉ với vài bước đơn giản, validation dữ liệu chặt chẽ và trải nghiệm người dùng liền mạch.
            </p>
            <Link to="/register" className="feature-link">
              <span>Đăng ký ngay</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
