import { useState, useEffect } from 'react';
import { Table, Button, Space, Typography, message, Modal, Input } from 'antd';
import { CheckOutlined, CloseOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { adminApi } from '../../api';
const { Title, Text } = Typography;

const CourseApprovalPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, id: null });
  const [note, setNote] = useState('');
  const navigate = useNavigate();

  const load = () => { adminApi.getPendingCourses().then(res => setCourses(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleApprove = async (id) => {
    try { await adminApi.approveCourse(id); message.success('Đã duyệt khoá học'); load(); }
    catch (err) { message.error('Lỗi'); }
  };

  const handleReject = async () => {
    try { await adminApi.rejectCourse(modal.id, { note }); message.success('Đã từ chối'); setModal({ open: false, id: null }); setNote(''); load(); }
    catch (err) { message.error('Lỗi'); }
  };

  const columns = [
    { title: 'Tên khoá học', dataIndex: 'title' },
    { title: 'Giảng viên', dataIndex: ['provider', 'name'] },
    { title: 'Giá', dataIndex: 'price', render: p => p === 0 ? 'Miễn phí' : p?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Danh mục', dataIndex: 'category' },
    { title: 'Ngày tạo', dataIndex: 'createdAt', render: d => new Date(d).toLocaleDateString('vi-VN') },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" icon={<EyeOutlined />} onClick={() => navigate(`/admin/courses/${r._id}/content`)}>Xem nội dung</Button>
        <Button size="small" type="primary" icon={<CheckOutlined />} onClick={() => handleApprove(r._id)}>Duyệt</Button>
        <Button size="small" danger icon={<CloseOutlined />} onClick={() => setModal({ open: true, id: r._id })}>Từ chối</Button>
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={3}>Duyệt Khoá học mới</Title>
      <Table columns={columns} dataSource={courses} rowKey="_id" loading={loading} />
      <Modal title="Từ chối khoá học" open={modal.open} onCancel={() => setModal({ open: false, id: null })} onOk={handleReject}>
        <Text style={{ display: 'block', marginBottom: 12 }}>Lý do từ chối:</Text>
        <Input.TextArea rows={3} value={note} onChange={e => setNote(e.target.value)} />
      </Modal>
    </div>
  );
};

export default CourseApprovalPage;