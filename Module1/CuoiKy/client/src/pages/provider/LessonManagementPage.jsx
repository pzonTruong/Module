import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Button, Space, Typography, message, Popconfirm, Card } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { lessonApi, courseApi } from '../../api';
const { Title, Text } = Typography;

const LessonManagementPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    Promise.all([lessonApi.getLessons(id), courseApi.getCourse(id)])
      .then(([l, c]) => { setLessons(l.data); setCourse(c.data); })
      .catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(load, [id]);

  const handleDelete = async (lessonId) => {
    try { await lessonApi.deleteLesson(id, lessonId); message.success('Đã xóa'); load(); }
    catch (err) { message.error('Lỗi'); }
  };

  const columns = [
    { title: '#', dataIndex: 'order', width: 60 },
    { title: 'Tiêu đề', dataIndex: 'title' },
    { title: 'Thời lượng', dataIndex: 'duration', render: d => d + ' phút' },
    { title: 'Video', dataIndex: 'videoUrl', render: v => v ? 'Có' : 'Chưa có' },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" icon={<EditOutlined />} onClick={() => navigate(`/provider/courses/${id}/lessons/${r._id}`)} />
        <Popconfirm title="Xóa?" onConfirm={() => handleDelete(r._id)}><Button size="small" icon={<DeleteOutlined />} danger /></Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/provider/courses')} type="text" style={{ marginBottom: 16 }}>Quay lại</Button>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <div><Title level={3} style={{ margin: 0 }}>Bài giảng</Title><Text type="secondary">{course?.title}</Text></div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate(`/provider/courses/${id}/lessons/new`)} style={{ background: '#764ba2' }}>Thêm bài giảng</Button>
      </div>
      <Table columns={columns} dataSource={lessons} rowKey="_id" loading={loading} />
    </div>
  );
};

export default LessonManagementPage;