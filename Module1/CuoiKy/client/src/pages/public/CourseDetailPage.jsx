import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Typography, Row, Col, Card, Button, Tag, Rate, List, Avatar, Divider, Spin, message, Input, Space } from 'antd';
import { TeamOutlined, ClockCircleOutlined, BookOutlined, PlayCircleOutlined, CheckOutlined, StarOutlined } from '@ant-design/icons';
import { courseApi, lessonApi, reviewApi } from '../../api';
import { useAuth } from '../../contexts/AuthContext';

const { Title, Text, Paragraph } = Typography;

const CourseDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      courseApi.getCourse(id),
      reviewApi.getReviews(id),
    ]).then(([courseRes, reviewRes]) => {
      setCourse(courseRes.data);
      setReviews(reviewRes.data);
    }).catch(() => message.error('Lỗi tải dữ liệu'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: 100 }}><Spin size="large" /></div>;
  if (!course) return <div style={{ textAlign: 'center', padding: 100 }}>Không tìm thấy khoá học</div>;

  return (
    <div>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)', padding: '48px', color: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Row gutter={48}>
            <Col xs={24} md={16}>
              <Tag color="blue" style={{ marginBottom: 16 }}>{course.category}</Tag>
              <Title style={{ color: '#fff', marginBottom: 12 }}>{course.title}</Title>
              <Paragraph style={{ color: '#b0b0b0', fontSize: 16 }}>{course.description}</Paragraph>
              <Space size="large" style={{ marginTop: 16 }}>
                <Space><Rate disabled value={course.averageRating} style={{ fontSize: 16 }} /><Text style={{ color: '#ffd700' }}>{course.averageRating?.toFixed(1)} ({course.totalReviews} đánh giá)</Text></Space>
                <Text style={{ color: '#b0b0b0' }}><TeamOutlined /> {course.totalStudents} học viên</Text>
              </Space>
              <div style={{ marginTop: 12 }}>
                <Text style={{ color: '#b0b0b0' }}>Giảng viên: <strong style={{ color: '#667eea' }}>{course.provider?.name}</strong></Text>
              </div>
            </Col>
            <Col xs={24} md={8}>
              <Card style={{ borderRadius: 12, overflow: 'hidden' }}>
                <img src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400'} alt={course.title}
                  style={{ width: '100%', borderRadius: 8, marginBottom: 16 }} />
                <Title level={2} style={{ color: '#667eea', textAlign: 'center' }}>
                  {course.price === 0 ? 'Miễn phí' : `${course.price?.toLocaleString('vi-VN')}đ`}
                </Title>
                <Button type="primary" size="large" block onClick={() => navigate(user ? `/courses/${id}/enroll` : '/login')}
                  style={{ height: 48, borderRadius: 8, background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', fontWeight: 600, marginBottom: 12 }}>
                  {course.price === 0 ? 'Đăng ký miễn phí' : 'Đăng ký khoá học'}
                </Button>
              </Card>
            </Col>
          </Row>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
        <Row gutter={48}>
          <Col xs={24} md={16}>
            {/* Objectives */}
            {course.objectives?.length > 0 && (
              <Card title="Bạn sẽ học được gì" style={{ marginBottom: 24, borderRadius: 12 }}>
                <Row gutter={[16, 8]}>
                  {course.objectives.map((obj, i) => (
                    <Col xs={24} sm={12} key={i}>
                      <Space><CheckOutlined style={{ color: '#52c41a' }} /><Text>{obj}</Text></Space>
                    </Col>
                  ))}
                </Row>
              </Card>
            )}

            {/* Reviews */}
            <Card title={`Đánh giá (${reviews.length})`} style={{ borderRadius: 12 }}>
              {reviews.length === 0 ? <Text type="secondary">Chưa có đánh giá</Text> : (
                <List dataSource={reviews} renderItem={review => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<Avatar style={{ backgroundColor: '#667eea' }}>{review.user?.name?.[0]}</Avatar>}
                      title={<Space><Text strong>{review.user?.name}</Text><Rate disabled value={review.rating} style={{ fontSize: 14 }} /></Space>}
                      description={review.comment}
                    />
                  </List.Item>
                )} />
              )}
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default CourseDetailPage;
