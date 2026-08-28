import { useState, useEffect } from 'react';
import { Row, Col, Card, Typography, Input, Select, Slider, Tag, Rate, Spin, Pagination, Empty, Button } from 'antd';
import { SearchOutlined, TeamOutlined, FilterOutlined } from '@ant-design/icons';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { courseApi } from '../../api';

const { Title, Text } = Typography;

const AllCoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [categories, setCategories] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';
  const page = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    courseApi.getCategories().then(res => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    courseApi.getCourses({ search, category, sort, page, limit: 12 })
      .then(res => { setCourses(res.data.courses); setTotal(res.data.total); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search, category, sort, page]);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value); else params.delete(key);
    if (key !== 'page') params.delete('page');
    setSearchParams(params);
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
      <Title level={2}>Tất cả khoá học</Title>
      <Card style={{ marginBottom: 24, borderRadius: 12 }}>
        <Row gutter={16} align="middle">
          <Col flex="auto">
            <Input placeholder="Tìm kiếm khoá học..." prefix={<SearchOutlined />} value={search}
              onChange={e => updateParam('search', e.target.value)} allowClear size="large" />
          </Col>
          <Col>
            <Select placeholder="Danh mục" allowClear style={{ width: 180 }} value={category || undefined}
              onChange={v => updateParam('category', v)} options={categories.map(c => ({ label: c, value: c }))} />
          </Col>
          <Col>
            <Select placeholder="Sắp xếp" allowClear style={{ width: 180 }} value={sort || undefined}
              onChange={v => updateParam('sort', v)}
              options={[
                { label: 'Phổ biến nhất', value: 'popular' },
                { label: 'Đánh giá cao', value: 'rating' },
                { label: 'Giá tăng dần', value: 'price_asc' },
                { label: 'Giá giảm dần', value: 'price_desc' },
              ]} />
          </Col>
        </Row>
      </Card>

      <Text type="secondary" style={{ marginBottom: 16, display: 'block' }}>Tìm thấy {total} khoá học</Text>

      {loading ? <div style={{ textAlign: 'center', padding: 60 }}><Spin size="large" /></div> : courses.length === 0 ? <Empty description="Không tìm thấy khoá học" /> : (
        <>
          <Row gutter={[24, 24]}>
            {courses.map(course => (
              <Col xs={24} sm={12} md={8} lg={6} key={course._id}>
                <Card hoverable onClick={() => navigate(`/courses/${course._id}`)}
                  style={{ borderRadius: 12, overflow: 'hidden', height: '100%' }}
                  cover={
                    <div style={{ position: 'relative', paddingTop: '56%' }}>
                      <img src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400'} alt={course.title}
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                      {course.price === 0 && <Tag color="green" style={{ position: 'absolute', top: 8, left: 8 }}>Miễn phí</Tag>}
                    </div>
                  }>
                  <Tag color="blue" style={{ marginBottom: 8 }}>{course.category}</Tag>
                  <Title level={5} ellipsis={{ rows: 2 }} style={{ minHeight: 44, marginBottom: 8 }}>{course.title}</Title>
                  <Text type="secondary" style={{ fontSize: 13 }}>{course.provider?.name}</Text>
                  <div style={{ marginTop: 8 }}>
                    <Rate disabled defaultValue={course.averageRating} style={{ fontSize: 13 }} />
                    <Text type="secondary" style={{ fontSize: 12, marginLeft: 8 }}>({course.totalReviews})</Text>
                  </div>
                  <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text strong style={{ fontSize: 16, color: course.price === 0 ? '#52c41a' : '#667eea' }}>
                      {course.price === 0 ? 'Miễn phí' : `${course.price.toLocaleString('vi-VN')}đ`}
                    </Text>
                    <Text type="secondary" style={{ fontSize: 12 }}><TeamOutlined /> {course.totalStudents}</Text>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Pagination current={page} total={total} pageSize={12} onChange={p => updateParam('page', p)} showSizeChanger={false} />
          </div>
        </>
      )}
    </div>
  );
};

export default AllCoursesPage;
