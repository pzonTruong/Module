import { Typography, Card, Table, Tag } from 'antd';
const { Title } = Typography;

const SupportManagementPage = () => {
  const mockTickets = [
    { id: '1', user: 'Lê Văn C', topic: 'Lỗi không phát được video bài 3', status: 'pending', date: '16/08/2026' },
    { id: '2', user: 'Nguyễn Văn A', topic: 'Yêu cầu hỗ trợ duyệt khoá học', status: 'resolved', date: '15/08/2026' },
  ];
  return (
    <div>
      <Title level={3}>Quản lý Hỗ trợ Kỹ thuật</Title>
      <Card><Table dataSource={mockTickets} rowKey="id" columns={[
        { title: 'Mã', dataIndex: 'id' }, { title: 'Người gửi', dataIndex: 'user' }, { title: 'Chủ đề', dataIndex: 'topic' },
        { title: 'Trạng thái', dataIndex: 'status', render: s => <Tag color={s === 'resolved' ? 'green' : 'orange'}>{s === 'resolved' ? 'Đã giải quyết' : 'Đang xử lý'}</Tag> },
        { title: 'Ngày', dataIndex: 'date' },
      ]} /></Card>
    </div>
  );
};
export default SupportManagementPage;