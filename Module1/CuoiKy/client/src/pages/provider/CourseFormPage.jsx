import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Input, InputNumber, Select, Button, Card, Typography, message, Space } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { courseApi } from '../../api';
const { Title } = Typography;

const CourseFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const isEdit = !!id;

  useEffect(() => {
    if (isEdit) courseApi.getCourse(id).then(res => form.setFieldsValue(res.data)).catch(() => message.error('Lỗi'));
  }, [id]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      if (values.objectives && typeof values.objectives === 'string') values.objectives = values.objectives.split('\n').filter(Boolean);
      if (isEdit) { await courseApi.updateCourse(id, values); message.success('Cập nhật thành công'); }
      else { await courseApi.createCourse(values); message.success('Tạo thành công. Khoá học sẽ chờ Admin duyệt.'); }
      navigate('/provider/courses');
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/provider/courses')} type="text" style={{ marginBottom: 16 }}>Quay lại</Button>
      <Title level={3}>{isEdit ? 'Chỉnh sửa khoá học' : 'Tạo khoá học mới'}</Title>
      <Card style={{ borderRadius: 12, maxWidth: 800 }}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="title" label="Tên khoá học" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="description" label="Mô tả"><Input.TextArea rows={4} /></Form.Item>
          <Form.Item name="objectives" label="Mục tiêu (mỗi dòng 1 mục tiêu)">
            <Input.TextArea rows={4} placeholder="Hiểu React fundamentals\nSử dụng Hooks" />
          </Form.Item>
          <Form.Item name="thumbnail" label="Link hình thumbnail"><Input placeholder="https://..." /></Form.Item>
          <Space size="large">
            <Form.Item name="price" label="Giá (VNĐ)" initialValue={0}><InputNumber min={0} step={10000} style={{ width: 200 }} formatter={v => v?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')} /></Form.Item>
            <Form.Item name="category" label="Danh mục" initialValue="Chung">
              <Select style={{ width: 200 }} options={['Lập trình Web', 'Lập trình', 'Mobile', 'Data Science', 'DevOps', 'Thiết kế', 'Ngoại ngữ', 'Chung'].map(c => ({ label: c, value: c }))} />
            </Form.Item>
          </Space>
          <Button type="primary" htmlType="submit" loading={loading} style={{ background: '#764ba2' }}>{isEdit ? 'Cập nhật' : 'Tạo khoá học'}</Button>
        </Form>
      </Card>
    </div>
  );
};

export default CourseFormPage;