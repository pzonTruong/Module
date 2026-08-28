import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Input, InputNumber, Button, Card, Typography, message } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { lessonApi } from '../../api';
const { Title } = Typography;

const LessonFormPage = () => {
  const { id: courseId, lid } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const isEdit = lid && lid !== 'new';

  useEffect(() => {
    if (isEdit) lessonApi.getLesson(courseId, lid).then(res => form.setFieldsValue(res.data)).catch(() => {});
  }, [lid]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      if (isEdit) { await lessonApi.updateLesson(courseId, lid, values); message.success('Cập nhật thành công'); }
      else { await lessonApi.createLesson(courseId, values); message.success('Tạo thành công'); }
      navigate(`/provider/courses/${courseId}/lessons`);
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(`/provider/courses/${courseId}/lessons`)} type="text" style={{ marginBottom: 16 }}>Quay lại</Button>
      <Title level={3}>{isEdit ? 'Chỉnh sửa bài giảng' : 'Thêm bài giảng mới'}</Title>
      <Card style={{ borderRadius: 12, maxWidth: 700 }}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="title" label="Tiêu đề" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="description" label="Mô tả"><Input.TextArea rows={3} /></Form.Item>
          <Form.Item name="videoUrl" label="Link video (YouTube, Vimeo...)"><Input placeholder="https://youtube.com/..." /></Form.Item>
          <Form.Item name="duration" label="Thời lượng (phút)" initialValue={30}><InputNumber min={1} /></Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} style={{ background: '#764ba2' }}>{isEdit ? 'Cập nhật' : 'Thêm bài giảng'}</Button>
        </Form>
      </Card>
    </div>
  );
};

export default LessonFormPage;