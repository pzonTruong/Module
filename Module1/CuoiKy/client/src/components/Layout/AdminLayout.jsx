import { Layout, Menu, Avatar, Dropdown, Space, Typography } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined, TeamOutlined, BookOutlined, UserOutlined,
  DollarOutlined, BellOutlined, BarChartOutlined, SafetyOutlined,
  FileTextOutlined, CustomerServiceOutlined, LogoutOutlined,
  HomeOutlined, CheckCircleOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';

const { Sider, Content, Header } = Layout;

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { key: '/admin/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
    {
      key: 'providers', icon: <TeamOutlined />, label: 'Quản lý NCC',
      children: [
        { key: '/admin/providers', label: 'Danh sách NCC' },
        { key: '/admin/providers/pending', label: 'Duyệt NCC mới' },
      ],
    },
    {
      key: 'courses', icon: <BookOutlined />, label: 'Quản lý khoá học',
      children: [
        { key: '/admin/courses', label: 'Danh sách khoá học' },
        { key: '/admin/courses/pending', label: 'Duyệt khoá học' },
      ],
    },
    { key: '/admin/customers', icon: <UserOutlined />, label: 'Khách hàng' },
    { key: '/admin/payments', icon: <DollarOutlined />, label: 'Thanh toán' },
    { key: '/admin/reports', icon: <BarChartOutlined />, label: 'Báo cáo tổng quan' },
    { key: '/admin/financial', icon: <DollarOutlined />, label: 'Tài chính' },
    { key: '/admin/notifications', icon: <BellOutlined />, label: 'Thông báo' },
    { key: '/admin/support', icon: <CustomerServiceOutlined />, label: 'Hỗ trợ' },
    { key: '/admin/content', icon: <FileTextOutlined />, label: 'Nội dung' },
    { key: '/admin/access', icon: <SafetyOutlined />, label: 'Quyền truy cập' },
  ];

  const userMenuItems = [
    { key: 'home', icon: <HomeOutlined />, label: 'Trang chủ' },
    { type: 'divider' },
    { key: 'logout', icon: <LogoutOutlined />, label: 'Đăng xuất', danger: true },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={260} style={{
        background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
        overflow: 'auto', height: '100vh', position: 'fixed', left: 0, top: 0, bottom: 0,
      }}>
        <div style={{
          padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <BookOutlined style={{ fontSize: 24, color: '#667eea' }} />
          <span style={{ color: '#fff', fontSize: 18, fontWeight: 700 }}>
            Edu<span style={{ color: '#667eea' }}>Press</span>
            <span style={{ fontSize: 11, color: '#999', display: 'block', fontWeight: 400 }}>Admin Panel</span>
          </span>
        </div>
        <Menu
          mode="inline"
          theme="dark"
          selectedKeys={[location.pathname]}
          style={{ background: 'transparent', borderRight: 'none', marginTop: 8 }}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>
      <Layout style={{ marginLeft: 260 }}>
        <Header style={{
          background: '#fff', padding: '0 32px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: '0 1px 4px rgba(0,0,0,0.08)', position: 'sticky', top: 0, zIndex: 10,
        }}>
          <Typography.Title level={4} style={{ margin: 0, color: '#1a1a2e' }}>
            {menuItems.find(i => i.key === location.pathname)?.label ||
             menuItems.flatMap(i => i.children || []).find(i => i.key === location.pathname)?.label ||
             'Admin'}
          </Typography.Title>
          <Dropdown menu={{
            items: userMenuItems,
            onClick: ({ key }) => {
              if (key === 'logout') { logout(); navigate('/'); }
              else if (key === 'home') navigate('/');
            },
          }}>
            <Space style={{ cursor: 'pointer' }}>
              <Avatar style={{ backgroundColor: '#667eea' }} icon={<UserOutlined />} />
              <span>{user?.name}</span>
            </Space>
          </Dropdown>
        </Header>
        <Content style={{ margin: 24, padding: 24, background: '#fff', borderRadius: 12, minHeight: 360 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
