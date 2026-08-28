import { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Typography, message, Popconfirm, Modal, Form, Input, InputNumber, Select, DatePicker } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { promotionApi, courseApi } from '../../api';
import dayjs from 'dayjs';
const { Title } = Typography;
const { RangePicker } = DatePicker;

const PromotionManagementPage = () => {
  const [promotions, setPromotions] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const load = () => { promotionApi.getPromotions().then(res => setPromotions(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(() => { load(); courseApi.getProviderCourses().then(res => setCourses(res.data)).catch(() => {}); }, []);

  const onSubmit = async (values) => {
    try {
      const data = { ...values, startDate: values.dateRange[0].toISOString(), endDate: values.dateRange[1].toISOString() };
      delete data.dateRange;
      if (editing) { await promotionApi.updatePromotion(editing._id, data); } else { await promotionApi.createPromotion(data); }
      message.success('Thành công'); setModal(false); form.resetFields(); setEditing(null); load();
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
  };

  const columns = [
    { title: 'Tên', dataIndex: 'title' },
    { title: 'Loại', dataIndex: 'type', render: t => t === 'time_based' ? 'Theo thời gian' : 'Theo lượt ĐK' },
    { title: 'Giảm', dataIndex: 'discountPercentage', render: v => v + '%' },
    { title: 'Thời gian', render: (_, r) => new Date(r.startDate).toLocaleDateString('vi-VN') + ' - ' + new Date(r.endDate).toLocaleDateString('vi-VN') },
    { title: 'Trạng thái', dataIndex: 'isActive', render: a => <Tag color={a ? 'green' : 'red'}>{a ? 'Hoạt động' : 'Tắt'}</Tag> },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" icon={<EditOutlined />} onClick={() => { setEditing(r); form.setFieldsValue({...r, dateRange: [dayjs(r.startDate), dayjs(r.endDate)]}); setModal(true); }} />
        <Popconfirm title="Xóa?" onConfirm={async () => { await promotionApi.deletePromotion(r._id); load(); }}><Button size="small" icon={<DeleteOutlined />} danger /></Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Chương trình ưu đãi</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditing(null); form.resetFields(); setModal(true); }} style={{ background: '#764ba2' }}>Tạo chương trình</Button>
      </div>
      <Table columns={columns} dataSource={promotions} rowKey="_id" loading={loading} />
      <Modal title={editing ? 'Sửa chương trình' : 'Tạo chương trình'} open={modal} onCancel={() => setModal(false)} onOk={() => form.submit()} width={600}>
        <Form form={form} layout="vertical" onFinish={onSubmit}>
          <Form.Item name="title" label="Tên chương trình" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="description" label="Mô tả"><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="type" label="Loại" initialValue="time_based"><Select options={[{ label: 'Theo thời gian', value: 'time_based' }, { label: 'Theo lượt đăng ký', value: 'enrollment_based' }]} /></Form.Item>
          <Form.Item name="discountPercentage" label="Phần trăm giảm" rules={[{ required: true }]}><InputNumber min={0} max={100} suffix="%" style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="dateRange" label="Thời gian" rules={[{ required: true }]}><RangePicker style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="courses" label="Áp dụng cho khoá học"><Select mode="multiple" options={courses.map(c => ({ label: c.title, value: c._id }))} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default PromotionManagementPage;