import { Layout, Menu, Avatar, Dropdown, Space, Typography } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  BookOutlined, UserOutlined, DollarOutlined, TagOutlined,
  GiftOutlined, BarChartOutlined, LogoutOutlined, HomeOutlined,
  PercentageOutlined, FileTextOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';

const { Sider, Content, Header } = Layout;

const ProviderLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { key: '/provider/courses', icon: <BookOutlined />, label: 'Khoá học' },
    { key: '/provider/discounts', icon: <TagOutlined />, label: 'Mã giảm giá' },
    { key: '/provider/promotions', icon: <PercentageOutlined />, label: 'Chương trình ưu đãi' },
    { key: '/provider/gifts', icon: <GiftOutlined />, label: 'Quà tặng' },
    { key: '/provider/revenue', icon: <BarChartOutlined />, label: 'Doanh thu' },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={260} style={{
        background: 'linear-gradient(180deg, #0f3460 0%, #16213e 100%)',
        overflow: 'auto', height: '100vh', position: 'fixed', left: 0, top: 0, bottom: 0,
      }}>
        <div style={{
          padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <BookOutlined style={{ fontSize: 24, color: '#764ba2' }} />
          <span style={{ color: '#fff', fontSize: 18, fontWeight: 700 }}>
            Edu<span style={{ color: '#764ba2' }}>Press</span>
            <span style={{ fontSize: 11, color: '#999', display: 'block', fontWeight: 400 }}>Nhà cung cấp</span>
          </span>
        </div>
        <Menu
          mode="inline"
          theme="dark"
          selectedKeys={[location.pathname]}
          defaultOpenKeys={['courses']}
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
          <Typography.Title level={4} style={{ margin: 0 }}>
            {menuItems.find(i => i.key === location.pathname)?.label || 'Quản lý'}
          </Typography.Title>
          <Dropdown menu={{
            items: [
              { key: 'home', icon: <HomeOutlined />, label: 'Trang chủ' },
              { key: 'profile', icon: <UserOutlined />, label: 'Hồ sơ' },
              { type: 'divider' },
              { key: 'logout', icon: <LogoutOutlined />, label: 'Đăng xuất', danger: true },
            ],
            onClick: ({ key }) => {
              if (key === 'logout') { logout(); navigate('/'); }
              else if (key === 'home') navigate('/');
              else if (key === 'profile') navigate('/profile');
            },
          }}>
            <Space style={{ cursor: 'pointer' }}>
              <Avatar style={{ backgroundColor: '#764ba2' }} icon={<UserOutlined />} />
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

export default ProviderLayout;
