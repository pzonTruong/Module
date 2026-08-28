import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Rate, Button, Typography, Spin } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { adminApi } from '../../api';
const { Title } = Typography;

const ProviderReviewsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { adminApi.getProviderReviews(id).then(res => setReviews(res.data)).catch(() => {}).finally(() => setLoading(false)); }, [id]);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  const columns = [
    { title: 'Học viên', dataIndex: ['user', 'name'] },
    { title: 'Khoá học', dataIndex: ['course', 'title'] },
    { title: 'Rating', dataIndex: 'rating', render: r => <Rate disabled value={r} style={{ fontSize: 14 }} /> },
    { title: 'Nhận xét', dataIndex: 'comment' },
    { title: 'Ngày', dataIndex: 'createdAt', render: d => new Date(d).toLocaleDateString('vi-VN') },
  ];

  return (
    <div>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/admin/providers')} type="text" style={{ marginBottom: 16 }}>Quay lại</Button>
      <Title level={3}>Đánh giá về NCC</Title>
      <Table columns={columns} dataSource={reviews} rowKey="_id" />
    </div>
  );
};

export default ProviderReviewsPage;