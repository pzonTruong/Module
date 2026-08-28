import { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Typography, message, Popconfirm } from 'antd';
import { StopOutlined, CheckOutlined } from '@ant-design/icons';
import { adminApi } from '../../api';
const { Title } = Typography;

const CustomerManagementPage = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => { adminApi.getCustomers().then(res => setCustomers(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const toggleDisable = async (id) => {
    try { await adminApi.disableCustomer(id); message.success('Đã cập nhật'); load(); }
    catch (err) { message.error('Lỗi'); }
  };

  const columns = [
    { title: 'Họ tên', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Số điện thoại', dataIndex: 'phone', render: p => p || '-' },
    { title: 'Trạng thái', dataIndex: 'isActive', render: a => <Tag color={a ? 'green' : 'red'}>{a ? 'Hoạt động' : 'Đã khóa'}</Tag> },
    { title: 'Ngày tham gia', dataIndex: 'createdAt', render: d => new Date(d).toLocaleDateString('vi-VN') },
    { title: '', render: (_, r) => (
      <Popconfirm title={r.isActive ? "Vô hiệu hóa khách hàng này?" : "Kích hoạt lại?"} onConfirm={() => toggleDisable(r._id)}>
        <Button size="small" icon={r.isActive ? <StopOutlined /> : <CheckOutlined />} danger={r.isActive}>
          {r.isActive ? 'Khóa' : 'Mở'}
        </Button>
      </Popconfirm>
    )},
  ];

  return (
    <div>
      <Title level={3}>Quản lý Khách hàng</Title>
      <Table columns={columns} dataSource={customers} rowKey="_id" loading={loading} />
    </div>
  );
};

export default CustomerManagementPage;