import React, { useState, useEffect } from 'react';
import { LifeBuoy, Tag, Send, CheckCircle2 } from 'lucide-react';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function SupportPromotions() {
  const { user, token } = useAuth();
  const [promotions, setPromotions] = useState([]);
  const [tickets, setTickets] = useState([]);

  // Ticket form
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [ticketSent, setTicketSent] = useState(false);

  useEffect(() => {
    fetchData();
  }, [user, token]);

  const fetchData = async () => {
    try {
      const promoData = await apiFetch('/promotions');
      const ticketData = await apiFetch('/support', {}, token);
      setPromotions(promoData);
      setTickets(ticketData);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!subject || !message) return;
    try {
      await apiFetch('/support', {
        method: 'POST',
        body: JSON.stringify({ subject, message })
      }, token);
      setSubject('');
      setMessage('');
      setTicketSent(true);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
      {/* Active Promotions */}
      <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag color="var(--primary-color)" /> Chương Trình Khuyến Mãi & Ưu Đãi
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {promotions.map(p => (
            <div key={p.id} style={{ border: '2px dashed var(--primary-light)', padding: '16px', borderRadius: '10px', background: '#F6F7F9' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary-color)', letterSpacing: '1px' }}>
                  {p.code}
                </span>
                <span style={{ background: 'var(--primary-color)', color: '#fff', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '700' }}>
                  Giảm {p.discountPercent}%
                </span>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--text-dark)', marginTop: '8px' }}>{p.description}</p>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px' }}>Hạn dùng: {p.validUntil}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Customer Support */}
      <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <LifeBuoy color="var(--primary-color)" /> Gửi Yêu Cầu Hỗ Trợ Kỹ Thuật
        </h2>

        {ticketSent && (
          <p style={{ padding: '10px', background: '#EAF9F1', color: '#2CC56F', borderRadius: '8px', marginBottom: '16px' }}>
            <CheckCircle2 size={16} inline /> Yêu cầu hỗ trợ của bạn đã được gửi tới đội ngũ kỹ thuật!
          </p>
        )}

        <form onSubmit={handleCreateTicket} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
          <div>
            <label style={{ fontSize: '13px', fontWeight: '700' }}>Vấn đề cần hỗ trợ:</label>
            <input type="text" placeholder="VD: Hướng dẫn thanh toán qua thẻ..." value={subject} onChange={e => setSubject(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-solid)', marginTop: '4px' }} />
          </div>

          <div>
            <label style={{ fontSize: '13px', fontWeight: '700' }}>Chi tiết nội dung:</label>
            <textarea rows={3} placeholder="Mô tả cụ thể thắc mắc của bạn..." value={message} onChange={e => setMessage(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-solid)', marginTop: '4px' }} />
          </div>

          <button type="submit" className="btn-primary">
            <Send size={16} /> Gửi Yêu Cầu
          </button>
        </form>

        <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>Yêu cầu đã gửi ({tickets.length})</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {tickets.map(t => (
            <div key={t.id} style={{ borderBottom: '1px solid var(--border-solid)', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: '700' }}>
                <span>{t.subject}</span>
                <span className={`badge badge-${t.status}`}>{t.status}</span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>{t.message}</p>
              {t.reply && (
                <div style={{ background: '#F6F7F9', padding: '8px 12px', borderRadius: '6px', marginTop: '8px', fontSize: '13px' }}>
                  <strong>Phản hồi từ Admin:</strong> {t.reply}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
