import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  Send,
  MessageSquare,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  PlusCircle,
  User,
  Headphones,
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './support.css';

const categories = [
  { value: 'TECHNICAL', label: 'Hỗ trợ kỹ thuật & Nền tảng' },
  { value: 'ACCOUNT', label: 'Vấn đề tài khoản & Bảo mật' },
  { value: 'DATA_ANALYSIS', label: 'Phân tích dữ liệu & Biểu đồ' },
  { value: 'PRICE_ALERT', label: 'Tính năng Cảnh báo giá' },
  { value: 'GENERAL', label: 'Thắc mắc chung khác' },
];

const priorities = [
  { value: 'LOW', label: 'Thấp (Low)' },
  { value: 'MEDIUM', label: 'Bình thường (Medium)' },
  { value: 'HIGH', label: 'Cao (High)' },
  { value: 'URGENT', label: 'Khẩn cấp (Urgent)' },
];

const SupportPage = () => {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form states
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('TECHNICAL');
  const [priority, setPriority] = useState('MEDIUM');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Reply state
  const [replyMessage, setReplyMessage] = useState('');
  const [sendingReply, setSendingReply] = useState(false);

  const loadTickets = async () => {
    try {
      setLoading(true);
      const res = await api.get('/support');
      if (res.data.success) {
        setTickets(res.data.data);
        if (res.data.data.length > 0 && !selectedTicket) {
          setSelectedTicket(res.data.data[0]);
        }
      }
    } catch (err) {
      console.error('Failed to load tickets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!subject || !description) {
      toast.error('Vui lòng điền tiêu đề và nội dung yêu cầu hỗ trợ');
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.post('/support', {
        subject,
        category,
        priority,
        description,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        setSubject('');
        setDescription('');
        loadTickets();
        setSelectedTicket(res.data.data);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gửi yêu cầu thất bại');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyMessage.trim() || !selectedTicket) return;

    try {
      setSendingReply(true);
      const res = await api.post(`/support/${selectedTicket._id}/reply`, {
        message: replyMessage,
      });

      if (res.data.success) {
        toast.success('Đã gửi phản hồi');
        setReplyMessage('');
        setSelectedTicket(res.data.data);
        loadTickets();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi gửi phản hồi');
    } finally {
      setSendingReply(false);
    }
  };

  return (
    <div className="support-page">
      <div className="support-header">
        <div className="auth-badge">
          <ShieldCheck size={14} />
          <span>Mã: VWR-SPT01</span>
        </div>
        <h1 className="page-title">
          <HelpCircle className="text-cyan" /> Trung Tâm Yêu Cầu Hỗ Trợ Kỹ Thuật
        </h1>
        <p className="page-subtitle">
          Gửi yêu cầu hỗ trợ hoặc thắc mắc về phân tích dữ liệu, sàn giao dịch và công cụ tài chính
        </p>
      </div>

      <div className="support-layout">
        {/* Left Column: Create Ticket Form */}
        <div className="glass-card support-form-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PlusCircle size={18} className="text-cyan" /> Gửi Phiếu Hỗ Trợ Mới
          </h3>

          <form onSubmit={handleCreateTicket} className="auth-form">
            <div className="form-group">
              <label>Tiêu đề yêu cầu</label>
              <input
                type="text"
                placeholder="Tóm tắt vấn đề bạn gặp phải..."
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Danh mục thắc mắc</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Mức độ ưu tiên</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                {priorities.map((pri) => (
                  <option key={pri.value} value={pri.value}>
                    {pri.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Nội dung chi tiết</label>
              <textarea
                rows={4}
                placeholder="Mô tả cụ thể câu hỏi hoặc sự cố kỹ thuật..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary" disabled={submitting}>
              <Send size={16} />
              <span>{submitting ? 'Đang gửi yêu cầu...' : 'Gửi Phiếu Hỗ Trợ'}</span>
            </button>
          </form>
        </div>

        {/* Right Column: Ticket List & Thread View */}
        <div className="glass-card support-tickets-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageSquare size={18} className="text-cyan" /> Lịch Sử Phiếu Hỗ Trợ Của Bạn ({tickets.length})
          </h3>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '30px' }}>
              <div className="loading-spinner"></div>
              <p style={{ marginTop: '10px', color: 'var(--text-muted)' }}>Đang tải danh sách hỗ trợ...</p>
            </div>
          ) : tickets.length === 0 ? (
            <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
              Bạn chưa gửi yêu cầu hỗ trợ nào.
            </div>
          ) : (
            <>
              {/* Ticket Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {tickets.map((t) => {
                  const isSelected = selectedTicket?._id === t._id;
                  return (
                    <div
                      key={t._id}
                      className={`ticket-item-card ${isSelected ? 'selected' : ''}`}
                      onClick={() => setSelectedTicket(t)}
                    >
                      <div className="ticket-top-row">
                        <span className="ticket-code">{t.ticketCode}</span>
                        <span className={`ticket-status-badge status-${t.status}`}>
                          {t.status === 'PENDING'
                            ? 'Đang Chờ'
                            : t.status === 'PROCESSING'
                            ? 'Đang Xử Lý'
                            : t.status === 'RESOLVED'
                            ? 'Đã Giải Quyết'
                            : 'Đã Đóng'}
                        </span>
                      </div>
                      <div className="ticket-subject">{t.subject}</div>
                      <div className="ticket-desc-snippet">{t.description}</div>
                      <div className="ticket-meta">
                        <span className={`priority-tag priority-${t.priority}`}>
                          Ưu tiên: {t.priority}
                        </span>
                        <span>
                          {new Date(t.createdAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Selected Ticket Thread View */}
              {selectedTicket && (
                <div className="ticket-thread-box">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <MessageSquare size={15} className="text-cyan" />
                      <span>Trao Đổi Chi Tiết: {selectedTicket.ticketCode}</span>
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {selectedTicket.responses?.length || 0} phản hồi
                    </span>
                  </div>

                  <div className="thread-messages">
                    {selectedTicket.responses?.map((msg, idx) => {
                      const isSupport = msg.senderRole === 'Support' || msg.senderRole === 'Admin';
                      return (
                        <div
                          key={idx}
                          className={`message-bubble ${isSupport ? 'is-support' : 'is-user'}`}
                        >
                          <div className="msg-header">
                            <span className="msg-sender" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                              {isSupport ? <Headphones size={13} className="text-cyan" /> : <User size={13} />}
                              <span>{msg.sender} {isSupport ? '(Hỗ Trợ)' : '(Bạn)'}</span>
                            </span>
                            <span style={{ color: 'var(--text-muted)' }}>
                              {new Date(msg.createdAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <div>{msg.message}</div>
                        </div>
                      );
                    })}
                  </div>

                  {selectedTicket.status !== 'CLOSED' && (
                    <form onSubmit={handleSendReply} className="reply-form">
                      <input
                        type="text"
                        className="reply-input"
                        placeholder="Nhập câu hỏi hoặc phản hồi bổ sung..."
                        value={replyMessage}
                        onChange={(e) => setReplyMessage(e.target.value)}
                      />
                      <button type="submit" className="btn-primary" disabled={sendingReply}>
                        <Send size={14} />
                        <span>Gửi</span>
                      </button>
                    </form>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
