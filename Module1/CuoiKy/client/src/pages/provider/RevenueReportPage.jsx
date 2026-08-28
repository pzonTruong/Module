import { useState, useEffect } from 'react';
import { Card, Row, Col, Typography, Statistic, Table, Spin } from 'antd';
import { DollarOutlined, ShoppingCartOutlined, TeamOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { reportApi } from '../../api';
const { Title } = Typography;

const RevenueReportPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => { reportApi.getProviderRevenue().then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  const columns = [
    { title: 'Khoá học', dataIndex: 'courseTitle' },
    { title: 'Doanh thu', dataIndex: 'revenue', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Đơn hàng', dataIndex: 'orders' },
    { title: 'Học viên', dataIndex: 'students' },
    { title: '', render: (_, r) => <a onClick={() => navigate(`/provider/revenue/${r.courseId}`)}>Chi tiết</a> },
  ];

  return (
    <div>
      <Title level={3}>Báo cáo doanh thu</Title>
      <Row gutter={24} style={{ marginBottom: 24 }}>
        <Col span={8}><Card><Statistic title="Tổng doanh thu" value={data?.totalRevenue} suffix="đ" prefix={<DollarOutlined />} valueStyle={{ color: '#667eea' }} /></Card></Col>
        <Col span={8}><Card><Statistic title="Tổng đơn hàng" value={data?.totalOrders} prefix={<ShoppingCartOutlined />} /></Card></Col>
        <Col span={8}><Card><Statistic title="Khoá học" value={data?.revenueByCourse?.length} prefix={<TeamOutlined />} /></Card></Col>
      </Row>
      <Card title="Doanh thu theo tháng" style={{ marginBottom: 24, borderRadius: 12 }}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data?.monthlyRevenue}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="revenue" fill="#667eea" /></BarChart>
        </ResponsiveContainer>
      </Card>
      <Card title="Doanh thu theo khoá học" style={{ borderRadius: 12 }}>
        <Table columns={columns} dataSource={data?.revenueByCourse} rowKey="courseId" pagination={false} />
      </Card>
    </div>
  );
};

export default RevenueReportPage;