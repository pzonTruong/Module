import React, { useState, useEffect } from 'react';
import { LifeBuoy, Send, CheckCircle2, MessageCircle, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function SupportPage() {
  const { user, token } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState('general');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      setTickets([]);
      navigate('/login');
      return;
    }
    fetchTickets();
  }, [user, token]);

  const fetchTickets = async () => {
    try {
      const data = await apiFetch('/support', {}, token);
      setTickets(data);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    try {
      setSending(true);
      await apiFetch('/support', { method: 'POST', body: JSON.stringify({ subject: `[${category.toUpperCase()}] ${subject}`, message }) }, token);
      setSent(true);
      setSubject(''); setMessage(''); setCategory('general');
      setTimeout(() => setSent(false), 3000);
      fetchTickets();
    } catch (err) { alert(err.message); }
    finally { setSending(false); }
  };

  const categories = [
    { value: 'general', label: 'Thắc mắc chung' },
    { value: 'booking', label: 'Vấn đề đặt xe / hủy đặt' },
    { value: 'payment', label: 'Vấn đề thanh toán' },
    { value: 'vehicle', label: 'Vấn đề về xe' },
    { value: 'account', label: 'Vấn đề tài khoản' },
  ];

  return (
    <div>
      <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px' }}>Trung Tâm Hỗ Trợ</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '28px', fontSize: '14px' }}>Chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px', alignItems: 'start' }}>
        {/* Left: FAQ Quick Links + Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Quick Help */}
          <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Câu Hỏi Thường Gặp</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                'Làm thế nào để hủy đặt xe và được hoàn tiền?',
                'Tôi có thể thay đổi ngày thuê sau khi đặt không?',
                'Chính sách bảo hiểm thuê xe của Morent là gì?',
                'Mã khuyến mãi có điều kiện sử dụng như thế nào?',
              ].map(q => (
                <div key={q} style={{ padding: '12px 16px', background: '#F6F7F9', borderRadius: '8px', fontSize: '14px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{q}</span>
                  <ChevronDown size={16} color="var(--text-secondary)" />
                </div>
              ))}
            </div>
          </div>

          {/* Submit Ticket Form */}
          <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LifeBuoy color="var(--primary-color)" size={18} /> Gửi Yêu Cầu Hỗ Trợ
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>Đội ngũ kỹ thuật sẽ phản hồi trong vòng 24 giờ</p>

            {sent && (
              <div style={{ padding: '12px 16px', background: '#EAF9F1', color: '#2CC56F', borderRadius: '8px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                <CheckCircle2 size={16} /> Yêu cầu của bạn đã được gửi thành công!
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>Danh mục vấn đề:</label>
                <select value={category} onChange={e => setCategory(e.target.value)} style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '14px', outline: 'none', background: '#F6F7F9' }}>
                  {categories.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>Tiêu đề vấn đề:</label>
                <input type="text" placeholder="Mô tả ngắn gọn vấn đề..." value={subject} onChange={e => setSubject(e.target.value)} required style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '14px', outline: 'none' }} />
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>Nội dung chi tiết:</label>
                <textarea rows={4} placeholder="Mô tả đầy đủ vấn đề bạn gặp phải..." value={message} onChange={e => setMessage(e.target.value)} required style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '14px', outline: 'none', resize: 'vertical', fontFamily: 'inherit' }} />
              </div>

              <button type="submit" className="btn-primary" style={{ padding: '12px' }} disabled={sending}>
                <Send size={16} /> {sending ? 'Đang gửi...' : 'Gửi Yêu Cầu Hỗ Trợ'}
              </button>
            </form>
          </div>
        </div>

        {/* Right: Ticket History */}
        <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageCircle size={18} color="var(--primary-color)" /> Lịch Sử Yêu Cầu ({tickets.length})
          </h3>

          {tickets.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', textAlign: 'center', padding: '20px 0' }}>Chưa có yêu cầu hỗ trợ nào.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '600px', overflowY: 'auto' }}>
              {tickets.map(t => (
                <div key={t.id} style={{ border: '1px solid var(--border-solid)', borderRadius: '8px', overflow: 'hidden' }}>
                  <div onClick={() => setExpandedId(expandedId === t.id ? null : t.id)} style={{ padding: '14px 16px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#FAFBFC' }}>
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                      <div style={{ fontSize: '14px', fontWeight: '600', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.subject}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                        <span className={`badge ${t.status === 'resolved' ? 'badge-approved' : 'badge-pending'}`}>{t.status === 'resolved' ? 'Đã giải quyết' : 'Đang xử lý'}</span>
                        <span style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <Clock size={10} /> {new Date(t.createdAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                    </div>
                    {expandedId === t.id ? <ChevronUp size={16} color="var(--text-secondary)" /> : <ChevronDown size={16} color="var(--text-secondary)" />}
                  </div>

                  {expandedId === t.id && (
                    <div style={{ padding: '14px 16px', borderTop: '1px solid var(--border-solid)' }}>
                      <p style={{ fontSize: '13px', color: 'var(--text-dark)', marginBottom: '12px', lineHeight: '1.6' }}>{t.message}</p>
                      {t.reply ? (
                        <div style={{ background: '#EEF3FF', padding: '10px 14px', borderRadius: '8px', fontSize: '13px' }}>
                          <strong style={{ color: 'var(--primary-color)' }}>Phản hồi từ Morent:</strong>
                          <p style={{ marginTop: '4px', color: 'var(--text-dark)', lineHeight: '1.6' }}>{t.reply}</p>
                        </div>
                      ) : (
                        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', fontStyle: 'italic' }}>Đang chờ phản hồi từ đội ngũ hỗ trợ...</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
