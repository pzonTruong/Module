import { useState } from 'react';
import { Card, Form, Input, Select, Button, Typography, message } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import { adminApi } from '../../api';
const { Title } = Typography;

const NotificationManagementPage = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const res = await adminApi.sendNotification(values);
      message.success(res.data.message);
      form.resetFields();
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <Title level={3}>Gửi Thông báo</Title>
      <Card style={{ borderRadius: 12, maxWidth: 600 }}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="recipients" label="Gửi tới" rules={[{ required: true }]} initialValue="all">
            <Select options={[
              { label: 'Tất cả người dùng', value: 'all' },
              { label: 'Tất cả Khách hàng', value: 'customers' },
              { label: 'Tất cả Nhà cung cấp (NCC)', value: 'providers' },
            ]} />
          </Form.Item>
          <Form.Item name="type" label="Loại thông báo" initialValue="system">
            <Select options={[
              { label: 'Hệ thống', value: 'system' },
              { label: 'Khoá học', value: 'course' },
              { label: 'Ưu đãi', value: 'promotion' },
            ]} />
          </Form.Item>
          <Form.Item name="title" label="Tiêu đề" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="message" label="Nội dung thông báo" rules={[{ required: true }]}><Input.TextArea rows={4} /></Form.Item>
          <Button type="primary" htmlType="submit" icon={<SendOutlined />} loading={loading} style={{ background: '#667eea' }}>Gửi thông báo</Button>
        </Form>
      </Card>
    </div>
  );
};

export default NotificationManagementPage;