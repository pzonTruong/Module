import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout, Menu, Typography, Card, Spin, Button, List, Space, message, Tag } from 'antd';
import { PlayCircleOutlined, ArrowLeftOutlined, FileTextOutlined, ClockCircleOutlined, BookOutlined } from '@ant-design/icons';
import { lessonApi, courseApi } from '../../api';
const { Title, Text, Paragraph } = Typography;
const { Sider, Content, Header } = Layout;

const LessonPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [current, setCurrent] = useState(null);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([lessonApi.getLessons(id), courseApi.getCourse(id)])
      .then(([lessonsRes, courseRes]) => {
        setLessons(lessonsRes.data);
        setCourse(courseRes.data);
        if (lessonsRes.data.length > 0) setCurrent(lessonsRes.data[0]);
      })
      .catch(() => message.error('Lỗi tải bài học'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: 100, background: '#f5f5f5', height: '100vh' }}><Spin size="large" /></div>;

  const getEmbedUrl = (url) => {
    if (!url) return '';
    if (url.includes('youtube.com/watch')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  };

  return (
    <Layout style={{ height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar Bài Học */}
      <Sider width={340} style={{ background: '#fff', borderRight: '1px solid #e8e8e8', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', background: '#fafafa' }}>
          <Button 
            icon={<ArrowLeftOutlined />} 
            onClick={() => navigate('/my-courses')} 
            type="link" 
            style={{ padding: 0, marginBottom: 8, color: '#667eea', fontWeight: 600 }}
          >
            Quay lại khoá học của tôi
          </Button>
          <Title level={5} style={{ margin: 0, color: '#1a1a2e', lineHeight: 1.4 }} ellipsis={{ rows: 2 }}>
            {course?.title}
          </Title>
          <Tag color="blue" style={{ marginTop: 8 }}>{lessons.length} bài học</Tag>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <Menu 
            mode="inline" 
            selectedKeys={[current?._id]}
            style={{ borderRight: 0 }}
            items={lessons.map((l, i) => ({
              key: l._id, 
              icon: <PlayCircleOutlined style={{ fontSize: 16 }} />,
              label: (
                <div style={{ padding: '4px 0', lineHeight: 1.3 }}>
                  <div style={{ fontWeight: current?._id === l._id ? 600 : 400 }}>
                    Bài {i + 1}: {l.title}
                  </div>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    <ClockCircleOutlined style={{ marginRight: 4 }} />{l.duration} phút
                  </Text>
                </div>
              ),
            }))}
            onClick={({ key }) => setCurrent(lessons.find(l => l._id === key))}
          />
        </div>
      </Sider>

      {/* Nội dung Bài Học & Video */}
      <Layout style={{ height: '100vh', overflowY: 'auto', background: '#0f172a' }}>
        <Content style={{ padding: '24px 32px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
          {current ? (
            <div>
              {/* Khung Video hiển thị tràn đẹp */}
              <div style={{ 
                position: 'relative', 
                paddingTop: '56.25%', 
                background: '#000', 
                borderRadius: 12, 
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                marginBottom: 24
              }}>
                {current.videoUrl ? (
                  <iframe 
                    src={getEmbedUrl(current.videoUrl)} 
                    title={current.title}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen 
                  />
                ) : (
                  <div style={{ 
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    color: '#94a3b8' 
                  }}>
                    <BookOutlined style={{ fontSize: 48, marginBottom: 12 }} />
                    <Text style={{ color: '#94a3b8' }}>Bài học này chưa cập nhật video</Text>
                  </div>
                )}
              </div>

              {/* Thông tin bài học bên dưới Video */}
              <Card style={{ borderRadius: 12, background: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}>
                <Title level={3} style={{ color: '#f8fafc', marginTop: 0 }}>{current.title}</Title>
                <Space style={{ marginBottom: 16 }}>
                  <Tag icon={<ClockCircleOutlined />} color="purple">{current.duration} phút</Tag>
                </Space>
                
                <Paragraph style={{ color: '#cbd5e1', fontSize: 15, lineHeight: 1.6 }}>
                  {current.description || 'Chưa có mô tả cho bài học này.'}
                </Paragraph>

                {current.documents?.length > 0 && (
                  <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid #334155' }}>
                    <Title level={5} style={{ color: '#f8fafc' }}>Tài liệu đính kèm</Title>
                    <List 
                      dataSource={current.documents} 
                      renderItem={doc => (
                        <List.Item style={{ borderBottom: '1px solid #334155' }}>
                          <a href={doc.url} target="_blank" rel="noreferrer" style={{ color: '#38bdf8', fontSize: 14 }}>
                            <FileTextOutlined style={{ marginRight: 8 }} /> {doc.name}
                          </a>
                        </List.Item>
                      )} 
                    />
                  </div>
                )}
              </Card>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: 100, color: '#94a3b8' }}>
              <Text style={{ color: '#94a3b8' }}>Vui lòng chọn một bài học từ danh sách bên trái.</Text>
            </div>
          )}
        </Content>
      </Layout>
    </Layout>
  );
};

export default LessonPage;