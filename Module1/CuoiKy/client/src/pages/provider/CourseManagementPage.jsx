import { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Typography, message, Popconfirm, Card } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, BookOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { courseApi } from '../../api';
const { Title } = Typography;

const CourseManagementPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => { courseApi.getProviderCourses().then(res => setCourses(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async (id) => {
    try { await courseApi.deleteCourse(id); message.success('Đã xóa'); load(); }
    catch (err) { message.error('Lỗi xóa'); }
  };

  const statusColors = { draft: 'default', pending: 'processing', approved: 'success', rejected: 'error', disabled: 'warning' };
  const statusLabels = { draft: 'Nháp', pending: 'Chờ duyệt', approved: 'Đã duyệt', rejected: 'Từ chối', disabled: 'Vô hiệu' };

  const columns = [
    { title: 'Khoá học', dataIndex: 'title', render: (t, r) => <Space><img src={r.thumbnail || 'https://via.placeholder.com/40'} style={{ width: 40, height: 40, borderRadius: 4, objectFit: 'cover' }} />{t}</Space> },
    { title: 'Danh mục', dataIndex: 'category' },
    { title: 'Giá', dataIndex: 'price', render: p => p === 0 ? <Tag color="green">Miễn phí</Tag> : p?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Học viên', dataIndex: 'totalStudents' },
    { title: 'Trạng thái', dataIndex: 'status', render: s => <Tag color={statusColors[s]}>{statusLabels[s]}</Tag> },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" icon={<BookOutlined />} onClick={() => navigate(`/provider/courses/${r._id}/lessons`)}>Bài giảng</Button>
        <Button size="small" icon={<EditOutlined />} onClick={() => navigate(`/provider/courses/${r._id}/edit`)} />
        <Popconfirm title="Xóa khoá học này?" onConfirm={() => handleDelete(r._id)}><Button size="small" icon={<DeleteOutlined />} danger /></Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Quản lý khoá học</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/provider/courses/new')} style={{ background: '#764ba2' }}>Tạo khoá học</Button>
      </div>
      <Table columns={columns} dataSource={courses} rowKey="_id" loading={loading} />
    </div>
  );
};

export default CourseManagementPage;