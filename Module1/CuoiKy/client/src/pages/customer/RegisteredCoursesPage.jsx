import { useState, useEffect } from 'react';
import { Card, List, Typography, Tag, Progress, Button, Spin, Empty, Row, Col, Avatar } from 'antd';
import { BookOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { courseApi } from '../../api';
const { Title, Text } = Typography;

const RegisteredCoursesPage = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    courseApi.getEnrolledCourses()
      .then(res => setEnrollments(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ textAlign: 'center', padding: 60 }}><Spin size="large" /></div>;

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '32px 24px' }}>
      <Title level={2}>Khoá học của tôi</Title>
      {enrollments.length === 0 ? (
        <Empty description="Bạn chưa đăng ký khoá học nào">
          <Button type="primary" onClick={() => navigate('/courses')}>Khám phá khoá học</Button>
        </Empty>
      ) : (
        <Row gutter={[24, 24]}>
          {enrollments.map(e => (
            <Col xs={24} sm={12} md={8} key={e._id}>
              <Card hoverable style={{ borderRadius: 12, overflow: 'hidden' }}
                cover={<img src={e.course?.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400'} style={{ height: 160, objectFit: 'cover' }} />}
                actions={[
                  <Button type="link" icon={<PlayCircleOutlined />} onClick={() => navigate(`/my-courses/${e.course?._id}/lessons`)}>Vào học</Button>,
                ]}>
                <Tag color={e.status === 'completed' ? 'green' : 'blue'}>{e.status === 'completed' ? 'Hoàn thành' : 'Đang học'}</Tag>
                <Title level={5} ellipsis={{ rows: 2 }} style={{ marginTop: 8 }}>{e.course?.title}</Title>
                <Text type="secondary">{e.course?.provider?.name}</Text>
                <Progress percent={e.progress} style={{ marginTop: 12 }} strokeColor="#667eea" />
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default RegisteredCoursesPage;