import { useState } from 'react';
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

export default ProviderRegistrationPage;