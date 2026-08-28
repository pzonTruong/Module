import { useState, useEffect } from 'react';
import { Table, Select, Tag, Typography, message } from 'antd';
import { adminApi } from '../../api';
const { Title } = Typography;

const AccessManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => { adminApi.getAccessRoles().then(res => setUsers(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const changeRole = async (userId, role) => {
    try { await adminApi.updateAccessRole(userId, { role }); message.success('Đã cập nhật quyền'); load(); }
    catch (err) { message.error('Lỗi'); }
  };

  const columns = [
    { title: 'Họ tên', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Quyền (Role)', dataIndex: 'role', render: (r, record) => (
      <Select value={r} onChange={v => changeRole(record._id, v)} style={{ width: 140 }} options={[
        { label: 'Customer', value: 'customer' },
        { label: 'Provider', value: 'provider' },
        { label: 'Admin', value: 'admin' },
      ]} />
    )},
    { title: 'Trạng thái', dataIndex: 'isActive', render: a => <Tag color={a ? 'green' : 'red'}>{a ? 'Hoạt động' : 'Khóa'}</Tag> },
  ];

  return (
    <div>
      <Title level={3}>Quản lý Quyền Truy cập</Title>
      <Table columns={columns} dataSource={users} rowKey="_id" loading={loading} />
    </div>
  );
};

export default AccessManagementPage;