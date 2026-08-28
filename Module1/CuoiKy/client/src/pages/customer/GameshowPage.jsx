import { useState } from 'react';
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

export default GameshowPage;