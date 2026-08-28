import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Typography, Statistic, Button, Spin } from 'antd';
import { ArrowLeftOutlined, DollarOutlined } from '@ant-design/icons';
import { reportApi } from '../../api';
const { Title, Text } = Typography;

const RevenueDetailPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { reportApi.getProviderRevenueDetail(courseId).then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false)); }, [courseId]);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  const columns = [
    { title: 'Khách hàng', dataIndex: ['user', 'name'] },
    { title: 'Email', dataIndex: ['user', 'email'] },
    { title: 'Giá gốc', dataIndex: 'originalPrice', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Mã giảm', dataIndex: 'discountCode', render: v => v || '-' },
    { title: 'Thanh toán', dataIndex: 'finalPrice', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Ngày', dataIndex: 'createdAt', render: d => new Date(d).toLocaleDateString('vi-VN') },
  ];

  return (
    <div>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/provider/revenue')} type="text">Quay lại</Button>
      <Title level={3}>Chi tiết doanh thu: {data?.course?.title}</Title>
      <Card style={{ marginBottom: 24 }}><Statistic title="Tổng doanh thu" value={data?.totalRevenue} suffix="đ" prefix={<DollarOutlined />} valueStyle={{ color: '#667eea' }} /></Card>
      <Card title="Danh sách đơn hàng"><Table columns={columns} dataSource={data?.orders} rowKey="_id" /></Card>
    </div>
  );
};

export default RevenueDetailPage;