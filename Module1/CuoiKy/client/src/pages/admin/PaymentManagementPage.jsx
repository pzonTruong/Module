import { useState, useEffect } from 'react';
import { Table, Tag, Typography } from 'antd';
import { adminApi } from '../../api';
const { Title } = Typography;

const PaymentManagementPage = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { adminApi.getPayments().then(res => setPayments(res.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  const columns = [
    { title: 'Mã đơn', dataIndex: '_id', render: id => id.substring(id.length - 8).toUpperCase() },
    { title: 'Khách hàng', dataIndex: ['user', 'name'] },
    { title: 'Khoá học', dataIndex: ['course', 'title'] },
    { title: 'Giá gốc', dataIndex: 'originalPrice', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Thanh toán', dataIndex: 'finalPrice', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Trạng thái', dataIndex: 'paymentStatus', render: s => <Tag color={s === 'completed' ? 'green' : 'orange'}>{s}</Tag> },
    { title: 'Ngày', dataIndex: 'createdAt', render: d => new Date(d).toLocaleString('vi-VN') },
  ];

  return (
    <div>
      <Title level={3}>Quản lý Thanh toán</Title>
      <Table columns={columns} dataSource={payments} rowKey="_id" loading={loading} />
    </div>
  );
};

export default PaymentManagementPage;