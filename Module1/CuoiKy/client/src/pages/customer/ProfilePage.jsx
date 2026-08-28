import { useState, useEffect } from 'react';
import { Card, Form, Input, Button, Typography, Tabs, message, Avatar, Row, Col } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, HomeOutlined } from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import { userApi } from '../../api';
const { Title, Text } = Typography;

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [form] = Form.useForm();
  const [pwForm] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) form.setFieldsValue({ name: user.name, email: user.email, phone: user.phone, address: user.address });
  }, [user]);

  const onUpdateProfile = async (values) => {
    setLoading(true);
    try {
      const res = await userApi.updateProfile(values);
      updateUser(res.data);
      message.success('Cập nhật thành công');
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
    finally { setLoading(false); }
  };

  const onChangePassword = async (values) => {
    setLoading(true);
    try {
      await userApi.changePassword(values);
      message.success('Đổi mật khẩu thành công');
      pwForm.resetFields();
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
    finally { setLoading(false); }
  };

  const items = [
    { key: '1', label: 'Thông tin cá nhân', children: (
      <Form form={form} layout="vertical" onFinish={onUpdateProfile}>
        <Row gutter={24}>
          <Col xs={24} md={12}>
            <Form.Item name="name" label="Họ và tên" rules={[{ required: true }]}>
              <Input prefix={<UserOutlined />} />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="email" label="Email">
              <Input prefix={<MailOutlined />} disabled />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="phone" label="Số điện thoại"><Input prefix={<PhoneOutlined />} /></Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item name="address" label="Địa chỉ"><Input prefix={<HomeOutlined />} /></Form.Item>
          </Col>
        </Row>
        <Button type="primary" htmlType="submit" loading={loading} style={{ background: '#667eea', borderColor: '#667eea' }}>Cập nhật</Button>
      </Form>
    )},
    { key: '2', label: 'Đổi mật khẩu', children: (
      <Form form={pwForm} layout="vertical" onFinish={onChangePassword} style={{ maxWidth: 400 }}>
        <Form.Item name="currentPassword" label="Mật khẩu hiện tại" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Form.Item name="newPassword" label="Mật khẩu mới" rules={[{ required: true }, { min: 6, message: 'Tối thiểu 6 ký tự' }]}>
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} style={{ background: '#667eea', borderColor: '#667eea' }}>Đổi mật khẩu</Button>
      </Form>
    )},
  ];

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '32px 24px' }}>
      <Card style={{ borderRadius: 12, marginBottom: 24, textAlign: 'center', background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none' }}>
        <Avatar size={80} style={{ backgroundColor: '#fff', color: '#667eea', fontSize: 32 }}>{user?.name?.[0]}</Avatar>
        <Title level={3} style={{ color: '#fff', marginTop: 12, marginBottom: 4 }}>{user?.name}</Title>
        <Text style={{ color: 'rgba(255,255,255,0.8)' }}>{user?.email}</Text>
      </Card>
      <Card style={{ borderRadius: 12 }}>
        <Tabs items={items} />
      </Card>
    </div>
  );
};

export default ProfilePage;
