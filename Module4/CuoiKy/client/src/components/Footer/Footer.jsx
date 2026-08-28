import React from 'react';
import { Link } from 'react-router-dom';
import { Globe2, ShieldCheck, Activity, Cpu } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <Globe2 className="footer-logo-icon" size={24} />
              <span>CRYPTO<span className="logo-accent">PLANET</span></span>
            </div>
            <p className="footer-desc">
              Sàn giao dịch và nền tảng phân tích dữ liệu tiền điện tử thế hệ mới. Cung cấp dữ liệu thị trường trực tiếp, biểu đồ kỹ thuật chuyên sâu và hệ thống cảnh báo thông minh.
            </p>
            <div className="system-status-badge">
              <span className="status-dot"></span>
              <span>Hệ thống hoạt động ổn định 99.98%</span>
            </div>
          </div>

          <div className="footer-column">
            <h4>Thị Trường & Dữ Liệu</h4>
            <Link to="/market">Bảng giá tiền điện tử</Link>
            <Link to="/charts?symbol=BTC">Biểu đồ Bitcoin (BTC)</Link>
            <Link to="/charts?symbol=ETH">Biểu đồ Ethereum (ETH)</Link>
            <Link to="/charts?symbol=SOL">Biểu đồ Solana (SOL)</Link>
          </div>

          <div className="footer-column">
            <h4>Tính Năng Viewer</h4>
            <Link to="/market">Theo dõi biến động 24h</Link>
            <Link to="/charts">Chỉ báo kỹ thuật (RSI, MA)</Link>
            <Link to="/alerts">Cài đặt cảnh báo giá</Link>
            <Link to="/support">Gửi yêu cầu hỗ trợ</Link>
          </div>

          <div className="footer-column">
            <h4>Tài Khoản & Bảo Mật</h4>
            <Link to="/login">Đăng nhập</Link>
            <Link to="/register">Đăng ký tài khoản</Link>
            <span className="footer-subtext">Mã hóa chuẩn SHA-256 / JWT Auth</span>
            <span className="footer-subtext">Dữ liệu thời gian thực</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Crypto Planet - Trading & Analytics Platform. Module 4 Đồ Án Cuối Kỳ.</p>
          <div className="footer-tags">
            <span className="footer-tag"><Cpu size={14} /> MERN Stack</span>
            <span className="footer-tag"><Activity size={14} /> Real-time Simulation</span>
            <span className="footer-tag"><ShieldCheck size={14} /> Role-based Access Control</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
