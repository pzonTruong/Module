import { useState, useEffect } from 'react';
import { Card, Table, Typography, Statistic, Spin } from 'antd';
import { DollarOutlined } from '@ant-design/icons';
import { adminApi } from '../../api';
const { Title } = Typography;

const FinancialManagementPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { adminApi.getAdminFinancial().then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  const columns = [
    { title: 'Khách hàng', dataIndex: ['user', 'name'] },
    { title: 'Khoá học', dataIndex: ['course', 'title'] },
    { title: 'Giá gốc', dataIndex: 'originalPrice', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Mã giảm', dataIndex: 'discountCode', render: v => v || '-' },
    { title: 'Thực thu', dataIndex: 'finalPrice', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Ngày giao dịch', dataIndex: 'createdAt', render: d => new Date(d).toLocaleString('vi-VN') },
  ];

  return (
    <div>
      <Title level={3}>Quản lý Tài chính & Doanh thu</Title>
      <Card style={{ marginBottom: 24 }}><Statistic title="Tổng doanh thu toàn hệ thống" value={data?.totalRevenue} suffix="đ" prefix={<DollarOutlined />} valueStyle={{ color: '#667eea' }} /></Card>
      <Card title="Lịch sử Giao dịch"><Table columns={columns} dataSource={data?.orders} rowKey="_id" /></Card>
    </div>
  );
};

export default FinancialManagementPage;