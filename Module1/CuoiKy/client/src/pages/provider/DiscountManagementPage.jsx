import { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Typography, message, Popconfirm, Modal, Form, Input, InputNumber, Select, DatePicker } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { discountApi, courseApi } from '../../api';
import dayjs from 'dayjs';
const { Title } = Typography;

const DiscountManagementPage = () => {
  const [discounts, setDiscounts] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const load = () => { discountApi.getDiscounts().then(res => setDiscounts(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(() => { load(); courseApi.getProviderCourses().then(res => setCourses(res.data)).catch(() => {}); }, []);

  const onSubmit = async (values) => {
    try {
      if (editing) { await discountApi.updateDiscount(editing._id, values); message.success('Cập nhật'); }
      else { await discountApi.createDiscount(values); message.success('Tạo'); }
      setModal(false); form.resetFields(); setEditing(null); load();
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
  };

  const columns = [
    { title: 'Mã', dataIndex: 'code', render: c => <Tag color="blue">{c}</Tag> },
    { title: 'Loại', dataIndex: 'type', render: t => t === 'percentage' ? 'Phần trăm' : 'Cố định' },
    { title: 'Giá trị', render: (_, r) => r.type === 'percentage' ? r.value + '%' : r.value?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Đã dùng', render: (_, r) => r.usedCount + '/' + r.maxUses },
    { title: 'Hết hạn', dataIndex: 'expiresAt', render: d => new Date(d).toLocaleDateString('vi-VN') },
    { title: 'Khoá học', dataIndex: 'course', render: c => c?.title || 'Tất cả' },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" icon={<EditOutlined />} onClick={() => { setEditing(r); form.setFieldsValue({...r, expiresAt: dayjs(r.expiresAt), course: r.course?._id || null}); setModal(true); }} />
        <Popconfirm title="Xóa?" onConfirm={async () => { await discountApi.deleteDiscount(r._id); load(); }}><Button size="small" icon={<DeleteOutlined />} danger /></Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Mã giảm giá</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditing(null); form.resetFields(); setModal(true); }} style={{ background: '#764ba2' }}>Tạo mã</Button>
      </div>
      <Table columns={columns} dataSource={discounts} rowKey="_id" loading={loading} />
      <Modal title={editing ? 'Sửa mã giảm giá' : 'Tạo mã giảm giá'} open={modal} onCancel={() => setModal(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={onSubmit}>
          <Form.Item name="code" label="Mã" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="type" label="Loại" initialValue="percentage"><Select options={[{ label: 'Phần trăm (%)', value: 'percentage' }, { label: 'Cố định (VNĐ)', value: 'fixed' }]} /></Form.Item>
          <Form.Item name="value" label="Giá trị" rules={[{ required: true }]}><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="maxUses" label="Số lượt tối đa" initialValue={100}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="expiresAt" label="Ngày hết hạn" rules={[{ required: true }]}><DatePicker style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="course" label="Áp dụng cho khoá học">
            <Select allowClear placeholder="Tất cả khoá học" options={courses.map(c => ({ label: c.title, value: c._id }))} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DiscountManagementPage;