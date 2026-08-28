const fs = require('fs');
const path = require('path');
const basePath = path.join(__dirname, '..', '..', 'client', 'src', 'pages');

const pages = {
  'admin/DashboardPage.jsx': `import { useState, useEffect } from 'react';
import { Card, Row, Col, Typography, Statistic, Spin, Table, Tag } from 'antd';
import { UserOutlined, TeamOutlined, BookOutlined, DollarOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { reportApi } from '../../api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
const { Title } = Typography;

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { reportApi.getAdminOverview().then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  return (
    <div>
      <Title level={3}>Admin Dashboard</Title>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} sm={8} md={4}><Card><Statistic title="Khách hàng" value={data?.totalUsers} prefix={<UserOutlined />} valueStyle={{ color: '#1890ff' }} /></Card></Col>
        <Col xs={12} sm={8} md={4}><Card><Statistic title="Nhà cung cấp" value={data?.totalProviders} prefix={<TeamOutlined />} valueStyle={{ color: '#722ed1' }} /></Card></Col>
        <Col xs={12} sm={8} md={4}><Card><Statistic title="Khoá học" value={data?.totalCourses} prefix={<BookOutlined />} valueStyle={{ color: '#52c41a' }} /></Card></Col>
        <Col xs={12} sm={8} md={4}><Card><Statistic title="Lượt đăng ký" value={data?.totalEnrollments} prefix={<ShoppingCartOutlined />} valueStyle={{ color: '#fa8c16' }} /></Card></Col>
        <Col xs={12} sm={8} md={4}><Card><Statistic title="Đơn hàng" value={data?.totalOrders} valueStyle={{ color: '#eb2f96' }} /></Card></Col>
        <Col xs={12} sm={8} md={4}><Card><Statistic title="Tổng doanh thu" value={data?.totalRevenue} suffix="đ" prefix={<DollarOutlined />} valueStyle={{ color: '#667eea', fontSize: 18 }} /></Card></Col>
      </Row>

      <Card title="Thống kê 6 tháng gần nhất" style={{ marginBottom: 24, borderRadius: 12 }}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data?.monthlyStats}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="revenue" fill="#667eea" name="Doanh thu (đ)" /></BarChart>
        </ResponsiveContainer>
      </Card>

      <Card title="Khoá học nổi bật nhất" style={{ borderRadius: 12 }}>
        <Table dataSource={data?.topCourses} rowKey="_id" pagination={false} columns={[
          { title: 'Tên khoá học', dataIndex: 'title' },
          { title: 'Giảng viên', dataIndex: ['provider', 'name'] },
          { title: 'Học viên', dataIndex: 'totalStudents', render: v => <Tag color="blue">{v}</Tag> },
          { title: 'Đánh giá', dataIndex: 'averageRating', render: v => v ? v.toFixed(1) + ' ⭐' : 'Chưa có' },
        ]} />
      </Card>
    </div>
  );
};

export default DashboardPage;`,

  'admin/ProviderManagementPage.jsx': `import { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Typography, message, Popconfirm } from 'antd';
import { EyeOutlined, StopOutlined, CheckOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { adminApi } from '../../api';
const { Title } = Typography;

const ProviderManagementPage = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => { adminApi.getProviders().then(res => setProviders(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const toggleDisable = async (id) => {
    try { await adminApi.disableProvider(id); message.success('Đã cập nhật trạng thái'); load(); }
    catch (err) { message.error('Lỗi'); }
  };

  const columns = [
    { title: 'Họ tên', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Số điện thoại', dataIndex: 'phone', render: p => p || '-' },
    { title: 'Trạng thái', dataIndex: 'isActive', render: a => <Tag color={a ? 'green' : 'red'}>{a ? 'Hoạt động' : 'Đã khóa'}</Tag> },
    { title: 'Ngày tham gia', dataIndex: 'createdAt', render: d => new Date(d).toLocaleDateString('vi-VN') },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" icon={<EyeOutlined />} onClick={() => navigate(\`/admin/providers/\${r._id}/reviews\`)}>Đánh giá</Button>
        <Popconfirm title={r.isActive ? "Vô hiệu hóa NCC này?" : "Kích hoạt lại?"} onConfirm={() => toggleDisable(r._id)}>
          <Button size="small" icon={r.isActive ? <StopOutlined /> : <CheckOutlined />} danger={r.isActive}>
            {r.isActive ? 'Khóa' : 'Mở'}
          </Button>
        </Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={3}>Quản lý Nhà cung cấp khoá học</Title>
      <Table columns={columns} dataSource={providers} rowKey="_id" loading={loading} />
    </div>
  );
};

export default ProviderManagementPage;`,

  'admin/ProviderApprovalPage.jsx': `import { useState, useEffect } from 'react';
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

export default ProviderApprovalPage;`,

  'admin/ProviderReviewsPage.jsx': `import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Rate, Button, Typography, Spin } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { adminApi } from '../../api';
const { Title } = Typography;

const ProviderReviewsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { adminApi.getProviderReviews(id).then(res => setReviews(res.data)).catch(() => {}).finally(() => setLoading(false)); }, [id]);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  const columns = [
    { title: 'Học viên', dataIndex: ['user', 'name'] },
    { title: 'Khoá học', dataIndex: ['course', 'title'] },
    { title: 'Rating', dataIndex: 'rating', render: r => <Rate disabled value={r} style={{ fontSize: 14 }} /> },
    { title: 'Nhận xét', dataIndex: 'comment' },
    { title: 'Ngày', dataIndex: 'createdAt', render: d => new Date(d).toLocaleDateString('vi-VN') },
  ];

  return (
    <div>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/admin/providers')} type="text" style={{ marginBottom: 16 }}>Quay lại</Button>
      <Title level={3}>Đánh giá về NCC</Title>
      <Table columns={columns} dataSource={reviews} rowKey="_id" />
    </div>
  );
};

export default ProviderReviewsPage;`,

  'admin/AdminCourseManagementPage.jsx': `import { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Typography, message, Popconfirm } from 'antd';
import { EyeOutlined, StopOutlined, CheckOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { adminApi } from '../../api';
const { Title } = Typography;

const AdminCourseManagementPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => { adminApi.getCourses().then(res => setCourses(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const toggleDisable = async (id) => {
    try { await adminApi.disableCourse(id); message.success('Đã cập nhật'); load(); }
    catch (err) { message.error('Lỗi'); }
  };

  const columns = [
    { title: 'Khoá học', dataIndex: 'title' },
    { title: 'Giảng viên', dataIndex: ['provider', 'name'] },
    { title: 'Giá', dataIndex: 'price', render: p => p === 0 ? <Tag color="green">Miễn phí</Tag> : p?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Học viên', dataIndex: 'totalStudents' },
    { title: 'Trạng thái', dataIndex: 'status', render: s => <Tag color={s === 'approved' ? 'green' : s === 'pending' ? 'orange' : 'red'}>{s}</Tag> },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" icon={<EyeOutlined />} onClick={() => navigate(\`/admin/courses/\${r._id}/content\`)}>Nội dung</Button>
        <Popconfirm title={r.status === 'disabled' ? "Kích hoạt lại?" : "Vô hiệu hóa khoá học này?"} onConfirm={() => toggleDisable(r._id)}>
          <Button size="small" icon={r.status === 'disabled' ? <CheckOutlined /> : <StopOutlined />} danger={r.status !== 'disabled'}>
            {r.status === 'disabled' ? 'Mở' : 'Khóa'}
          </Button>
        </Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <Title level={3}>Quản lý Khoá học (Admin)</Title>
      <Table columns={columns} dataSource={courses} rowKey="_id" loading={loading} />
    </div>
  );
};

export default AdminCourseManagementPage;`,

  'admin/CourseApprovalPage.jsx': `import { useState, useEffect } from 'react';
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
        <Button size="small" icon={<EyeOutlined />} onClick={() => navigate(\`/admin/courses/\${r._id}/content\`)}>Xem nội dung</Button>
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

export default CourseApprovalPage;`,

  'admin/CourseContentManagementPage.jsx': `import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Typography, Button, Spin, Tag, List } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { adminApi } from '../../api';
const { Title, Text, Paragraph } = Typography;

const CourseContentManagementPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { adminApi.getCourseContent(id).then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false)); }, [id]);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  const columns = [
    { title: '#', dataIndex: 'order', width: 60 },
    { title: 'Bài học', dataIndex: 'title' },
    { title: 'Thời lượng', dataIndex: 'duration', render: d => d + ' phút' },
    { title: 'Video URL', dataIndex: 'videoUrl', render: v => v || 'Chưa có' },
  ];

  return (
    <div>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/admin/courses')} type="text">Quay lại</Button>
      <Title level={3}>Kiểm tra nội dung: {data?.course?.title}</Title>
      <Card style={{ marginBottom: 24 }}>
        <Text type="secondary">Giảng viên: </Text><Text strong>{data?.course?.provider?.name}</Text>
        <Paragraph style={{ marginTop: 12 }}>{data?.course?.description}</Paragraph>
      </Card>
      <Card title={\`Danh sách bài giảng (\${data?.lessons?.length || 0})\`}>
        <Table columns={columns} dataSource={data?.lessons} rowKey="_id" pagination={false} />
      </Card>
    </div>
  );
};

export default CourseContentManagementPage;`,

  'admin/CustomerManagementPage.jsx': `import { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Typography, message, Popconfirm } from 'antd';
import { StopOutlined, CheckOutlined } from '@ant-design/icons';
import { adminApi } from '../../api';
const { Title } = Typography;

const CustomerManagementPage = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => { adminApi.getCustomers().then(res => setCustomers(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const toggleDisable = async (id) => {
    try { await adminApi.disableCustomer(id); message.success('Đã cập nhật'); load(); }
    catch (err) { message.error('Lỗi'); }
  };

  const columns = [
    { title: 'Họ tên', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Số điện thoại', dataIndex: 'phone', render: p => p || '-' },
    { title: 'Trạng thái', dataIndex: 'isActive', render: a => <Tag color={a ? 'green' : 'red'}>{a ? 'Hoạt động' : 'Đã khóa'}</Tag> },
    { title: 'Ngày tham gia', dataIndex: 'createdAt', render: d => new Date(d).toLocaleDateString('vi-VN') },
    { title: '', render: (_, r) => (
      <Popconfirm title={r.isActive ? "Vô hiệu hóa khách hàng này?" : "Kích hoạt lại?"} onConfirm={() => toggleDisable(r._id)}>
        <Button size="small" icon={r.isActive ? <StopOutlined /> : <CheckOutlined />} danger={r.isActive}>
          {r.isActive ? 'Khóa' : 'Mở'}
        </Button>
      </Popconfirm>
    )},
  ];

  return (
    <div>
      <Title level={3}>Quản lý Khách hàng</Title>
      <Table columns={columns} dataSource={customers} rowKey="_id" loading={loading} />
    </div>
  );
};

export default CustomerManagementPage;`,

  'admin/PaymentManagementPage.jsx': `import { useState, useEffect } from 'react';
import { Table, Tag, Typography } from 'antd';
import { adminApi } from '../../api';
const { Title } = Typography;

const PaymentManagementPage = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { adminApi.getPayments().then(res => setPayments(res.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  const columns = [
    { title: 'Mã đơn', dataIndex: '_id', render: id => id.substring(id.length - 8).toUpperCase() },
    { title: 'Khách hàng', dataIndex: ['user', 'name'] },
    { title: 'Khoá học', dataIndex: ['course', 'title'] },
    { title: 'Giá gốc', dataIndex: 'originalPrice', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Thanh toán', dataIndex: 'finalPrice', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Trạng thái', dataIndex: 'paymentStatus', render: s => <Tag color={s === 'completed' ? 'green' : 'orange'}>{s}</Tag> },
    { title: 'Ngày', dataIndex: 'createdAt', render: d => new Date(d).toLocaleString('vi-VN') },
  ];

  return (
    <div>
      <Title level={3}>Quản lý Thanh toán</Title>
      <Table columns={columns} dataSource={payments} rowKey="_id" loading={loading} />
    </div>
  );
};

export default PaymentManagementPage;`,

  'admin/OverviewReportPage.jsx': `import { useState, useEffect } from 'react';
import { Card, Row, Col, Typography, Statistic, Spin } from 'antd';
import { reportApi } from '../../api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
const { Title } = Typography;

const OverviewReportPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { reportApi.getAdminOverview().then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  return (
    <div>
      <Title level={3}>Báo cáo Tổng quan Hệ thống</Title>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col span={8}><Card><Statistic title="Tổng doanh thu" value={data?.totalRevenue} suffix="đ" valueStyle={{ color: '#667eea' }} /></Card></Col>
        <Col span={8}><Card><Statistic title="Tổng lượt học viên" value={data?.totalEnrollments} valueStyle={{ color: '#52c41a' }} /></Card></Col>
        <Col span={8}><Card><Statistic title="Tổng đơn hàng thành công" value={data?.totalOrders} valueStyle={{ color: '#722ed1' }} /></Card></Col>
      </Row>
      <Card title="Biểu đồ Doanh thu và Đăng ký theo tháng" style={{ borderRadius: 12 }}>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data?.monthlyStats}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#667eea" name="Doanh thu (đ)" />
            <Bar dataKey="enrollments" fill="#52c41a" name="Lượt đăng ký" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};

export default OverviewReportPage;`,

  'admin/NotificationManagementPage.jsx': `import { useState } from 'react';
import { Card, Form, Input, Select, Button, Typography, message } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import { adminApi } from '../../api';
const { Title } = Typography;

const NotificationManagementPage = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const res = await adminApi.sendNotification(values);
      message.success(res.data.message);
      form.resetFields();
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <Title level={3}>Gửi Thông báo</Title>
      <Card style={{ borderRadius: 12, maxWidth: 600 }}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="recipients" label="Gửi tới" rules={[{ required: true }]} initialValue="all">
            <Select options={[
              { label: 'Tất cả người dùng', value: 'all' },
              { label: 'Tất cả Khách hàng', value: 'customers' },
              { label: 'Tất cả Nhà cung cấp (NCC)', value: 'providers' },
            ]} />
          </Form.Item>
          <Form.Item name="type" label="Loại thông báo" initialValue="system">
            <Select options={[
              { label: 'Hệ thống', value: 'system' },
              { label: 'Khoá học', value: 'course' },
              { label: 'Ưu đãi', value: 'promotion' },
            ]} />
          </Form.Item>
          <Form.Item name="title" label="Tiêu đề" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="message" label="Nội dung thông báo" rules={[{ required: true }]}><Input.TextArea rows={4} /></Form.Item>
          <Button type="primary" htmlType="submit" icon={<SendOutlined />} loading={loading} style={{ background: '#667eea' }}>Gửi thông báo</Button>
        </Form>
      </Card>
    </div>
  );
};

export default NotificationManagementPage;`,

  'admin/FinancialManagementPage.jsx': `import { useState, useEffect } from 'react';
import { Card, Table, Typography, Statistic, Spin } from 'antd';
import { DollarOutlined } from '@ant-design/icons';
import { adminApi } from '../../api';
const { Title } = Typography;

const FinancialManagementPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { adminApi.getAdminFinancial().then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  const columns = [
    { title: 'Khách hàng', dataIndex: ['user', 'name'] },
    { title: 'Khoá học', dataIndex: ['course', 'title'] },
    { title: 'Giá gốc', dataIndex: 'originalPrice', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Mã giảm', dataIndex: 'discountCode', render: v => v || '-' },
    { title: 'Thực thu', dataIndex: 'finalPrice', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Ngày giao dịch', dataIndex: 'createdAt', render: d => new Date(d).toLocaleString('vi-VN') },
  ];

  return (
    <div>
      <Title level={3}>Quản lý Tài chính & Doanh thu</Title>
      <Card style={{ marginBottom: 24 }}><Statistic title="Tổng doanh thu toàn hệ thống" value={data?.totalRevenue} suffix="đ" prefix={<DollarOutlined />} valueStyle={{ color: '#667eea' }} /></Card>
      <Card title="Lịch sử Giao dịch"><Table columns={columns} dataSource={data?.orders} rowKey="_id" /></Card>
    </div>
  );
};

export default FinancialManagementPage;`,

  'admin/SupportManagementPage.jsx': `import { Typography, Card, Table, Tag } from 'antd';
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
export default SupportManagementPage;`,

  'admin/ContentManagementPage.jsx': `import { Typography, Card, Table, Tag } from 'antd';
const { Title } = Typography;

const ContentManagementPage = () => {
  return (
    <div>
      <Title level={3}>Quản lý Nội dung & Quy định</Title>
      <Card><Typography.Paragraph>Tất cả nội dung bài giảng, tài liệu đều tuân thủ chính sách kiểm duyệt của EduPress.</Typography.Paragraph></Card>
    </div>
  );
};
export default ContentManagementPage;`,

  'admin/AccessManagementPage.jsx': `import { useState, useEffect } from 'react';
import { Table, Select, Tag, Typography, message } from 'antd';
import { adminApi } from '../../api';
const { Title } = Typography;

const AccessManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => { adminApi.getAccessRoles().then(res => setUsers(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const changeRole = async (userId, role) => {
    try { await adminApi.updateAccessRole(userId, { role }); message.success('Đã cập nhật quyền'); load(); }
    catch (err) { message.error('Lỗi'); }
  };

  const columns = [
    { title: 'Họ tên', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Quyền (Role)', dataIndex: 'role', render: (r, record) => (
      <Select value={r} onChange={v => changeRole(record._id, v)} style={{ width: 140 }} options={[
        { label: 'Customer', value: 'customer' },
        { label: 'Provider', value: 'provider' },
        { label: 'Admin', value: 'admin' },
      ]} />
    )},
    { title: 'Trạng thái', dataIndex: 'isActive', render: a => <Tag color={a ? 'green' : 'red'}>{a ? 'Hoạt động' : 'Khóa'}</Tag> },
  ];

  return (
    <div>
      <Title level={3}>Quản lý Quyền Truy cập</Title>
      <Table columns={columns} dataSource={users} rowKey="_id" loading={loading} />
    </div>
  );
};

export default AccessManagementPage;`,

  'customer/GameshowPage.jsx': `import { useState } from 'react';
import { Card, Button, Typography, message, Modal } from 'antd';
import { TrophyOutlined, GiftOutlined } from '@ant-design/icons';
const { Title, Text } = Typography;

const GameshowPage = () => {
  const [spinning, setSpinning] = useState(false);
  const [prize, setPrize] = useState(null);

  const prizes = [
    'Mã giảm 50% khoá React',
    'Voucher 100k cho khoá bất kỳ',
    'Chúc bạn may mắn lần sau',
    'Mã giảm 30% cho khoá Python',
    'Phần quà đặc biệt từ EduPress',
    'Chúc bạn may mắn lần sau',
  ];

  const spin = () => {
    setSpinning(true);
    setTimeout(() => {
      const selected = prizes[Math.floor(Math.random() * prizes.length)];
      setPrize(selected);
      setSpinning(false);
    }, 2000);
  };

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', textAlign: 'center', padding: 24 }}>
      <Title level={2}><TrophyOutlined style={{ color: '#faad14' }} /> Gameshow Vòng Quay May Mắn</Title>
      <Text type="secondary" style={{ display: 'block', marginBottom: 32 }}>Quay số nhận voucher giảm giá & quà tặng hấp dẫn từ EduPress!</Text>
      
      <Card style={{ borderRadius: 16, background: 'linear-gradient(135deg, #1a1a2e, #16213e)', padding: 40 }}>
        <GiftOutlined style={{ fontSize: 80, color: '#ffd700', marginBottom: 24 }} />
        <div>
          <Button type="primary" size="large" loading={spinning} onClick={spin}
            style={{ height: 50, paddingInline: 40, borderRadius: 25, fontSize: 18, background: 'linear-gradient(135deg, #ff4e50, #f9d423)', border: 'none', fontWeight: 700 }}>
            {spinning ? 'Đang quay...' : 'QUAY NGAY!'}
          </Button>
        </div>
      </Card>

      <Modal title="🎉 KẾT QUẢ VÒNG QUAY" open={!!prize} onOk={() => setPrize(null)} onCancel={() => setPrize(null)}>
        <Title level={4} style={{ color: '#667eea', textAlign: 'center' }}>{prize}</Title>
      </Modal>
    </div>
  );
};

export default GameshowPage;`,
};

Object.entries(pages).forEach(([filePath, content]) => {
  const fullPath = path.join(basePath, filePath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log('Created:', filePath);
});

console.log('\\nAll admin & gameshow pages created!');
