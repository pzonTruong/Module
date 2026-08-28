import { useState } from 'react';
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

export default AccountDeletionPage;