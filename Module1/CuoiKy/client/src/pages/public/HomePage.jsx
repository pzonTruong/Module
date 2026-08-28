import { useState, useEffect } from 'react';
import { Row, Col, Card, Typography, Button, Carousel, Tag, Rate, Input, Space, Spin } from 'antd';
import { SearchOutlined, RightOutlined, BookOutlined, TeamOutlined, TrophyOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { courseApi } from '../../api';

const { Title, Text, Paragraph } = Typography;

const HomePage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    courseApi.getCourses({ limit: 8, sort: 'popular' })
      .then(res => setCourses(res.data.courses))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    { icon: <BookOutlined />, value: '500+', label: 'Khoá học', color: '#667eea' },
    { icon: <TeamOutlined />, value: '10,000+', label: 'Học viên', color: '#764ba2' },
    { icon: <TrophyOutlined />, value: '50+', label: 'Giảng viên', color: '#f093fb' },
    { icon: <PlayCircleOutlined />, value: '2,000+', label: 'Bài học', color: '#4facfe' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        padding: '80px 48px', textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -100, right: -100, width: 400, height: 400,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(102,126,234,0.15) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', bottom: -150, left: -150, width: 500, height: 500,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(118,75,162,0.1) 0%, transparent 70%)',
        }} />
        <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <Title style={{ color: '#fff', fontSize: 48, fontWeight: 800, marginBottom: 16, lineHeight: 1.2 }}>
            Học mọi lúc, mọi nơi cùng{' '}
            <span style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              EduPress
            </span>
          </Title>
          <Paragraph style={{ color: '#b0b0b0', fontSize: 18, marginBottom: 40 }}>
            Khám phá hàng trăm khoá học chất lượng từ những giảng viên hàng đầu.
            Nâng cao kỹ năng, phát triển sự nghiệp.
          </Paragraph>
          <Space size="large">
            <Input
              size="large"
              placeholder="Tìm kiếm khoá học..."
              prefix={<SearchOutlined />}
              style={{ width: 400, borderRadius: 8 }}
              onPressEnter={(e) => navigate(`/courses?search=${e.target.value}`)}
            />
            <Button type="primary" size="large" onClick={() => navigate('/courses')}
              style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', borderRadius: 8, height: 44, paddingInline: 32 }}>
              Khám phá ngay <RightOutlined />
            </Button>
          </Space>
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: '#fff', padding: '40px 48px', borderBottom: '1px solid #f0f0f0' }}>
        <Row gutter={24} justify="center">
          {stats.map((stat, i) => (
            <Col xs={12} sm={6} key={i}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 36, color: stat.color, marginBottom: 8 }}>{stat.icon}</div>
                <Title level={3} style={{ margin: 0, color: '#1a1a2e' }}>{stat.value}</Title>
                <Text type="secondary">{stat.label}</Text>
              </div>
            </Col>
          ))}
        </Row>
      </div>

      {/* Featured Courses */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <div>
            <Title level={2} style={{ margin: 0 }}>Khoá học nổi bật</Title>
            <Text type="secondary">Những khoá học được nhiều người học nhất</Text>
          </div>
          <Button type="link" onClick={() => navigate('/courses')} style={{ fontSize: 16 }}>
            Xem tất cả <RightOutlined />
          </Button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><Spin size="large" /></div>
        ) : (
          <Row gutter={[24, 24]}>
            {courses.map(course => (
              <Col xs={24} sm={12} md={8} lg={6} key={course._id}>
                <Card
                  hoverable
                  onClick={() => navigate(`/courses/${course._id}`)}
                  style={{ borderRadius: 12, overflow: 'hidden', height: '100%', border: '1px solid #f0f0f0' }}
                  cover={
                    <div style={{ position: 'relative', paddingTop: '56%', overflow: 'hidden' }}>
                      <img
                        src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400'}
                        alt={course.title}
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      {course.price === 0 && (
                        <Tag color="green" style={{ position: 'absolute', top: 12, left: 12, borderRadius: 4 }}>
                          Miễn phí
                        </Tag>
                      )}
                    </div>
                  }
                >
                  <Tag color="blue" style={{ marginBottom: 8 }}>{course.category}</Tag>
                  <Title level={5} style={{ marginBottom: 8, minHeight: 44 }} ellipsis={{ rows: 2 }}>
                    {course.title}
                  </Title>
                  <Text type="secondary" style={{ fontSize: 13 }}>
                    {course.provider?.name}
                  </Text>
                  <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Rate disabled defaultValue={course.averageRating} style={{ fontSize: 14 }} />
                    <Text type="secondary" style={{ fontSize: 12 }}>({course.totalReviews})</Text>
                  </div>
                  <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text strong style={{ fontSize: 18, color: course.price === 0 ? '#52c41a' : '#667eea' }}>
                      {course.price === 0 ? 'Miễn phí' : `${course.price.toLocaleString('vi-VN')}đ`}
                    </Text>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      <TeamOutlined /> {course.totalStudents}
                    </Text>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>

      {/* CTA */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '60px 48px', textAlign: 'center',
      }}>
        <Title level={2} style={{ color: '#fff', marginBottom: 16 }}>
          Sẵn sàng bắt đầu hành trình học tập?
        </Title>
        <Paragraph style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginBottom: 32 }}>
          Đăng ký ngay để trải nghiệm hàng trăm khoá học chất lượng
        </Paragraph>
        <Space size="large">
          <Button size="large" onClick={() => navigate('/register')}
            style={{ borderRadius: 8, height: 48, paddingInline: 40, fontWeight: 600 }}>
            Đăng ký miễn phí
          </Button>
          <Button type="primary" ghost size="large" onClick={() => navigate('/courses')}
            style={{ borderRadius: 8, height: 48, paddingInline: 40, fontWeight: 600, borderColor: '#fff', color: '#fff' }}>
            Xem khoá học
          </Button>
        </Space>
      </div>
    </div>
  );
};

export default HomePage;
