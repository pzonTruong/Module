const fs = require('fs');
const path = require('path');

const basePath = path.join(__dirname, '..', '..', 'client', 'src', 'pages');

const pages = {
  // Customer pages
  'customer/RegisteredCoursesPage.jsx': `import { useState, useEffect } from 'react';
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
                  <Button type="link" icon={<PlayCircleOutlined />} onClick={() => navigate(\`/my-courses/\${e.course?._id}/lessons\`)}>Vào học</Button>,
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

export default RegisteredCoursesPage;`,

  'customer/LessonPage.jsx': `import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout, Menu, Typography, Card, Spin, Button, List, Space, message } from 'antd';
import { PlayCircleOutlined, ArrowLeftOutlined, FileTextOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { lessonApi, courseApi } from '../../api';
const { Title, Text, Paragraph } = Typography;
const { Sider, Content } = Layout;

const LessonPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [current, setCurrent] = useState(null);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([lessonApi.getLessons(id), courseApi.getCourse(id)])
      .then(([lessonsRes, courseRes]) => {
        setLessons(lessonsRes.data);
        setCourse(courseRes.data);
        if (lessonsRes.data.length > 0) setCurrent(lessonsRes.data[0]);
      })
      .catch(() => message.error('Lỗi tải bài học'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: 100 }}><Spin size="large" /></div>;

  const getEmbedUrl = (url) => {
    if (!url) return '';
    if (url.includes('youtube.com/watch')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return \`https://www.youtube.com/embed/\${videoId}\`;
    }
    return url;
  };

  return (
    <Layout style={{ minHeight: 'calc(100vh - 134px)' }}>
      <Sider width={320} style={{ background: '#fff', borderRight: '1px solid #f0f0f0', overflow: 'auto' }}>
        <div style={{ padding: 16, borderBottom: '1px solid #f0f0f0' }}>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/my-courses')} type="text">Quay lại</Button>
          <Title level={5} style={{ marginTop: 8 }}>{course?.title}</Title>
        </div>
        <Menu mode="inline" selectedKeys={[current?._id]}
          items={lessons.map((l, i) => ({
            key: l._id, icon: <PlayCircleOutlined />,
            label: <div><Text ellipsis>{l.title}</Text><br/><Text type="secondary" style={{ fontSize: 12 }}>{l.duration} phút</Text></div>,
          }))}
          onClick={({ key }) => setCurrent(lessons.find(l => l._id === key))}
        />
      </Sider>
      <Content style={{ padding: 24, background: '#f5f5f5' }}>
        {current ? (
          <div>
            <Card style={{ borderRadius: 12, marginBottom: 16 }}>
              {current.videoUrl ? (
                <div style={{ position: 'relative', paddingTop: '56.25%', background: '#000', borderRadius: 8, overflow: 'hidden' }}>
                  <iframe src={getEmbedUrl(current.videoUrl)} title={current.title}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                </div>
              ) : <div style={{ padding: 60, textAlign: 'center', background: '#f5f5f5', borderRadius: 8 }}><Text type="secondary">Không có video</Text></div>}
            </Card>
            <Card style={{ borderRadius: 12 }}>
              <Title level={3}>{current.title}</Title>
              <Space><ClockCircleOutlined /><Text type="secondary">{current.duration} phút</Text></Space>
              <Paragraph style={{ marginTop: 16 }}>{current.description}</Paragraph>
              {current.documents?.length > 0 && (
                <div style={{ marginTop: 16 }}>
                  <Title level={5}>Tài liệu</Title>
                  <List dataSource={current.documents} renderItem={doc => (
                    <List.Item><a href={doc.url} target="_blank"><FileTextOutlined /> {doc.name}</a></List.Item>
                  )} />
                </div>
              )}
            </Card>
          </div>
        ) : <div style={{ textAlign: 'center', padding: 60 }}><Text>Chọn bài học để bắt đầu</Text></div>}
      </Content>
    </Layout>
  );
};

export default LessonPage;`,

  'customer/CourseRegistrationPage.jsx': `import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Typography, Button, Input, Space, Divider, message, Spin, Descriptions, Tag, Result } from 'antd';
import { ShoppingCartOutlined, TagOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { courseApi, discountApi } from '../../api';
const { Title, Text } = Typography;

const CourseRegistrationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [discount, setDiscount] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    courseApi.getCourse(id).then(res => setCourse(res.data)).catch(() => message.error('Lỗi')).finally(() => setLoading(false));
  }, [id]);

  const verifyDiscount = async () => {
    try {
      const res = await discountApi.verifyDiscount({ code: discountCode, courseId: id });
      setDiscount(res.data);
      message.success('Áp dụng mã giảm giá thành công!');
    } catch (err) { message.error(err.response?.data?.message || 'Mã không hợp lệ'); }
  };

  const finalPrice = () => {
    if (!course) return 0;
    if (!discount) return course.price;
    if (discount.type === 'percentage') return course.price * (1 - discount.value / 100);
    return Math.max(0, course.price - discount.value);
  };

  const handleEnroll = async () => {
    setEnrolling(true);
    try {
      await courseApi.enrollCourse(id, { discountCode });
      setSuccess(true);
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi đăng ký'); }
    finally { setEnrolling(false); }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: 100 }}><Spin size="large" /></div>;
  if (success) return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '60px 24px' }}>
      <Result status="success" title="Đăng ký thành công!" subTitle={\`Bạn đã đăng ký khoá học "\${course?.title}" thành công.\`}
        extra={[
          <Button type="primary" key="learn" onClick={() => navigate(\`/my-courses/\${id}/lessons\`)}>Bắt đầu học</Button>,
          <Button key="courses" onClick={() => navigate('/my-courses')}>Khoá học của tôi</Button>,
        ]} />
    </div>
  );

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '32px 24px' }}>
      <Title level={2}>Đăng ký khoá học</Title>
      <Card style={{ borderRadius: 12, marginBottom: 24 }}>
        <Descriptions column={1} bordered>
          <Descriptions.Item label="Khoá học">{course?.title}</Descriptions.Item>
          <Descriptions.Item label="Giảng viên">{course?.provider?.name}</Descriptions.Item>
          <Descriptions.Item label="Giá gốc">{course?.price === 0 ? 'Miễn phí' : \`\${course?.price?.toLocaleString('vi-VN')}đ\`}</Descriptions.Item>
        </Descriptions>
      </Card>
      {course?.price > 0 && (
        <Card style={{ borderRadius: 12, marginBottom: 24 }} title="Mã giảm giá">
          <Space.Compact style={{ width: '100%' }}>
            <Input prefix={<TagOutlined />} placeholder="Nhập mã giảm giá" value={discountCode} onChange={e => setDiscountCode(e.target.value)} />
            <Button type="primary" onClick={verifyDiscount}>Áp dụng</Button>
          </Space.Compact>
          {discount && <Tag color="green" style={{ marginTop: 12 }}>Giảm {discount.type === 'percentage' ? \`\${discount.value}%\` : \`\${discount.value.toLocaleString('vi-VN')}đ\`}</Tag>}
        </Card>
      )}
      <Card style={{ borderRadius: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Text strong style={{ fontSize: 18 }}>Tổng thanh toán:</Text>
          <Title level={2} style={{ margin: 0, color: '#667eea' }}>{finalPrice() === 0 ? 'Miễn phí' : \`\${finalPrice().toLocaleString('vi-VN')}đ\`}</Title>
        </div>
        <Button type="primary" size="large" block loading={enrolling} onClick={handleEnroll} icon={<ShoppingCartOutlined />}
          style={{ height: 48, borderRadius: 8, background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', fontWeight: 600 }}>
          {course?.price === 0 ? 'Đăng ký miễn phí' : 'Thanh toán (Mock)'}
        </Button>
        <Text type="secondary" style={{ display: 'block', textAlign: 'center', marginTop: 12 }}>* Hệ thống mock thanh toán - tự động hoàn tất</Text>
      </Card>
    </div>
  );
};

export default CourseRegistrationPage;`,

  'customer/CourseReviewPage.jsx': `import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Form, Rate, Input, Button, Typography, message, Result } from 'antd';
import { StarOutlined } from '@ant-design/icons';
import { reviewApi } from '../../api';
const { Title, Text } = Typography;

const CourseReviewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await reviewApi.createReview(id, values);
      setDone(true);
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
    finally { setLoading(false); }
  };

  if (done) return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: '60px 24px' }}>
      <Result status="success" title="Cảm ơn đánh giá của bạn!" extra={<Button onClick={() => navigate('/my-courses')}>Quay lại</Button>} />
    </div>
  );

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: '32px 24px' }}>
      <Title level={2}>Đánh giá khoá học</Title>
      <Card style={{ borderRadius: 12 }}>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="rating" label="Điểm đánh giá" rules={[{ required: true, message: 'Vui lòng chọn điểm' }]}>
            <Rate style={{ fontSize: 32 }} />
          </Form.Item>
          <Form.Item name="comment" label="Nhận xét">
            <Input.TextArea rows={4} placeholder="Chia sẻ trải nghiệm của bạn..." />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block style={{ height: 44, background: '#667eea', borderColor: '#667eea' }}>
            Gửi đánh giá
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default CourseReviewPage;`,

  'customer/NotificationsPage.jsx': `import { useState, useEffect } from 'react';
import { List, Badge, Typography, Button, Card, Spin, Empty, Space, Tag } from 'antd';
import { BellOutlined, CheckOutlined } from '@ant-design/icons';
import { notificationApi } from '../../api';
const { Title, Text } = Typography;

const NotificationsPage = () => {
  const [data, setData] = useState({ notifications: [], unreadCount: 0 });
  const [loading, setLoading] = useState(true);

  const load = () => {
    notificationApi.getNotifications().then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const markRead = async (id) => {
    await notificationApi.markAsRead(id);
    load();
  };

  const markAllRead = async () => {
    await notificationApi.markAllAsRead();
    load();
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0 }}>Thông báo <Badge count={data.unreadCount} /></Title>
        {data.unreadCount > 0 && <Button icon={<CheckOutlined />} onClick={markAllRead}>Đánh dấu tất cả đã đọc</Button>}
      </div>
      {loading ? <Spin /> : data.notifications.length === 0 ? <Empty description="Không có thông báo" /> : (
        <List dataSource={data.notifications} renderItem={n => (
          <Card style={{ marginBottom: 12, borderRadius: 8, borderLeft: n.isRead ? '3px solid #d9d9d9' : '3px solid #667eea', background: n.isRead ? '#fafafa' : '#fff' }}
            size="small">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <Tag color={n.type === 'system' ? 'blue' : n.type === 'course' ? 'green' : n.type === 'promotion' ? 'orange' : 'default'}>{n.type}</Tag>
                <Text strong>{n.title}</Text>
                <br /><Text type="secondary">{n.message}</Text>
                <br /><Text type="secondary" style={{ fontSize: 12 }}>{new Date(n.createdAt).toLocaleString('vi-VN')}</Text>
              </div>
              {!n.isRead && <Button size="small" type="link" onClick={() => markRead(n._id)}>Đã đọc</Button>}
            </div>
          </Card>
        )} />
      )}
    </div>
  );
};

export default NotificationsPage;`,

  'customer/ProviderRegistrationPage.jsx': `import { useState } from 'react';
import { Card, Form, Input, Button, Typography, message, Result } from 'antd';
import { ShopOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { userApi } from '../../api';
const { Title, Text } = Typography;

const ProviderRegistrationPage = () => {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await userApi.registerProvider(values);
      setDone(true);
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
    finally { setLoading(false); }
  };

  if (done) return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '60px 24px' }}>
      <Result status="success" title="Đã gửi yêu cầu!" subTitle="Yêu cầu đăng ký nhà cung cấp khoá học đã được gửi. Vui lòng chờ Admin phê duyệt."
        extra={<Button type="primary" onClick={() => navigate('/')}>Về trang chủ</Button>} />
    </div>
  );

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '32px 24px' }}>
      <Title level={2}><ShopOutlined /> Đăng ký Nhà cung cấp khoá học</Title>
      <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>Trở thành NCC để đăng tải khoá học trên EduPress</Text>
      <Card style={{ borderRadius: 12 }}>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="companyName" label="Tên công ty / Tổ chức" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="contactInfo" label="Thông tin liên hệ"><Input /></Form.Item>
          <Form.Item name="description" label="Mô tả về khoá học dự kiến"><Input.TextArea rows={4} /></Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block style={{ height: 44, background: '#667eea' }}>Gửi yêu cầu</Button>
        </Form>
      </Card>
    </div>
  );
};

export default ProviderRegistrationPage;`,

  'customer/AccountDeletionPage.jsx': `import { useState } from 'react';
import { Card, Form, Input, Button, Typography, message, Result, Alert } from 'antd';
import { WarningOutlined } from '@ant-design/icons';
import { userApi } from '../../api';
const { Title } = Typography;

const AccountDeletionPage = () => {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try { await userApi.requestDeletion(values); setDone(true); }
    catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
    finally { setLoading(false); }
  };

  if (done) return <div style={{ maxWidth: 500, margin: '0 auto', padding: '60px 24px' }}><Result status="info" title="Yêu cầu đã được gửi" subTitle="Admin sẽ xem xét và xử lý yêu cầu xóa tài khoản của bạn." /></div>;

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: '32px 24px' }}>
      <Title level={2}><WarningOutlined style={{ color: '#faad14' }} /> Yêu cầu xoá tài khoản</Title>
      <Alert type="warning" message="Hành động này không thể hoàn tác. Tất cả dữ liệu của bạn sẽ bị xoá." style={{ marginBottom: 24 }} />
      <Card style={{ borderRadius: 12 }}>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="reason" label="Lý do xoá tài khoản" rules={[{ required: true }]}><Input.TextArea rows={4} /></Form.Item>
          <Button type="primary" danger htmlType="submit" loading={loading} block>Gửi yêu cầu xoá</Button>
        </Form>
      </Card>
    </div>
  );
};

export default AccountDeletionPage;`,
};

// Write all files
Object.entries(pages).forEach(([filePath, content]) => {
  const fullPath = path.join(basePath, filePath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log('Created:', filePath);
});

console.log('\\nAll customer pages created!');
