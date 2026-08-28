const fs = require('fs');
const path = require('path');
const basePath = path.join(__dirname, '..', '..', 'client', 'src', 'pages');

const pages = {
  'provider/CourseManagementPage.jsx': `import { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Typography, message, Popconfirm, Card } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, BookOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { courseApi } from '../../api';
const { Title } = Typography;

const CourseManagementPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => { courseApi.getProviderCourses().then(res => setCourses(res.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const handleDelete = async (id) => {
    try { await courseApi.deleteCourse(id); message.success('Đã xóa'); load(); }
    catch (err) { message.error('Lỗi xóa'); }
  };

  const statusColors = { draft: 'default', pending: 'processing', approved: 'success', rejected: 'error', disabled: 'warning' };
  const statusLabels = { draft: 'Nháp', pending: 'Chờ duyệt', approved: 'Đã duyệt', rejected: 'Từ chối', disabled: 'Vô hiệu' };

  const columns = [
    { title: 'Khoá học', dataIndex: 'title', render: (t, r) => <Space><img src={r.thumbnail || 'https://via.placeholder.com/40'} style={{ width: 40, height: 40, borderRadius: 4, objectFit: 'cover' }} />{t}</Space> },
    { title: 'Danh mục', dataIndex: 'category' },
    { title: 'Giá', dataIndex: 'price', render: p => p === 0 ? <Tag color="green">Miễn phí</Tag> : p?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Học viên', dataIndex: 'totalStudents' },
    { title: 'Trạng thái', dataIndex: 'status', render: s => <Tag color={statusColors[s]}>{statusLabels[s]}</Tag> },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" icon={<BookOutlined />} onClick={() => navigate(\`/provider/courses/\${r._id}/lessons\`)}>Bài giảng</Button>
        <Button size="small" icon={<EditOutlined />} onClick={() => navigate(\`/provider/courses/\${r._id}/edit\`)} />
        <Popconfirm title="Xóa khoá học này?" onConfirm={() => handleDelete(r._id)}><Button size="small" icon={<DeleteOutlined />} danger /></Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Quản lý khoá học</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/provider/courses/new')} style={{ background: '#764ba2' }}>Tạo khoá học</Button>
      </div>
      <Table columns={columns} dataSource={courses} rowKey="_id" loading={loading} />
    </div>
  );
};

export default CourseManagementPage;`,

  'provider/CourseFormPage.jsx': `import { useState, useEffect } from 'react';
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
      if (values.objectives && typeof values.objectives === 'string') values.objectives = values.objectives.split('\\n').filter(Boolean);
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
            <Input.TextArea rows={4} placeholder="Hiểu React fundamentals\\nSử dụng Hooks" />
          </Form.Item>
          <Form.Item name="thumbnail" label="Link hình thumbnail"><Input placeholder="https://..." /></Form.Item>
          <Space size="large">
            <Form.Item name="price" label="Giá (VNĐ)" initialValue={0}><InputNumber min={0} step={10000} style={{ width: 200 }} formatter={v => v?.toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',')} /></Form.Item>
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

export default CourseFormPage;`,

  'provider/LessonManagementPage.jsx': `import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Button, Space, Typography, message, Popconfirm, Card } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { lessonApi, courseApi } from '../../api';
const { Title, Text } = Typography;

const LessonManagementPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    Promise.all([lessonApi.getLessons(id), courseApi.getCourse(id)])
      .then(([l, c]) => { setLessons(l.data); setCourse(c.data); })
      .catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(load, [id]);

  const handleDelete = async (lessonId) => {
    try { await lessonApi.deleteLesson(id, lessonId); message.success('Đã xóa'); load(); }
    catch (err) { message.error('Lỗi'); }
  };

  const columns = [
    { title: '#', dataIndex: 'order', width: 60 },
    { title: 'Tiêu đề', dataIndex: 'title' },
    { title: 'Thời lượng', dataIndex: 'duration', render: d => d + ' phút' },
    { title: 'Video', dataIndex: 'videoUrl', render: v => v ? 'Có' : 'Chưa có' },
    { title: '', render: (_, r) => (
      <Space>
        <Button size="small" icon={<EditOutlined />} onClick={() => navigate(\`/provider/courses/\${id}/lessons/\${r._id}\`)} />
        <Popconfirm title="Xóa?" onConfirm={() => handleDelete(r._id)}><Button size="small" icon={<DeleteOutlined />} danger /></Popconfirm>
      </Space>
    )},
  ];

  return (
    <div>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/provider/courses')} type="text" style={{ marginBottom: 16 }}>Quay lại</Button>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <div><Title level={3} style={{ margin: 0 }}>Bài giảng</Title><Text type="secondary">{course?.title}</Text></div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate(\`/provider/courses/\${id}/lessons/new\`)} style={{ background: '#764ba2' }}>Thêm bài giảng</Button>
      </div>
      <Table columns={columns} dataSource={lessons} rowKey="_id" loading={loading} />
    </div>
  );
};

export default LessonManagementPage;`,

  'provider/LessonFormPage.jsx': `import { useState, useEffect } from 'react';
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
      navigate(\`/provider/courses/\${courseId}/lessons\`);
    } catch (err) { message.error(err.response?.data?.message || 'Lỗi'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(\`/provider/courses/\${courseId}/lessons\`)} type="text" style={{ marginBottom: 16 }}>Quay lại</Button>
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

export default LessonFormPage;`,

  'provider/DiscountManagementPage.jsx': `import { useState, useEffect } from 'react';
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

export default DiscountManagementPage;`,

  'provider/PromotionManagementPage.jsx': `import { useState, useEffect } from 'react';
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

export default PromotionManagementPage;`,

  'provider/GiftManagementPage.jsx': `import { useState, useEffect } from 'react';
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

export default GiftManagementPage;`,

  'provider/RevenueReportPage.jsx': `import { useState, useEffect } from 'react';
import { Card, Row, Col, Typography, Statistic, Table, Spin } from 'antd';
import { DollarOutlined, ShoppingCartOutlined, TeamOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { reportApi } from '../../api';
const { Title } = Typography;

const RevenueReportPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => { reportApi.getProviderRevenue().then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  const columns = [
    { title: 'Khoá học', dataIndex: 'courseTitle' },
    { title: 'Doanh thu', dataIndex: 'revenue', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Đơn hàng', dataIndex: 'orders' },
    { title: 'Học viên', dataIndex: 'students' },
    { title: '', render: (_, r) => <a onClick={() => navigate(\`/provider/revenue/\${r.courseId}\`)}>Chi tiết</a> },
  ];

  return (
    <div>
      <Title level={3}>Báo cáo doanh thu</Title>
      <Row gutter={24} style={{ marginBottom: 24 }}>
        <Col span={8}><Card><Statistic title="Tổng doanh thu" value={data?.totalRevenue} suffix="đ" prefix={<DollarOutlined />} valueStyle={{ color: '#667eea' }} /></Card></Col>
        <Col span={8}><Card><Statistic title="Tổng đơn hàng" value={data?.totalOrders} prefix={<ShoppingCartOutlined />} /></Card></Col>
        <Col span={8}><Card><Statistic title="Khoá học" value={data?.revenueByCourse?.length} prefix={<TeamOutlined />} /></Card></Col>
      </Row>
      <Card title="Doanh thu theo tháng" style={{ marginBottom: 24, borderRadius: 12 }}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data?.monthlyRevenue}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="revenue" fill="#667eea" /></BarChart>
        </ResponsiveContainer>
      </Card>
      <Card title="Doanh thu theo khoá học" style={{ borderRadius: 12 }}>
        <Table columns={columns} dataSource={data?.revenueByCourse} rowKey="courseId" pagination={false} />
      </Card>
    </div>
  );
};

export default RevenueReportPage;`,

  'provider/RevenueDetailPage.jsx': `import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Typography, Statistic, Button, Spin } from 'antd';
import { ArrowLeftOutlined, DollarOutlined } from '@ant-design/icons';
import { reportApi } from '../../api';
const { Title, Text } = Typography;

const RevenueDetailPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { reportApi.getProviderRevenueDetail(courseId).then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false)); }, [courseId]);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '60px auto' }} />;

  const columns = [
    { title: 'Khách hàng', dataIndex: ['user', 'name'] },
    { title: 'Email', dataIndex: ['user', 'email'] },
    { title: 'Giá gốc', dataIndex: 'originalPrice', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Mã giảm', dataIndex: 'discountCode', render: v => v || '-' },
    { title: 'Thanh toán', dataIndex: 'finalPrice', render: v => v?.toLocaleString('vi-VN') + 'đ' },
    { title: 'Ngày', dataIndex: 'createdAt', render: d => new Date(d).toLocaleDateString('vi-VN') },
  ];

  return (
    <div>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/provider/revenue')} type="text">Quay lại</Button>
      <Title level={3}>Chi tiết doanh thu: {data?.course?.title}</Title>
      <Card style={{ marginBottom: 24 }}><Statistic title="Tổng doanh thu" value={data?.totalRevenue} suffix="đ" prefix={<DollarOutlined />} valueStyle={{ color: '#667eea' }} /></Card>
      <Card title="Danh sách đơn hàng"><Table columns={columns} dataSource={data?.orders} rowKey="_id" /></Card>
    </div>
  );
};

export default RevenueDetailPage;`,
};

Object.entries(pages).forEach(([filePath, content]) => {
  const fullPath = path.join(basePath, filePath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log('Created:', filePath);
});

console.log('\\nAll provider pages created!');
