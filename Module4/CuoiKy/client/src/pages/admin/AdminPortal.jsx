import React, { useState, useEffect } from 'react';
import {
  Users,
  CreditCard,
  Layers,
  TrendingUp,
  FileText,
  Bell,
  HelpCircle,
  ShieldAlert,
  Key,
  DollarSign,
  Percent,
  Gift,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  XCircle,
  Download,
  Send,
  RefreshCw,
  Zap,
  Sliders,
  Activity,
  AlertTriangle,
  Lock,
  Globe2,
  X,
  MessageSquare,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './admin.css';

const navTabs = [
  { id: 'FINANCE', label: 'Tài Chính & Tổng Quan', icon: DollarSign, code: 'AD-ADM10' },
  { id: 'USERS', label: 'Quản Lý Người Dùng', icon: Users, code: 'AD-ADM01' },
  { id: 'TRANSACTIONS', label: 'Kiểm Duyệt Giao Dịch', icon: CreditCard, code: 'AD-ADM02' },
  { id: 'ASSETS', label: 'Quản Lý Tài Sản Sàn', icon: Layers, code: 'AD-ADM03' },
  { id: 'PAIRS', label: 'Cặp Tiền Giao Dịch', icon: TrendingUp, code: 'AD-ADM04' },
  { id: 'REPORTS', label: 'Báo Cáo & Thống Kê', icon: FileText, code: 'AD-ADM05' },
  { id: 'NOTIFICATIONS', label: 'Phát Thông Báo', icon: Bell, code: 'AD-ADM06' },
  { id: 'SUPPORT', label: 'Quản Lý Hỗ Trợ', icon: HelpCircle, code: 'AD-ADM07' },
  { id: 'SECURITY', label: 'Bảo Mật & Nhật Ký', icon: ShieldAlert, code: 'AD-ADM08' },
  { id: 'API_KEYS', label: 'Quản Lý API Key', icon: Key, code: 'AD-ADM09' },
  { id: 'FEES', label: 'Cấu Hình Biểu Phí', icon: Percent, code: 'AD-ADM11' },
  { id: 'PROMOTIONS', label: 'Quản Lý Khuyến Mãi', icon: Gift, code: 'AD-ADM12' },
];

const AdminPortal = () => {
  const [activeTab, setActiveTab] = useState('FINANCE');
  const [loading, setLoading] = useState(false);

  // Data States for all 12 modules
  const [reportsData, setReportsData] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [txData, setTxData] = useState({ orders: [], payments: [] });
  const [assetsData, setAssetsData] = useState(null);
  const [pairsList, setPairsList] = useState([]);
  const [notifList, setNotifList] = useState([]);
  const [supportTickets, setSupportTickets] = useState([]);
  const [securityData, setSecurityData] = useState({ config: null, auditLogs: [] });
  const [apiKeysList, setApiKeysList] = useState([]);
  const [promotionsList, setPromotionsList] = useState([]);

  // Modals & Forms
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUser, setNewUser] = useState({ fullname: '', email: '', password: '', role: 'Viewer', phone: '' });

  const [showAddPairModal, setShowAddPairModal] = useState(false);
  const [newPair, setNewPair] = useState({ symbol: '', name: '', currentPrice: '', category: 'Layer 1', description: '' });

  const [showAddPromoModal, setShowAddPromoModal] = useState(false);
  const [newPromo, setNewPromo] = useState({ title: '', code: '', discountPercent: 50, rewardAmount: 0, rewardSymbol: 'USDT', expiryDays: 30 });

  const [showAddKeyModal, setShowAddKeyModal] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');

  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMsg, setBroadcastMsg] = useState('');
  const [broadcastType, setBroadcastType] = useState('INFO');
  const [broadcastRole, setBroadcastRole] = useState('ALL');

  const [adminReplyText, setAdminReplyText] = useState('');
  const [selectedTicketId, setSelectedTicketId] = useState(null);

  // Load active tab data
  const loadTabData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'FINANCE' || activeTab === 'REPORTS') {
        const res = await api.get('/admin/reports');
        if (res.data.success) setReportsData(res.data.data);
      } else if (activeTab === 'USERS') {
        const res = await api.get('/admin/users');
        if (res.data.success) setUsersList(res.data.data);
      } else if (activeTab === 'TRANSACTIONS') {
        const res = await api.get('/admin/transactions');
        if (res.data.success) setTxData(res.data.data);
      } else if (activeTab === 'ASSETS') {
        const res = await api.get('/admin/assets');
        if (res.data.success) setAssetsData(res.data.data);
      } else if (activeTab === 'PAIRS') {
        const res = await api.get('/admin/pairs');
        if (res.data.success) setPairsList(res.data.data);
      } else if (activeTab === 'NOTIFICATIONS') {
        const res = await api.get('/admin/notifications');
        if (res.data.success) setNotifList(res.data.data);
      } else if (activeTab === 'SUPPORT') {
        const res = await api.get('/admin/support');
        if (res.data.success) setSupportTickets(res.data.data);
      } else if (activeTab === 'SECURITY' || activeTab === 'FEES') {
        const res = await api.get('/admin/config');
        if (res.data.success) setSecurityData(res.data.data);
      } else if (activeTab === 'API_KEYS') {
        const res = await api.get('/admin/api-keys');
        if (res.data.success) setApiKeysList(res.data.data);
      } else if (activeTab === 'PROMOTIONS') {
        const res = await api.get('/promotions');
        if (res.data.success) setPromotionsList(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTabData();
  }, [activeTab]);

  // AD-ADM01: Create User
  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/admin/users', newUser);
      if (res.data.success) {
        toast.success(res.data.message);
        setShowAddUserModal(false);
        setNewUser({ fullname: '', email: '', password: '', role: 'Viewer', phone: '' });
        loadTabData();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi tạo user');
    }
  };

  // AD-ADM01: Delete User
  const handleDeleteUser = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa tài khoản này?')) return;
    try {
      const res = await api.delete(`/admin/users/${id}`);
      if (res.data.success) {
        toast.success(res.data.message);
        loadTabData();
      }
    } catch (err) {
      toast.error('Lỗi khi xóa người dùng');
    }
  };

  // AD-ADM02: Approve / Reject Payment
  const handleApprovePayment = async (id) => {
    try {
      const res = await api.patch(`/admin/transactions/${id}/approve`);
      if (res.data.success) {
        toast.success(res.data.message);
        loadTabData();
      }
    } catch (err) {
      toast.error('Lỗi phê duyệt');
    }
  };

  const handleRejectPayment = async (id) => {
    try {
      const res = await api.patch(`/admin/transactions/${id}/reject`);
      if (res.data.success) {
        toast.success(res.data.message);
        loadTabData();
      }
    } catch (err) {
      toast.error('Lỗi từ chối');
    }
  };

  // AD-ADM04: Create Trading Pair
  const handleCreatePair = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/admin/pairs', newPair);
      if (res.data.success) {
        toast.success(res.data.message);
        setShowAddPairModal(false);
        setNewPair({ symbol: '', name: '', currentPrice: '', category: 'Layer 1', description: '' });
        loadTabData();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi tạo cặp tiền');
    }
  };

  // AD-ADM04: Delete Trading Pair
  const handleDeletePair = async (id) => {
    if (!window.confirm('Bạn có chắc muốn hủy niêm yết cặp tiền này?')) return;
    try {
      const res = await api.delete(`/admin/pairs/${id}`);
      if (res.data.success) {
        toast.success(res.data.message);
        loadTabData();
      }
    } catch (err) {
      toast.error('Lỗi xóa cặp tiền');
    }
  };

  // AD-ADM06: Broadcast Notification
  const handleBroadcast = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/admin/notifications', {
        title: broadcastTitle,
        message: broadcastMsg,
        type: broadcastType,
        targetRole: broadcastRole,
      });
      if (res.data.success) {
        toast.success(res.data.message);
        setBroadcastTitle('');
        setBroadcastMsg('');
        loadTabData();
      }
    } catch (err) {
      toast.error('Lỗi phát thông báo');
    }
  };

  // AD-ADM07: Admin Reply Ticket
  const handleReplyTicket = async (ticketId) => {
    if (!adminReplyText.trim()) return;
    try {
      const res = await api.post(`/admin/support/${ticketId}/reply`, {
        message: adminReplyText,
      });
      if (res.data.success) {
        toast.success(res.data.message);
        setAdminReplyText('');
        setSelectedTicketId(null);
        loadTabData();
      }
    } catch (err) {
      toast.error('Lỗi gửi phản hồi');
    }
  };

  // AD-ADM08 & AD-ADM11: Update Fees / Security Config
  const handleUpdateConfig = async (updatedFields) => {
    try {
      const res = await api.put('/admin/config', updatedFields);
      if (res.data.success) {
        toast.success(res.data.message);
        loadTabData();
      }
    } catch (err) {
      toast.error('Lỗi cập nhật cấu hình');
    }
  };

  // AD-ADM09: Create ApiKey
  const handleCreateApiKey = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/admin/api-keys', { keyName: newKeyName });
      if (res.data.success) {
        toast.success(res.data.message);
        setShowAddKeyModal(false);
        setNewKeyName('');
        loadTabData();
      }
    } catch (err) {
      toast.error('Lỗi tạo API Key');
    }
  };

  const handleRevokeKey = async (id) => {
    if (!window.confirm('Bạn có chắc muốn thu hồi khóa API này?')) return;
    try {
      const res = await api.delete(`/admin/api-keys/${id}`);
      if (res.data.success) {
        toast.success(res.data.message);
        loadTabData();
      }
    } catch (err) {
      toast.error('Lỗi thu hồi API Key');
    }
  };

  // AD-ADM12: Create Promotion
  const handleCreatePromo = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/admin/promotions', newPromo);
      if (res.data.success) {
        toast.success(res.data.message);
        setShowAddPromoModal(false);
        setNewPromo({ title: '', code: '', discountPercent: 50, rewardAmount: 0, rewardSymbol: 'USDT', expiryDays: 30 });
        loadTabData();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi tạo voucher');
    }
  };

  const handleDeletePromo = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa khuyến mãi này?')) return;
    try {
      const res = await api.delete(`/admin/promotions/${id}`);
      if (res.data.success) {
        toast.success(res.data.message);
        loadTabData();
      }
    } catch (err) {
      toast.error('Lỗi xóa khuyến mãi');
    }
  };

  // AD-ADM05: Export Report
  const handleExportData = () => {
    const jsonStr = JSON.stringify(reportsData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CryptoPlanet_Report_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    toast.success('Đã xuất file báo cáo tài chính thành công!');
  };

  return (
    <div className="admin-portal">
      {/* Top Header */}
      <div className="admin-header">
        <div>
          <div className="admin-badge-gold">
            <ShieldAlert size={14} />
            <span>ADMIN PORTAL • QUẢN TRỊ VIÊN HỆ THỐNG</span>
          </div>
          <h1 className="page-title" style={{ marginTop: 6 }}>
            Trung Tâm Điều Hành & Quản Trị Sàn Giao Dịch
          </h1>
          <p className="page-subtitle">
            Kiểm soát toàn diện người dùng, thanh khoản, tài sản ví, an ninh bảo mật và biểu phí tài chính
          </p>
        </div>

        <button onClick={loadTabData} className="btn-secondary">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          <span>Làm mới dữ liệu</span>
        </button>
      </div>

      {/* 12-Module Navigation Tabs Bar */}
      <div className="admin-nav-bar">
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`admin-nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
              <span style={{ fontSize: '0.7rem', opacity: 0.6 }}>({tab.code})</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* MODULE 1 & 10: FINANCE & DASHBOARD OVERVIEW (AD-ADM10) */}
      {/* ========================================================================= */}
      {activeTab === 'FINANCE' && reportsData && (
        <div>
          <div className="admin-stats-grid">
            <div className="glass-card admin-stat-card">
              <div className="overview-icon icon-gold">
                <DollarSign size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tổng Doanh Thu Sàn</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--accent-gold)' }}>
                  ${reportsData.totalPlatformRevenue?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            </div>

            <div className="glass-card admin-stat-card">
              <div className="overview-icon icon-green">
                <TrendingUp size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lợi Nhuận Ròng (Net Profit)</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}>
                  ${reportsData.netProfit?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            </div>

            <div className="glass-card admin-stat-card">
              <div className="overview-icon icon-blue">
                <Activity size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Khối Lượng GD Khớp Lệnh</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#fff' }}>
                  ${reportsData.totalTradingVolume?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            </div>

            <div className="glass-card admin-stat-card">
              <div className="overview-icon icon-purple">
                <Users size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tổng Tài Khoản Thành Viên</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>
                  {reportsData.usersCount} Users
                </div>
              </div>
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="glass-card admin-card">
            <div className="admin-card-header">
              <div className="admin-card-title">
                <TrendingUp size={18} className="text-cyan" /> Biểu Đồ Doanh Thu & Khối Lượng Giao Dịch
              </div>
            </div>

            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={reportsData.monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip contentStyle={{ background: '#0e131f', borderRadius: 8 }} />
                  <Bar dataKey="volume" fill="rgba(0, 242, 254, 0.4)" name="Khối lượng ($)" />
                  <Bar dataKey="revenue" fill="#ffb800" name="Doanh thu phí ($)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODULE 2: USER MANAGEMENT (AD-ADM01) */}
      {/* ========================================================================= */}
      {activeTab === 'USERS' && (
        <div className="glass-card admin-card">
          <div className="admin-card-header">
            <div className="admin-card-title">
              <Users size={18} className="text-cyan" /> Danh Sách Người Dùng ({usersList.length})
            </div>
            <button className="btn-primary" onClick={() => setShowAddUserModal(true)}>
              <Plus size={16} />
              <span>Thêm Người Dùng Mới</span>
            </button>
          </div>

          <div className="crypto-table-container">
            <table className="crypto-table">
              <thead>
                <tr>
                  <th>Họ Tên</th>
                  <th>Email</th>
                  <th>Số Điện Thoại</th>
                  <th>Vai Trò (Role)</th>
                  <th>Bảo Mật 2FA</th>
                  <th>Ngày Đăng Ký</th>
                  <th style={{ textAlign: 'center' }}>Thao Tác</th>
                </tr>
              </thead>
              <tbody>
                {usersList.map((u) => (
                  <tr key={u._id}>
                    <td style={{ fontWeight: 700, color: '#fff' }}>{u.fullname}</td>
                    <td>{u.email}</td>
                    <td>{u.phone || 'Chưa cập nhật'}</td>
                    <td>
                      <span className={`user-role-badge role-${u.role?.toLowerCase()}`}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      <span style={{ color: u.twoFactorEnabled ? 'var(--accent-green)' : 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600 }}>
                        {u.twoFactorEnabled ? 'Đã bật' : 'Chưa bật'}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      {new Date(u.createdAt).toLocaleDateString('vi-VN')}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        className="btn-danger"
                        onClick={() => handleDeleteUser(u._id)}
                        title="Xóa tài khoản"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODULE 3: TRANSACTION AUDIT & APPROVAL (AD-ADM02) */}
      {/* ========================================================================= */}
      {activeTab === 'TRANSACTIONS' && (
        <div className="glass-card admin-card">
          <div className="admin-card-header">
            <div className="admin-card-title">
              <CreditCard size={18} className="text-cyan" /> Kiểm Duyệt Giao Dịch Thanh Toán & Lệnh Sàn
            </div>
          </div>

          <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 12, color: 'var(--accent-gold)' }}>
            Giao Dịch Nạp / Rút Tiền ({txData.payments?.length})
          </h4>

          <div className="crypto-table-container" style={{ marginBottom: 30 }}>
            <table className="crypto-table">
              <thead>
                <tr>
                  <th>Mã GD</th>
                  <th>Người Dùng</th>
                  <th>Loại</th>
                  <th>Phương Thức</th>
                  <th>Số Tiền</th>
                  <th>Trạng Thái</th>
                  <th style={{ textAlign: 'center' }}>Kiểm Duyệt</th>
                </tr>
              </thead>
              <tbody>
                {txData.payments?.map((tx) => (
                  <tr key={tx._id}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                      {tx.txCode}
                    </td>
                    <td>
                      <div>{tx.user?.fullname}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{tx.user?.email}</div>
                    </td>
                    <td>
                      <span className={`type-badge type-${tx.type === 'DEPOSIT' ? 'BUY' : 'SELL'}`}>
                        {tx.type === 'DEPOSIT' ? 'Nạp tiền' : 'Rút tiền'}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>{tx.method}</td>
                    <td className="price-cell">${tx.amount?.toLocaleString()} USDT</td>
                    <td>
                      <span className={`status-badge-order status-${tx.status}`}>
                        {tx.status === 'SUCCESS' ? 'Thành công' : tx.status === 'PROCESSING' ? 'Đang duyệt' : 'Từ chối'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                        <button
                          className="btn-primary"
                          style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                          onClick={() => handleApprovePayment(tx._id)}
                          title="Duyệt giao dịch"
                        >
                          <CheckCircle size={12} /> Duyệt
                        </button>
                        <button
                          className="btn-danger"
                          style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                          onClick={() => handleRejectPayment(tx._id)}
                          title="Từ chối giao dịch"
                        >
                          <XCircle size={12} /> Từ chối
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODULE 4: PLATFORM ASSETS (AD-ADM03) */}
      {/* ========================================================================= */}
      {activeTab === 'ASSETS' && assetsData && (
        <div className="glass-card admin-card">
          <div className="admin-card-header">
            <div className="admin-card-title">
              <Layers size={18} className="text-cyan" /> Kiểm Soát Tài Sản & Quỹ Dự Trữ Sàn
            </div>
          </div>

          <div className="admin-stats-grid" style={{ marginBottom: 20 }}>
            <div className="glass-card admin-stat-card">
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tổng Giá Trị Quỹ Dự Trữ Sàn</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}>
                  ${assetsData.totalReserveValueUsd?.toLocaleString()} USD
                </div>
              </div>
            </div>

            <div className="glass-card admin-stat-card">
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tổng USDT Thành Viên Nắm Giữ</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>
                  ${assetsData.totalCirculatingUsdt?.toLocaleString()} USDT
                </div>
              </div>
            </div>
          </div>

          <div className="crypto-table-container">
            <table className="crypto-table">
              <thead>
                <tr>
                  <th>Đồng Tiền</th>
                  <th>Giá Hiện Tại</th>
                  <th>Tổng Lượng Thành Viên Giữ</th>
                  <th>Tổng Giá Trị (USD)</th>
                  <th>Quỹ Dự Trữ Hot Wallet Sàn</th>
                </tr>
              </thead>
              <tbody>
                {assetsData.assetSummary?.map((coin) => (
                  <tr key={coin.symbol}>
                    <td>
                      <div className="coin-cell">
                        <img src={coin.icon} alt={coin.name} className="coin-icon" />
                        <div>
                          <div className="coin-name">{coin.name}</div>
                          <div className="coin-symbol">{coin.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="price-cell">${coin.currentPrice?.toLocaleString()}</td>
                    <td className="num-cell">{coin.userHoldings} {coin.symbol}</td>
                    <td className="price-cell" style={{ color: '#fff' }}>${coin.totalValueUsd?.toLocaleString()}</td>
                    <td className="num-cell" style={{ color: 'var(--accent-green)', fontWeight: 700 }}>
                      {coin.hotWalletReserve} {coin.symbol} (125% Safe)
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODULE 5: TRADING PAIR MANAGEMENT (AD-ADM04) */}
      {/* ========================================================================= */}
      {activeTab === 'PAIRS' && (
        <div className="glass-card admin-card">
          <div className="admin-card-header">
            <div className="admin-card-title">
              <TrendingUp size={18} className="text-cyan" /> Quản Lý Cặp Tiền Giao Dịch ({pairsList.length})
            </div>
            <button className="btn-primary" onClick={() => setShowAddPairModal(true)}>
              <Plus size={16} />
              <span>Niêm Yết Cặp Coin Mới</span>
            </button>
          </div>

          <div className="crypto-table-container">
            <table className="crypto-table">
              <thead>
                <tr>
                  <th>Cặp Giao Dịch</th>
                  <th>Danh Mục</th>
                  <th>Giá Hiện Tại ($)</th>
                  <th>Đỉnh / Đáy 24h</th>
                  <th>Khối Lượng 24h</th>
                  <th style={{ textAlign: 'center' }}>Thao Tác</th>
                </tr>
              </thead>
              <tbody>
                {pairsList.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="coin-cell">
                        <img src={p.icon} alt={p.name} className="coin-icon" />
                        <div>
                          <span className="coin-name">{p.name}</span>
                          <span className="coin-symbol"> ({p.symbol}/USDT)</span>
                        </div>
                      </div>
                    </td>
                    <td><span className="coin-cat-tag">{p.category}</span></td>
                    <td className="price-cell">${p.currentPrice?.toLocaleString()}</td>
                    <td className="num-cell">${p.high24h?.toLocaleString()} / ${p.low24h?.toLocaleString()}</td>
                    <td className="num-cell">${p.volume24h?.toLocaleString()}</td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        className="btn-danger"
                        onClick={() => handleDeletePair(p._id)}
                        title="Hủy niêm yết cặp"
                      >
                        <Trash2 size={14} /> Hủy Niêm Yết
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODULE 6: REPORTS & EXPORT (AD-ADM05) */}
      {/* ========================================================================= */}
      {activeTab === 'REPORTS' && reportsData && (
        <div className="glass-card admin-card">
          <div className="admin-card-header">
            <div className="admin-card-title">
              <FileText size={18} className="text-cyan" /> Báo Cáo Hoạt Động & Xuất Dữ Liệu
            </div>
            <button className="btn-primary" onClick={handleExportData}>
              <Download size={16} />
              <span>Xuất Báo Cáo JSON / CSV</span>
            </button>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 20 }}>
            Hệ thống cung cấp báo cáo hợp nhất tài chính, phí giao dịch, tổng tài sản các ví và biến động nạp rút tiền.
          </p>

          <div style={{ background: '#090d16', padding: 20, borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
            <pre>{JSON.stringify(reportsData, null, 2)}</pre>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODULE 7: SYSTEM NOTIFICATION BROADCAST (AD-ADM06) */}
      {/* ========================================================================= */}
      {activeTab === 'NOTIFICATIONS' && (
        <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: 24 }}>
          <div className="glass-card admin-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 16 }}>
              <Send size={18} className="text-cyan" style={{ display: 'inline', marginRight: 6 }} />
              Tạo Thông Báo Phát Sóng
            </h3>

            <form onSubmit={handleBroadcast} className="auth-form">
              <div className="form-group">
                <label>Tiêu đề thông báo</label>
                <input
                  type="text"
                  placeholder="Ví dụ: Bảo trì hệ thống, Khuyến mãi..."
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Loại thông báo</label>
                <select value={broadcastType} onChange={(e) => setBroadcastType(e.target.value)}>
                  <option value="INFO">Thông tin (Info)</option>
                  <option value="MAINTENANCE">Bảo trì (Maintenance)</option>
                  <option value="PROMOTION">Khuyến mãi (Promotion)</option>
                  <option value="WARNING">Cảnh báo (Warning)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Đối tượng nhận</label>
                <select value={broadcastRole} onChange={(e) => setBroadcastRole(e.target.value)}>
                  <option value="ALL">Tất cả người dùng (All)</option>
                  <option value="Trader">Chỉ Trader (Người giao dịch)</option>
                  <option value="Viewer">Chỉ Viewer (Người xem)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Nội dung chi tiết</label>
                <textarea
                  rows={4}
                  placeholder="Nội dung thông báo gửi tới người dùng..."
                  value={broadcastMsg}
                  onChange={(e) => setBroadcastMsg(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: 8 }}>
                <Send size={16} />
                <span>Phát Sóng Thông Báo Ngay</span>
              </button>
            </form>
          </div>

          <div className="glass-card admin-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 16 }}>
              Lịch Sử Thông Báo Đã Gửi ({notifList.length})
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {notifList.map((n) => (
                <div key={n._id} className="glass-card" style={{ padding: 16, borderLeft: '4px solid var(--accent-cyan)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontWeight: 700, color: '#fff' }}>{n.title}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {new Date(n.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{n.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODULE 8: SUPPORT MANAGEMENT (AD-ADM07) */}
      {/* ========================================================================= */}
      {activeTab === 'SUPPORT' && (
        <div className="glass-card admin-card">
          <div className="admin-card-header">
            <div className="admin-card-title">
              <HelpCircle size={18} className="text-cyan" /> Quản Lý & Phản Hồi Phiếu Hỗ Trợ ({supportTickets.length})
            </div>
          </div>

          <div className="crypto-table-container">
            <table className="crypto-table">
              <thead>
                <tr>
                  <th>Mã Phiếu</th>
                  <th>Người Gửi</th>
                  <th>Tiêu Đề</th>
                  <th>Danh Mục</th>
                  <th>Ưu Tiên</th>
                  <th>Trạng Thái</th>
                  <th style={{ textAlign: 'center' }}>Phản Hồi</th>
                </tr>
              </thead>
              <tbody>
                {supportTickets.map((t) => (
                  <tr key={t._id}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-cyan)' }}>{t.ticketCode}</td>
                    <td>
                      <div>{t.userName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.userEmail}</div>
                    </td>
                    <td style={{ fontWeight: 600 }}>{t.subject}</td>
                    <td><span className="coin-cat-tag">{t.category}</span></td>
                    <td><span className={`priority-tag priority-${t.priority}`}>{t.priority}</span></td>
                    <td>
                      <span className={`ticket-status-badge status-${t.status}`}>
                        {t.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        className="btn-secondary"
                        style={{ padding: '4px 10px', fontSize: '0.8rem' }}
                        onClick={() => setSelectedTicketId(selectedTicketId === t._id ? null : t._id)}
                      >
                        {selectedTicketId === t._id ? 'Đóng' : 'Xử lý'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quick Reply Form */}
          {selectedTicketId && (
            <div style={{ marginTop: 20, padding: 18, background: '#090d16', borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 8, color: '#fff', display: 'flex', alignItems: 'center', gap: 6 }}>
                <MessageSquare size={16} className="text-cyan" />
                <span>Trả Lời & Giải Quyết Phiếu Hỗ Trợ</span>
              </h4>
              <textarea
                rows={3}
                placeholder="Nhập nội dung phản hồi chính thức từ ban quản trị..."
                value={adminReplyText}
                onChange={(e) => setAdminReplyText(e.target.value)}
                style={{ width: '100%', marginBottom: 10 }}
              />
              <button className="btn-primary" onClick={() => handleReplyTicket(selectedTicketId)}>
                <Send size={14} /> Gửi Phản Hồi & Đóng Phiếu (Resolve)
              </button>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODULE 9: SECURITY & AUDIT LOGS (AD-ADM08) */}
      {/* ========================================================================= */}
      {activeTab === 'SECURITY' && securityData && (
        <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: 24 }}>
          {/* Security Controls */}
          <div className="glass-card admin-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 16 }}>
              <Lock size={18} className="text-cyan" style={{ display: 'inline', marginRight: 6 }} />
              Cài Đặt An Ninh Hệ Thống
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="two-fa-box">
                <div>
                  <div style={{ fontWeight: 700, color: '#fff' }}>Chế Độ Bảo Trì (Maintenance)</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Tạm dừng giao dịch toàn sàn</div>
                </div>
                <button
                  className={securityData.config?.maintenanceMode ? 'btn-danger' : 'btn-secondary'}
                  onClick={() => handleUpdateConfig({ maintenanceMode: !securityData.config?.maintenanceMode })}
                >
                  {securityData.config?.maintenanceMode ? 'Đang BẬT' : 'Đang TẮT'}
                </button>
              </div>

              <div className="two-fa-box">
                <div>
                  <div style={{ fontWeight: 700, color: '#fff' }}>Bắt Buộc 2FA Khi Rút Tiền</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Tăng cường an toàn dòng tiền</div>
                </div>
                <button
                  className={securityData.config?.require2FAForWithdraw ? 'btn-primary' : 'btn-secondary'}
                  onClick={() => handleUpdateConfig({ require2FAForWithdraw: !securityData.config?.require2FAForWithdraw })}
                >
                  {securityData.config?.require2FAForWithdraw ? 'Bắt buộc' : 'Không bắt buộc'}
                </button>
              </div>
            </div>
          </div>

          {/* Audit Logs Table */}
          <div className="glass-card admin-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 16 }}>
              Nhật Ký Kiểm Toán (Audit Logs) ({securityData.auditLogs?.length})
            </h3>

            <div className="crypto-table-container">
              <table className="crypto-table">
                <thead>
                  <tr>
                    <th>Hành Động</th>
                    <th>Admin</th>
                    <th>Mục Tiêu</th>
                    <th>Chi Tiết</th>
                    <th>Thời Gian</th>
                  </tr>
                </thead>
                <tbody>
                  {securityData.auditLogs?.map((log) => (
                    <tr key={log._id}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-gold)' }}>
                        {log.action}
                      </td>
                      <td>{log.adminEmail}</td>
                      <td>{log.target}</td>
                      <td style={{ fontSize: '0.85rem' }}>{log.details}</td>
                      <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {new Date(log.createdAt).toLocaleTimeString('vi-VN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODULE 10: API KEYS MANAGEMENT (AD-ADM09) */}
      {/* ========================================================================= */}
      {activeTab === 'API_KEYS' && (
        <div className="glass-card admin-card">
          <div className="admin-card-header">
            <div className="admin-card-title">
              <Key size={18} className="text-cyan" /> Quản Lý Khóa API Nhà Phát Triển ({apiKeysList.length})
            </div>
            <button className="btn-primary" onClick={() => setShowAddKeyModal(true)}>
              <Plus size={16} />
              <span>Tạo API Key Mới</span>
            </button>
          </div>

          <div className="crypto-table-container">
            <table className="crypto-table">
              <thead>
                <tr>
                  <th>Tên Ứng Dụng</th>
                  <th>Public API Key</th>
                  <th>Quyền Hạn</th>
                  <th>Giới Hạn Tốc Độ</th>
                  <th>Trạng Thái</th>
                  <th style={{ textAlign: 'center' }}>Thao Tác</th>
                </tr>
              </thead>
              <tbody>
                {apiKeysList.map((k) => (
                  <tr key={k._id}>
                    <td style={{ fontWeight: 700, color: '#fff' }}>{k.keyName}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>{k.publicKey}</td>
                    <td>
                      {k.permissions?.map((p) => (
                        <span key={p} className="coin-cat-tag" style={{ marginRight: 4 }}>{p}</span>
                      ))}
                    </td>
                    <td className="num-cell">{k.rateLimitPerMin} req/min</td>
                    <td>
                      <span className={`status-badge-order status-${k.status === 'ACTIVE' ? 'COMPLETED' : 'CANCELLED'}`}>
                        {k.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      {k.status === 'ACTIVE' && (
                        <button className="btn-danger" onClick={() => handleRevokeKey(k._id)}>
                          Thu Hồi
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODULE 11: FEE CONFIGURATION (AD-ADM11) */}
      {/* ========================================================================= */}
      {activeTab === 'FEES' && securityData.config && (
        <div className="glass-card admin-card" style={{ maxWidth: 650 }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 18 }}>
            <Percent size={18} className="text-cyan" style={{ display: 'inline', marginRight: 6 }} />
            Thiết Lập & Cấu Hình Biểu Phí Sàn
          </h3>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleUpdateConfig({
                spotMakerFee: securityData.config.spotMakerFee,
                spotTakerFee: securityData.config.spotTakerFee,
                swapFee: securityData.config.swapFee,
                withdrawFeeUsdt: securityData.config.withdrawFeeUsdt,
              });
            }}
            className="auth-form"
          >
            <div className="form-group">
              <label>Phí Spot Maker (Ví dụ: 0.001 = 0.1%)</label>
              <input
                type="number"
                step="0.0001"
                value={securityData.config.spotMakerFee}
                onChange={(e) =>
                  setSecurityData({
                    ...securityData,
                    config: { ...securityData.config, spotMakerFee: e.target.value },
                  })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Phí Spot Taker (Ví dụ: 0.001 = 0.1%)</label>
              <input
                type="number"
                step="0.0001"
                value={securityData.config.spotTakerFee}
                onChange={(e) =>
                  setSecurityData({
                    ...securityData,
                    config: { ...securityData.config, spotTakerFee: e.target.value },
                  })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Phí Hoán Đổi (Swap Fee - Ví dụ: 0.0005 = 0.05%)</label>
              <input
                type="number"
                step="0.0001"
                value={securityData.config.swapFee}
                onChange={(e) =>
                  setSecurityData({
                    ...securityData,
                    config: { ...securityData.config, swapFee: e.target.value },
                  })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Phí Rút Tiền Cố Định ($ USDT)</label>
              <input
                type="number"
                step="0.1"
                value={securityData.config.withdrawFeeUsdt}
                onChange={(e) =>
                  setSecurityData({
                    ...securityData,
                    config: { ...securityData.config, withdrawFeeUsdt: e.target.value },
                  })
                }
                required
              />
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: 10 }}>
              <span>Lưu Cấu Hình Biểu Phí</span>
            </button>
          </form>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODULE 12: PROMOTIONS CRUD (AD-ADM12) */}
      {/* ========================================================================= */}
      {activeTab === 'PROMOTIONS' && (
        <div className="glass-card admin-card">
          <div className="admin-card-header">
            <div className="admin-card-title">
              <Gift size={18} className="text-cyan" /> Quản Lý Các Chương Trình Khuyến Mãi ({promotionsList.length})
            </div>
            <button className="btn-primary" onClick={() => setShowAddPromoModal(true)}>
              <Plus size={16} />
              <span>Tạo Voucher Mới</span>
            </button>
          </div>

          <div className="crypto-table-container">
            <table className="crypto-table">
              <thead>
                <tr>
                  <th>Mã Voucher</th>
                  <th>Tiêu Đề</th>
                  <th>Danh Mục</th>
                  <th>Giảm Phí (%)</th>
                  <th>Thưởng Trực Tiếp</th>
                  <th>Hạn Sử Dụng</th>
                  <th style={{ textAlign: 'center' }}>Thao Tác</th>
                </tr>
              </thead>
              <tbody>
                {promotionsList.map((p) => (
                  <tr key={p._id}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, color: 'var(--accent-gold)' }}>
                      {p.code}
                    </td>
                    <td style={{ fontWeight: 700, color: '#fff' }}>{p.title}</td>
                    <td><span className="coin-cat-tag">{p.category}</span></td>
                    <td className="num-cell">{p.discountPercent > 0 ? `${p.discountPercent}%` : '--'}</td>
                    <td className="price-cell">
                      {p.rewardAmount > 0 ? `+${p.rewardAmount} ${p.rewardSymbol}` : '--'}
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>{new Date(p.expiryDate).toLocaleDateString('vi-VN')}</td>
                    <td style={{ textAlign: 'center' }}>
                      <button className="btn-danger" onClick={() => handleDeletePromo(p._id)}>
                        <Trash2 size={14} /> Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ----------------- MODALS ----------------- */}
      {/* Modal Add User */}
      {showAddUserModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content">
            <div className="modal-header">
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>Tạo Người Dùng Mới</h3>
              <button className="btn-icon-close" onClick={() => setShowAddUserModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreateUser} className="auth-form">
              <div className="form-group">
                <label>Họ và Tên</label>
                <input
                  type="text"
                  value={newUser.fullname}
                  onChange={(e) => setNewUser({ ...newUser, fullname: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Mật khẩu</label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Vai trò (Role)</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                >
                  <option value="Viewer">Viewer (Người xem)</option>
                  <option value="Trader">Trader (Người giao dịch)</option>
                  <option value="Admin">Admin (Quản trị viên)</option>
                </select>
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: 8 }}>
                Xác Nhận Tạo
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Add Trading Pair */}
      {showAddPairModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content">
            <div className="modal-header">
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>Niêm Yết Cặp Tiền Mới</h3>
              <button className="btn-icon-close" onClick={() => setShowAddPairModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreatePair} className="auth-form">
              <div className="form-group">
                <label>Mã Ký Hiệu Coin (ví dụ: SUI, APT, POL)</label>
                <input
                  type="text"
                  value={newPair.symbol}
                  onChange={(e) => setNewPair({ ...newPair, symbol: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Tên Đồng Tiền</label>
                <input
                  type="text"
                  value={newPair.name}
                  onChange={(e) => setNewPair({ ...newPair, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Mức Giá Khởi Điểm ($ USD)</label>
                <input
                  type="number"
                  step="any"
                  value={newPair.currentPrice}
                  onChange={(e) => setNewPair({ ...newPair, currentPrice: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: 8 }}>
                Xác Nhận Niêm Yết
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Add Voucher */}
      {showAddPromoModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content">
            <div className="modal-header">
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>Tạo Voucher Khuyến Mãi Mới</h3>
              <button className="btn-icon-close" onClick={() => setShowAddPromoModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreatePromo} className="auth-form">
              <div className="form-group">
                <label>Mã Voucher (vd: VIP2026)</label>
                <input
                  type="text"
                  value={newPromo.code}
                  onChange={(e) => setNewPromo({ ...newPromo, code: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Tiêu Đề Ưu Đãi</label>
                <input
                  type="text"
                  value={newPromo.title}
                  onChange={(e) => setNewPromo({ ...newPromo, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phần Trăm Giảm Phí (%)</label>
                <input
                  type="number"
                  value={newPromo.discountPercent}
                  onChange={(e) => setNewPromo({ ...newPromo, discountPercent: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Thưởng Trực Tiếp ($ USDT)</label>
                <input
                  type="number"
                  value={newPromo.rewardAmount}
                  onChange={(e) => setNewPromo({ ...newPromo, rewardAmount: e.target.value })}
                />
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: 8 }}>
                Tạo Voucher
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Add API Key */}
      {showAddKeyModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content">
            <div className="modal-header">
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>Tạo Khóa API Mới</h3>
              <button className="btn-icon-close" onClick={() => setShowAddKeyModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreateApiKey} className="auth-form">
              <div className="form-group">
                <label>Tên Khóa API / Ứng Dụng</label>
                <input
                  type="text"
                  placeholder="Ví dụ: TradingBot_Nodejs"
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: 8 }}>
                Khởi Tạo Khóa
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPortal;
