import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Globe2,
  LayoutDashboard,
  TrendingUp,
  BarChart2,
  Bell,
  HelpCircle,
  LogIn,
  UserPlus,
  LogOut,
  ArrowRightLeft,
  Wallet,
  History,
  CreditCard,
  Gift,
  Settings,
  ShieldAlert,
  ChevronDown,
  LineChart,
  Coins,
  ArrowDownLeft,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAlert } from '../../context/AlertContext';
import './Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { activeAlertsCount } = useAlert();
  const navigate = useNavigate();
  const location = useLocation();

  // Dropdown states
  const [openDropdown, setOpenDropdown] = useState(null); // 'MARKET' | 'TRADE' | 'ASSETS'
  const navRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Close dropdown when route changes or click outside
  useEffect(() => {
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isTrader = user?.role === 'Trader' || user?.role === 'Admin';
  const isAdmin = user?.role === 'Admin';

  const isMarketActive = ['/', '/market', '/charts'].includes(location.pathname);
  const isTradeActive = ['/trading', '/transactions', '/promotions'].includes(location.pathname);
  const isAssetsActive = ['/assets', '/payment'].includes(location.pathname);

  return (
    <nav className="navbar" ref={navRef}>
      <div className="navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-logo">
          <div className="logo-icon-wrapper">
            <Globe2 className="logo-icon" size={20} />
          </div>
          <div className="logo-text-group">
            <span className="logo-title">CRYPTO<span className="logo-accent">PLANET</span></span>
            <span className="logo-subtitle">TRADING & ANALYTICS</span>
          </div>
        </Link>

        {/* Grouped Navigation Links */}
        <div className="navbar-links">
          {/* Admin Portal Button */}
          {isAuthenticated && isAdmin && (
            <NavLink
              to="/admin"
              className={({ isActive }) => `nav-item nav-admin-badge ${isActive ? 'active' : ''}`}
            >
              <ShieldAlert size={15} />
              <span>Admin Portal</span>
            </NavLink>
          )}

          {/* 1. Group: Thị Trường (Market Dropdown) */}
          <div
            className={`nav-dropdown-wrapper ${openDropdown === 'MARKET' ? 'open' : ''}`}
            onMouseEnter={() => setOpenDropdown('MARKET')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button className={`nav-item dropdown-trigger ${isMarketActive ? 'active' : ''}`}>
              <TrendingUp size={15} />
              <span>Thị Trường</span>
              <ChevronDown size={14} className="dropdown-chevron" />
            </button>

            {openDropdown === 'MARKET' && (
              <div className="nav-dropdown-menu">
                <Link to="/market" className={`dropdown-item ${location.pathname === '/market' ? 'active' : ''}`}>
                  <div className="dropdown-item-icon">
                    <Coins size={16} />
                  </div>
                  <div className="dropdown-item-text">
                    <span className="dropdown-item-title">Bảng Giá Tiền Điện Tử</span>
                    <span className="dropdown-item-desc">Giá live 24h, danh mục và vốn hóa</span>
                  </div>
                </Link>

                <Link to="/charts" className={`dropdown-item ${location.pathname === '/charts' ? 'active' : ''}`}>
                  <div className="dropdown-item-icon">
                    <LineChart size={16} />
                  </div>
                  <div className="dropdown-item-text">
                    <span className="dropdown-item-title">Biểu Đồ Phân Tích</span>
                    <span className="dropdown-item-desc">Chỉ báo RSI, MA và Sổ lệnh trực tiếp</span>
                  </div>
                </Link>

                <Link to="/" className={`dropdown-item ${location.pathname === '/' ? 'active' : ''}`}>
                  <div className="dropdown-item-icon">
                    <LayoutDashboard size={16} />
                  </div>
                  <div className="dropdown-item-text">
                    <span className="dropdown-item-title">Tổng Quan Nền Tảng</span>
                    <span className="dropdown-item-desc">Trang chủ và số liệu thị trường</span>
                  </div>
                </Link>
              </div>
            )}
          </div>

          {/* 2. Group: Giao Dịch (Trading Dropdown for Trader/Admin) */}
          {isAuthenticated && isTrader && (
            <div
              className={`nav-dropdown-wrapper ${openDropdown === 'TRADE' ? 'open' : ''}`}
              onMouseEnter={() => setOpenDropdown('TRADE')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className={`nav-item dropdown-trigger ${isTradeActive ? 'active' : ''}`}>
                <ArrowRightLeft size={15} />
                <span>Giao Dịch</span>
                <ChevronDown size={14} className="dropdown-chevron" />
              </button>

              {openDropdown === 'TRADE' && (
                <div className="nav-dropdown-menu">
                  <Link to="/trading" className={`dropdown-item ${location.pathname === '/trading' ? 'active' : ''}`}>
                    <div className="dropdown-item-icon">
                      <ArrowRightLeft size={16} />
                    </div>
                    <div className="dropdown-item-text">
                      <span className="dropdown-item-title">Giao Dịch Spot & Hoán Đổi</span>
                      <span className="dropdown-item-desc">Đặt lệnh Mua, Bán và Swap coin</span>
                    </div>
                  </Link>

                  <Link to="/transactions" className={`dropdown-item ${location.pathname === '/transactions' ? 'active' : ''}`}>
                    <div className="dropdown-item-icon">
                      <History size={16} />
                    </div>
                    <div className="dropdown-item-text">
                      <span className="dropdown-item-title">Lịch Sử Giao Dịch</span>
                      <span className="dropdown-item-desc">Nhật ký khớp lệnh và phí đã trả</span>
                    </div>
                  </Link>

                  <Link to="/promotions" className={`dropdown-item ${location.pathname === '/promotions' ? 'active' : ''}`}>
                    <div className="dropdown-item-icon">
                      <Sparkles size={16} />
                    </div>
                    <div className="dropdown-item-text">
                      <span className="dropdown-item-title">Khuyến Mãi & Lucky Wheel</span>
                      <span className="dropdown-item-desc">Vouchers giảm phí và vòng quay</span>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* 3. Group: Tài Sản & Ví (Assets Dropdown for Trader/Admin) */}
          {isAuthenticated && isTrader && (
            <div
              className={`nav-dropdown-wrapper ${openDropdown === 'ASSETS' ? 'open' : ''}`}
              onMouseEnter={() => setOpenDropdown('ASSETS')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className={`nav-item dropdown-trigger ${isAssetsActive ? 'active' : ''}`}>
                <Wallet size={15} />
                <span>Tài Sản & Ví</span>
                <ChevronDown size={14} className="dropdown-chevron" />
              </button>

              {openDropdown === 'ASSETS' && (
                <div className="nav-dropdown-menu">
                  <Link to="/assets" className={`dropdown-item ${location.pathname === '/assets' ? 'active' : ''}`}>
                    <div className="dropdown-item-icon">
                      <Wallet size={16} />
                    </div>
                    <div className="dropdown-item-text">
                      <span className="dropdown-item-title">Quản Lý Tài Sản Cá Nhân</span>
                      <span className="dropdown-item-desc">Net Worth, phân bổ ví và lãi lỗ PnL</span>
                    </div>
                  </Link>

                  <Link to="/payment" className={`dropdown-item ${location.pathname === '/payment' ? 'active' : ''}`}>
                    <div className="dropdown-item-icon">
                      <CreditCard size={16} />
                    </div>
                    <div className="dropdown-item-text">
                      <span className="dropdown-item-title">Nạp Tiền & Rút Tiền</span>
                      <span className="dropdown-item-desc">Ngân hàng, thẻ Visa và Crypto</span>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Direct Link: Cảnh Báo Giá */}
          <NavLink to="/alerts" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Bell size={15} />
            <span>Cảnh Báo</span>
            {activeAlertsCount > 0 && (
              <span className="nav-badge">{activeAlertsCount}</span>
            )}
          </NavLink>

          {/* Direct Link: Hỗ Trợ */}
          <NavLink to="/support" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <HelpCircle size={15} />
            <span>Hỗ Trợ</span>
          </NavLink>
        </div>

        {/* User / Auth Section */}
        <div className="navbar-auth">
          {isAuthenticated ? (
            <div className="user-profile-menu">
              <Link to="/account" className="user-info-pill" title="Cài đặt tài khoản & Bảo mật 2FA">
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                  alt={user.fullname}
                  className="user-avatar"
                />
                <div className="user-text">
                  <span className="user-name">{user.fullname}</span>
                  <span className={`user-role-badge role-${user.role?.toLowerCase()}`}>
                    {user.role}
                  </span>
                </div>
                <Settings size={13} style={{ color: 'var(--text-muted)', marginLeft: 2 }} />
              </Link>

              <button onClick={handleLogout} className="btn-logout" title="Đăng xuất khỏi hệ thống">
                <LogOut size={14} />
                <span>Đăng xuất</span>
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn-secondary nav-btn">
                <LogIn size={15} />
                <span>Đăng Nhập</span>
              </Link>
              <Link to="/register" className="btn-primary nav-btn">
                <UserPlus size={15} />
                <span>Đăng Ký</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
