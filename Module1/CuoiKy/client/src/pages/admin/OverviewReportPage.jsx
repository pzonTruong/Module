import { useState, useEffect } from 'react';
import { Card, Row, Col, Typography, Statistic, Spin } from 'antd';
import { reportApi } from '../../api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
const { Title } = Typography;

const OverviewReportPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { reportApi.getAdminOverview().then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  return (
    <div>
      <Title level={3}>Báo cáo Tổng quan Hệ thống</Title>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col span={8}><Card><Statistic title="Tổng doanh thu" value={data?.totalRevenue} suffix="đ" valueStyle={{ color: '#667eea' }} /></Card></Col>
        <Col span={8}><Card><Statistic title="Tổng lượt học viên" value={data?.totalEnrollments} valueStyle={{ color: '#52c41a' }} /></Card></Col>
        <Col span={8}><Card><Statistic title="Tổng đơn hàng thành công" value={data?.totalOrders} valueStyle={{ color: '#722ed1' }} /></Card></Col>
      </Row>
      <Card title="Biểu đồ Doanh thu và Đăng ký theo tháng" style={{ borderRadius: 12 }}>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data?.monthlyStats}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#667eea" name="Doanh thu (đ)" />
            <Bar dataKey="enrollments" fill="#52c41a" name="Lượt đăng ký" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};

export default OverviewReportPage;