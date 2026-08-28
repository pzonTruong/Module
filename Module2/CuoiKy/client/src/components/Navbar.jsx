import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, LifeBuoy, Shield, Car, LogIn, LogOut, UserPlus, Tag, CreditCard, ClipboardList, UserCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">MORENT</Link>

      <form className="nav-search" onSubmit={handleSearchSubmit}>
        <Search className="search-icon" size={20} />
        <input
          type="text"
          placeholder="Tìm kiếm xe theo tên, dòng xe hoặc địa điểm..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </form>

      <div className="nav-actions">
        {/* Role-specific nav links */}
        {user?.role === 'provider' && (
          <Link to="/provider" className="btn-outline" style={{ padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
            <Car size={15} /> Quản Lý Xe
          </Link>
        )}
        {user?.role === 'admin' && (
          <Link to="/admin" className="btn-outline" style={{ padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
            <Shield size={15} /> Admin Dashboard
          </Link>
        )}

        {/* Customer links */}
        {user?.role === 'customer' && (
          <>
            <Link to="/orders" className="btn-outline" style={{ padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
              <ClipboardList size={15} /> Đơn Hàng
            </Link>
            <Link to="/promotions" className="btn-outline" style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
              <Tag size={15} /> Ưu Đãi
            </Link>
            <Link to="/payments" className="btn-outline" style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
              <CreditCard size={15} /> Thanh Toán
            </Link>
          </>
        )}

        <Link to="/support" className="btn-outline" style={{ padding: '8px 12px' }} title="Hỗ trợ">
          <LifeBuoy size={17} />
        </Link>

        {/* User/Auth Section */}
        {user ? (
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowMenu(!showMenu)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <img src={user.avatar} alt="avatar" className="user-avatar" />
            </button>

            {showMenu && (
              <div style={{ position: 'absolute', right: 0, top: '52px', background: '#fff', border: '1px solid var(--border-solid)', borderRadius: '10px', padding: '8px', width: '210px', boxShadow: 'var(--shadow-md)', zIndex: 200 }}>
                <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-solid)', marginBottom: '4px' }}>
                  <div style={{ fontSize: '14px', fontWeight: '700' }}>{user.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{user.email}</div>
                  <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '10px', background: 'var(--primary-color)', color: '#fff', fontWeight: '700', marginTop: '4px', display: 'inline-block' }}>
                    {{ customer: 'Khách Hàng', provider: 'Nhà Cung Cấp', admin: 'Admin' }[user.role]}
                  </span>
                </div>

                <Link to="/account" onClick={() => setShowMenu(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 12px', borderRadius: '6px', fontSize: '14px', color: 'var(--text-dark)', fontWeight: '500' }}>
                  <UserCircle size={16} /> Tài Khoản Của Tôi
                </Link>

                {user.role === 'customer' && (
                  <Link to="/orders" onClick={() => setShowMenu(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 12px', borderRadius: '6px', fontSize: '14px', color: 'var(--text-dark)', fontWeight: '500' }}>
                    <ClipboardList size={16} /> Lịch Sử Đặt Xe
                  </Link>
                )}

                <button
                  onClick={() => { logout(); setShowMenu(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 12px', borderRadius: '6px', fontSize: '14px', color: 'var(--danger-color)', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left', marginTop: '4px' }}
                >
                  <LogOut size={16} /> Đăng Xuất
                </button>
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '8px' }}>
            <Link to="/login" className="btn-outline" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
              <LogIn size={15} /> Đăng Nhập
            </Link>
            <Link to="/register" className="btn-primary" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
              <UserPlus size={15} /> Đăng Ký
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
