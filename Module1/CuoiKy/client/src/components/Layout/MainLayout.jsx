import { Layout, Menu, Dropdown, Badge, Avatar, Space, Button } from 'antd';
import { Outlet, useNavigate, Link } from 'react-router-dom';
import {
  HomeOutlined, BookOutlined, BellOutlined, UserOutlined,
  LogoutOutlined, LoginOutlined, UserAddOutlined, TeamOutlined, TrophyOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import { useState, useEffect } from 'react';
import { notificationApi } from '../../api';

const { Header, Content, Footer } = Layout;

const MainLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (user) {
      notificationApi.getNotifications()
        .then(res => setUnreadCount(res.data.unreadCount))
        .catch(() => {});
    }
  }, [user]);

  const userMenuItems = user ? [
    { key: 'profile', icon: <UserOutlined />, label: 'Hồ sơ cá nhân' },
    { key: 'my-courses', icon: <BookOutlined />, label: 'Khoá học của tôi' },
    { key: 'gameshow', icon: <TrophyOutlined />, label: 'Gameshow Quay Số' },
    { key: 'notifications', icon: <BellOutlined />, label: `Thông báo ${unreadCount > 0 ? `(${unreadCount})` : ''}` },
    ...(user.role === 'customer' ? [{ key: 'register-provider', icon: <TeamOutlined />, label: 'Đăng ký NCC' }] : []),
    ...(user.role === 'provider' ? [{ key: 'provider-dashboard', icon: <BookOutlined />, label: 'Quản lý NCC' }] : []),
    ...(user.role === 'admin' ? [{ key: 'admin-dashboard', icon: <BookOutlined />, label: 'Admin Panel' }] : []),
    { type: 'divider' },
    { key: 'logout', icon: <LogoutOutlined />, label: 'Đăng xuất', danger: true },
  ] : [];

  const handleUserMenu = ({ key }) => {
    if (key === 'logout') { logout(); navigate('/'); }
    else if (key === 'profile') navigate('/profile');
    else if (key === 'my-courses') navigate('/my-courses');
    else if (key === 'gameshow') navigate('/gameshow');
    else if (key === 'notifications') navigate('/notifications');
    else if (key === 'register-provider') navigate('/register-provider');
    else if (key === 'provider-dashboard') navigate('/provider/courses');
    else if (key === 'admin-dashboard') navigate('/admin/dashboard');
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        padding: '0 48px', position: 'sticky', top: 0, zIndex: 1000,
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <BookOutlined style={{ fontSize: 28, color: '#667eea' }} />
          <span style={{ color: '#fff', fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>
            Edu<span style={{ color: '#667eea' }}>Press</span>
          </span>
        </Link>

        <Menu
          mode="horizontal"
          theme="dark"
          style={{ flex: 1, justifyContent: 'center', background: 'transparent', borderBottom: 'none' }}
          items={[
            { key: '/', icon: <HomeOutlined />, label: 'Trang chủ' },
            { key: '/courses', icon: <BookOutlined />, label: 'Khoá học' },
            { key: '/gameshow', icon: <TrophyOutlined />, label: 'Gameshow' },
          ]}
          onClick={({ key }) => navigate(key)}
        />

        <Space size="middle">
          {user ? (
            <>
              <Badge count={unreadCount} size="small">
                <BellOutlined
                  style={{ fontSize: 20, color: '#fff', cursor: 'pointer' }}
                  onClick={() => navigate('/notifications')}
                />
              </Badge>
              <Dropdown menu={{ items: userMenuItems, onClick: handleUserMenu }} placement="bottomRight">
                <Space style={{ cursor: 'pointer', color: '#fff' }}>
                  <Avatar style={{ backgroundColor: '#667eea' }} icon={<UserOutlined />} />
                  <span>{user.name}</span>
                </Space>
              </Dropdown>
            </>
          ) : (
            <Space>
              <Button type="text" icon={<LoginOutlined />} onClick={() => navigate('/login')}
                style={{ color: '#fff' }}>
                Đăng nhập
              </Button>
              <Button type="primary" icon={<UserAddOutlined />} onClick={() => navigate('/register')}
                style={{ background: '#667eea', borderColor: '#667eea' }}>
                Đăng ký
              </Button>
            </Space>
          )}
        </Space>
      </Header>

      <Content style={{ padding: '0', background: '#f0f2f5', minHeight: 'calc(100vh - 134px)' }}>
        <Outlet />
      </Content>

      <Footer style={{
        textAlign: 'center', background: '#1a1a2e', color: '#999',
        padding: '24px 48px',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p style={{ margin: 0, fontSize: 14 }}>
            © {new Date().getFullYear()} <strong style={{ color: '#667eea' }}>EduPress</strong> — Nền tảng học trực tuyến hàng đầu
          </p>
        </div>
      </Footer>
    </Layout>
  );
};

export default MainLayout;
