import { useState } from 'react';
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

export default CourseReviewPage;