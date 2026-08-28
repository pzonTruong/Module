import { useState, useEffect } from 'react';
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
      <Result status="success" title="Đăng ký thành công!" subTitle={`Bạn đã đăng ký khoá học "${course?.title}" thành công.`}
        extra={[
          <Button type="primary" key="learn" onClick={() => navigate(`/my-courses/${id}/lessons`)}>Bắt đầu học</Button>,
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
          <Descriptions.Item label="Giá gốc">{course?.price === 0 ? 'Miễn phí' : `${course?.price?.toLocaleString('vi-VN')}đ`}</Descriptions.Item>
        </Descriptions>
      </Card>
      {course?.price > 0 && (
        <Card style={{ borderRadius: 12, marginBottom: 24 }} title="Mã giảm giá">
          <Space.Compact style={{ width: '100%' }}>
            <Input prefix={<TagOutlined />} placeholder="Nhập mã giảm giá" value={discountCode} onChange={e => setDiscountCode(e.target.value)} />
            <Button type="primary" onClick={verifyDiscount}>Áp dụng</Button>
          </Space.Compact>
          {discount && <Tag color="green" style={{ marginTop: 12 }}>Giảm {discount.type === 'percentage' ? `${discount.value}%` : `${discount.value.toLocaleString('vi-VN')}đ`}</Tag>}
        </Card>
      )}
      <Card style={{ borderRadius: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Text strong style={{ fontSize: 18 }}>Tổng thanh toán:</Text>
          <Title level={2} style={{ margin: 0, color: '#667eea' }}>{finalPrice() === 0 ? 'Miễn phí' : `${finalPrice().toLocaleString('vi-VN')}đ`}</Title>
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

export default CourseRegistrationPage;