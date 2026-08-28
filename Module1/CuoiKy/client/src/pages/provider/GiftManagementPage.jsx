import { useState, useEffect } from 'react';
import { Table, Button, Space, Typography, message, Popconfirm, Modal, Form, Input, InputNumber, Select } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { giftApi, courseApi } from '../../api';
const { Title } = Typography;

const GiftManagementPage = () => {
  const [gifts, setGifts] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const load = () => { giftApi.getGifts().then(res => setGifts(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(() => { load(); courseApi.getProviderCourses().then(res => setCourses(res.data)).catch(() => {}); }, []);

  const onSubmit = async (values) => {
    try {
      if (editing) await giftApi.updateGift(editing._id, values); else await giftApi.createGift(values);
      message.success('Thành công'); setModal(false); form.resetFields(); setEditing(null); load();
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
  };

  const columns = [
    { title: 'Tên quà', dataIndex: 'name' },
    { title: 'Khoá học', dataIndex: 'course', render: c => c?.title || '-' },
    { title: 'Số lượng', render: (_, r) => r.remaining + '/' + r.quantity },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" icon={<EditOutlined />} onClick={() => { setEditing(r); form.setFieldsValue({...r, course: r.course?._id}); setModal(true); }} />
        <Popconfirm title="Xóa?" onConfirm={async () => { await giftApi.deleteGift(r._id); load(); }}><Button size="small" icon={<DeleteOutlined />} danger /></Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Quà tặng</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditing(null); form.resetFields(); setModal(true); }} style={{ background: '#764ba2' }}>Thêm quà</Button>
      </div>
      <Table columns={columns} dataSource={gifts} rowKey="_id" loading={loading} />
      <Modal title={editing ? 'Sửa quà tặng' : 'Thêm quà tặng'} open={modal} onCancel={() => setModal(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={onSubmit}>
          <Form.Item name="name" label="Tên quà" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="description" label="Mô tả"><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="course" label="Khoá học"><Select allowClear options={courses.map(c => ({ label: c.title, value: c._id }))} /></Form.Item>
          <Form.Item name="quantity" label="Số lượng" initialValue={10}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default GiftManagementPage;