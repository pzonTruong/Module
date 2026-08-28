import { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Typography, message, Popconfirm } from 'antd';
import { EyeOutlined, StopOutlined, CheckOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { adminApi } from '../../api';
const { Title } = Typography;

const ProviderManagementPage = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => { adminApi.getProviders().then(res => setProviders(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const toggleDisable = async (id) => {
    try { await adminApi.disableProvider(id); message.success('Đã cập nhật trạng thái'); load(); }
    catch (err) { message.error('Lỗi'); }
  };

  const columns = [
    { title: 'Họ tên', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Số điện thoại', dataIndex: 'phone', render: p => p || '-' },
    { title: 'Trạng thái', dataIndex: 'isActive', render: a => <Tag color={a ? 'green' : 'red'}>{a ? 'Hoạt động' : 'Đã khóa'}</Tag> },
    { title: 'Ngày tham gia', dataIndex: 'createdAt', render: d => new Date(d).toLocaleDateString('vi-VN') },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" icon={<EyeOutlined />} onClick={() => navigate(`/admin/providers/${r._id}/reviews`)}>Đánh giá</Button>
        <Popconfirm title={r.isActive ? "Vô hiệu hóa NCC này?" : "Kích hoạt lại?"} onConfirm={() => toggleDisable(r._id)}>
          <Button size="small" icon={r.isActive ? <StopOutlined /> : <CheckOutlined />} danger={r.isActive}>
            {r.isActive ? 'Khóa' : 'Mở'}
          </Button>
        </Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={3}>Quản lý Nhà cung cấp khoá học</Title>
      <Table columns={columns} dataSource={providers} rowKey="_id" loading={loading} />
    </div>
  );
};

export default ProviderManagementPage;