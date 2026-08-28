import { useState, useEffect } from 'react';
import { Table, Button, Space, Typography, message, Modal, Input, Tag } from 'antd';
import { CheckOutlined, CloseOutlined } from '@ant-design/icons';
import { adminApi } from '../../api';
const { Title, Text } = Typography;

const ProviderApprovalPage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, type: '', id: null });
  const [note, setNote] = useState('');

  const load = () => { adminApi.getPendingProviders().then(res => setRequests(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleAction = async () => {
    try {
      if (modal.type === 'approve') await adminApi.approveProvider(modal.id, { note });
      else await adminApi.rejectProvider(modal.id, { note });
      message.success('Thành công'); setModal({ open: false, type: '', id: null }); setNote(''); load();
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
  };

  const columns = [
    { title: 'Người đăng ký', dataIndex: ['user', 'name'] },
    { title: 'Email', dataIndex: ['user', 'email'] },
    { title: 'Tên công ty / NCC', dataIndex: 'companyName' },
    { title: 'Mô tả', dataIndex: 'description' },
    { title: 'Ngày gửi', dataIndex: 'createdAt', render: d => new Date(d).toLocaleDateString('vi-VN') },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" type="primary" icon={<CheckOutlined />} onClick={() => setModal({ open: true, type: 'approve', id: r._id })}>Duyệt</Button>
        <Button size="small" danger icon={<CloseOutlined />} onClick={() => setModal({ open: true, type: 'reject', id: r._id })}>Từ chối</Button>
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={3}>Duyệt NCC mới</Title>
      <Table columns={columns} dataSource={requests} rowKey="_id" loading={loading} />
      <Modal title={modal.type === 'approve' ? 'Xác nhận phê duyệt NCC' : 'Từ chối yêu cầu NCC'} open={modal.open} onCancel={() => setModal({ open: false, type: '', id: null })} onOk={handleAction}>
        <Text style={{ display: 'block', marginBottom: 12 }}>Ghi chú gửi cho người dùng:</Text>
        <Input.TextArea rows={3} value={note} onChange={e => setNote(e.target.value)} placeholder="Nhập ghi chú (nếu có)" />
      </Modal>
    </div>
  );
};

export default ProviderApprovalPage;