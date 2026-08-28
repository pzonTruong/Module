import { useState, useEffect } from 'react';
import { List, Badge, Typography, Button, Card, Spin, Empty, Space, Tag } from 'antd';
import { BellOutlined, CheckOutlined } from '@ant-design/icons';
import { notificationApi } from '../../api';
const { Title, Text } = Typography;

const NotificationsPage = () => {
  const [data, setData] = useState({ notifications: [], unreadCount: 0 });
  const [loading, setLoading] = useState(true);

  const load = () => {
    notificationApi.getNotifications().then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const markRead = async (id) => {
    await notificationApi.markAsRead(id);
    load();
  };

  const markAllRead = async () => {
    await notificationApi.markAllAsRead();
    load();
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0 }}>Thông báo <Badge count={data.unreadCount} /></Title>
        {data.unreadCount > 0 && <Button icon={<CheckOutlined />} onClick={markAllRead}>Đánh dấu tất cả đã đọc</Button>}
      </div>
      {loading ? <Spin /> : data.notifications.length === 0 ? <Empty description="Không có thông báo" /> : (
        <List dataSource={data.notifications} renderItem={n => (
          <Card style={{ marginBottom: 12, borderRadius: 8, borderLeft: n.isRead ? '3px solid #d9d9d9' : '3px solid #667eea', background: n.isRead ? '#fafafa' : '#fff' }}
            size="small">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <Tag color={n.type === 'system' ? 'blue' : n.type === 'course' ? 'green' : n.type === 'promotion' ? 'orange' : 'default'}>{n.type}</Tag>
                <Text strong>{n.title}</Text>
                <br /><Text type="secondary">{n.message}</Text>
                <br /><Text type="secondary" style={{ fontSize: 12 }}>{new Date(n.createdAt).toLocaleString('vi-VN')}</Text>
              </div>
              {!n.isRead && <Button size="small" type="link" onClick={() => markRead(n._id)}>Đã đọc</Button>}
            </div>
          </Card>
        )} />
      )}
    </div>
  );
};

export default NotificationsPage;