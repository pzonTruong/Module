import { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Typography, message, Popconfirm } from 'antd';
import { EyeOutlined, StopOutlined, CheckOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { adminApi } from '../../api';
const { Title } = Typography;

const AdminCourseManagementPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => { adminApi.getCourses().then(res => setCourses(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const toggleDisable = async (id) => {
    try { await adminApi.disableCourse(id); message.success('Đã cập nhật'); load(); }
    catch (err) { message.error('Lỗi'); }
  };

  const columns = [
    { title: 'Khoá học', dataIndex: 'title' },
    { title: 'Giảng viên', dataIndex: ['provider', 'name'] },
    { title: 'Giá', dataIndex: 'price', render: p => p === 0 ? <Tag color="green">Miễn phí</Tag> : p?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Học viên', dataIndex: 'totalStudents' },
    { title: 'Trạng thái', dataIndex: 'status', render: s => <Tag color={s === 'approved' ? 'green' : s === 'pending' ? 'orange' : 'red'}>{s}</Tag> },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" icon={<EyeOutlined />} onClick={() => navigate(`/admin/courses/${r._id}/content`)}>Nội dung</Button>
        <Popconfirm title={r.status === 'disabled' ? "Kích hoạt lại?" : "Vô hiệu hóa khoá học này?"} onConfirm={() => toggleDisable(r._id)}>
          <Button size="small" icon={r.status === 'disabled' ? <CheckOutlined /> : <StopOutlined />} danger={r.status !== 'disabled'}>
            {r.status === 'disabled' ? 'Mở' : 'Khóa'}
          </Button>
        </Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={3}>Quản lý Khoá học (Admin)</Title>
      <Table columns={columns} dataSource={courses} rowKey="_id" loading={loading} />
    </div>
  );
};

export default AdminCourseManagementPage;