import { useState, useEffect } from 'react';
import { Card, Row, Col, Typography, Statistic, Spin, Table, Tag } from 'antd';
import { UserOutlined, TeamOutlined, BookOutlined, DollarOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { reportApi } from '../../api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
const { Title } = Typography;

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { reportApi.getAdminOverview().then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  return (
    <div>
      <Title level={3}>Admin Dashboard</Title>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} sm={8} md={4}><Card><Statistic title="Khách hàng" value={data?.totalUsers} prefix={<UserOutlined />} valueStyle={{ color: '#1890ff' }} /></Card></Col>
        <Col xs={12} sm={8} md={4}><Card><Statistic title="Nhà cung cấp" value={data?.totalProviders} prefix={<TeamOutlined />} valueStyle={{ color: '#722ed1' }} /></Card></Col>
        <Col xs={12} sm={8} md={4}><Card><Statistic title="Khoá học" value={data?.totalCourses} prefix={<BookOutlined />} valueStyle={{ color: '#52c41a' }} /></Card></Col>
        <Col xs={12} sm={8} md={4}><Card><Statistic title="Lượt đăng ký" value={data?.totalEnrollments} prefix={<ShoppingCartOutlined />} valueStyle={{ color: '#fa8c16' }} /></Card></Col>
        <Col xs={12} sm={8} md={4}><Card><Statistic title="Đơn hàng" value={data?.totalOrders} valueStyle={{ color: '#eb2f96' }} /></Card></Col>
        <Col xs={12} sm={8} md={4}><Card><Statistic title="Tổng doanh thu" value={data?.totalRevenue} suffix="đ" prefix={<DollarOutlined />} valueStyle={{ color: '#667eea', fontSize: 18 }} /></Card></Col>
      </Row>

      <Card title="Thống kê 6 tháng gần nhất" style={{ marginBottom: 24, borderRadius: 12 }}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data?.monthlyStats}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="revenue" fill="#667eea" name="Doanh thu (đ)" /></BarChart>
        </ResponsiveContainer>
      </Card>

      <Card title="Khoá học nổi bật nhất" style={{ borderRadius: 12 }}>
        <Table dataSource={data?.topCourses} rowKey="_id" pagination={false} columns={[
          { title: 'Tên khoá học', dataIndex: 'title' },
          { title: 'Giảng viên', dataIndex: ['provider', 'name'] },
          { title: 'Học viên', dataIndex: 'totalStudents', render: v => <Tag color="blue">{v}</Tag> },
          { title: 'Đánh giá', dataIndex: 'averageRating', render: v => v ? v.toFixed(1) + ' ⭐' : 'Chưa có' },
        ]} />
      </Card>
    </div>
  );
};

export default DashboardPage;