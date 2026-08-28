import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Typography, Button, Spin, Tag, List } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { adminApi } from '../../api';
const { Title, Text, Paragraph } = Typography;

const CourseContentManagementPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { adminApi.getCourseContent(id).then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false)); }, [id]);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  const columns = [
    { title: '#', dataIndex: 'order', width: 60 },
    { title: 'Bài học', dataIndex: 'title' },
    { title: 'Thời lượng', dataIndex: 'duration', render: d => d + ' phút' },
    { title: 'Video URL', dataIndex: 'videoUrl', render: v => v || 'Chưa có' },
  ];

  return (
    <div>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/admin/courses')} type="text">Quay lại</Button>
      <Title level={3}>Kiểm tra nội dung: {data?.course?.title}</Title>
      <Card style={{ marginBottom: 24 }}>
        <Text type="secondary">Giảng viên: </Text><Text strong>{data?.course?.provider?.name}</Text>
        <Paragraph style={{ marginTop: 12 }}>{data?.course?.description}</Paragraph>
      </Card>
      <Card title={`Danh sách bài giảng (${data?.lessons?.length || 0})`}>
        <Table columns={columns} dataSource={data?.lessons} rowKey="_id" pagination={false} />
      </Card>
    </div>
  );
};

export default CourseContentManagementPage;