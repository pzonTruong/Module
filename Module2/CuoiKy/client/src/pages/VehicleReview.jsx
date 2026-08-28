import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ChevronRight, Send, CheckCircle } from 'lucide-react';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

function StarRating({ rating, onRate }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: 'flex', gap: '6px' }}>
      {[1, 2, 3, 4, 5].map(n => (
        <Star
          key={n}
          size={32}
          fill={(hover || rating) >= n ? '#FFB800' : 'none'}
          color={(hover || rating) >= n ? '#FFB800' : '#C3D4E9'}
          style={{ cursor: 'pointer', transition: 'all 0.1s' }}
          onClick={() => onRate(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
        />
      ))}
    </div>
  );
}

export default function VehicleReview() {
  const { vehicleId } = useParams();
  const { user, token } = useAuth();
  const [car, setCar] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([
      apiFetch(`/vehicles/${vehicleId}`),
      apiFetch(`/reviews/vehicle/${vehicleId}`)
    ]).then(([carData, reviewData]) => {
      setCar(carData);
      setReviews(reviewData);
    }).catch(console.error).finally(() => setLoading(false));
  }, [vehicleId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) { setErrorMsg('Vui lòng chọn số sao đánh giá.'); return; }
    if (!comment.trim()) { setErrorMsg('Vui lòng nhập nội dung nhận xét.'); return; }
    if (!user) return;

    try {
      setSubmitting(true);
      setErrorMsg('');
      await apiFetch('/reviews', { method: 'POST', body: JSON.stringify({ vehicleId, rating, comment }) }, token);
      setSubmitted(true);
      const reviewData = await apiFetch(`/reviews/vehicle/${vehicleId}`);
      setReviews(reviewData);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const ratingLabel = ['', 'Rất tệ', 'Tệ', 'Khá ổn', 'Tốt', 'Tuyệt vời'][rating] || '';
  const avgRating = reviews.length > 0 ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '0';

  if (loading) return <p style={{ padding: '40px', textAlign: 'center' }}>Đang tải...</p>;

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
        <Link to="/orders" style={{ color: 'var(--text-secondary)' }}>Đơn Hàng</Link>
        <ChevronRight size={14} />
        <span style={{ color: 'var(--text-dark)', fontWeight: '600' }}>Đánh Giá Xe</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px', alignItems: 'start' }}>
        {/* Left: Write Review */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Car preview */}
          {car && (
            <div style={{ background: 'var(--card-bg)', padding: '20px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)', display: 'flex', gap: '20px', alignItems: 'center' }}>
              <img src={car.image} alt={car.name} style={{ width: '120px', height: '80px', objectFit: 'contain', background: '#F6F7F9', borderRadius: '8px' }} />
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: '800' }}>{car.name}</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{car.type} · {car.capacity}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
                  <Star size={14} fill="#FFB800" color="#FFB800" />
                  <span style={{ fontSize: '14px', fontWeight: '700' }}>{car.rating}</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>({car.reviewsCount} đánh giá)</span>
                </div>
              </div>
            </div>
          )}

          {/* Review Form */}
          <div style={{ background: 'var(--card-bg)', padding: '28px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>
              {submitted ? 'Cam on nhan xet cua ban!' : 'Chia Se Trai Nghiem Cua Ban'}
            </h3>

            {submitted ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <CheckCircle size={56} color="#2CC56F" style={{ marginBottom: '12px' }} />
                <p style={{ color: 'var(--text-secondary)' }}>Đánh giá của bạn đã được ghi nhận thành công!</p>
                <Link to="/orders" className="btn-primary" style={{ display: 'inline-flex', marginTop: '16px' }}>← Quay Về Đơn Hàng</Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ fontSize: '14px', fontWeight: '700', display: 'block', marginBottom: '12px' }}>Đánh giá tổng thể:</label>
                  <StarRating rating={rating} onRate={setRating} />
                  {rating > 0 && (
                    <p style={{ marginTop: '8px', fontSize: '14px', fontWeight: '600', color: 'var(--primary-color)' }}>
                      {rating}/5 sao - {ratingLabel}
                    </p>
                  )}
                </div>

                <div>
                  <label style={{ fontSize: '14px', fontWeight: '700', display: 'block', marginBottom: '8px' }}>Nhận xét chi tiết:</label>
                  <textarea
                    rows={5}
                    placeholder="Chia sẻ cảm nhận về xe, chất lượng phục vụ, tình trạng xe..."
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '14px', resize: 'vertical', outline: 'none', fontFamily: 'inherit', lineHeight: '1.6' }}
                  />
                  <div style={{ textAlign: 'right', fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>{comment.length}/500</div>
                </div>

                {errorMsg && <p style={{ color: 'var(--danger-color)', fontSize: '13px', padding: '8px 12px', background: '#FFEBEB', borderRadius: '6px' }}>{errorMsg}</p>}

                <button type="submit" className="btn-primary" style={{ padding: '14px' }} disabled={submitting}>
                  <Send size={16} /> {submitting ? 'Đang gửi...' : 'Gửi Đánh Giá'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right: All reviews */}
        <div>
          <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ textAlign: 'center', padding: '20px 0', borderBottom: '1px solid var(--border-solid)', marginBottom: '20px' }}>
              <div style={{ fontSize: '48px', fontWeight: '800', color: 'var(--text-dark)' }}>{avgRating}</div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', margin: '8px 0' }}>
                {[1,2,3,4,5].map(n => <Star key={n} size={18} fill={parseFloat(avgRating) >= n ? '#FFB800' : '#E0E9F4'} color={parseFloat(avgRating) >= n ? '#FFB800' : '#E0E9F4'} />)}
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{reviews.length} đánh giá</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '500px', overflowY: 'auto' }}>
              {reviews.length === 0 ? (
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '14px' }}>Chưa có đánh giá nào. Hãy là người đầu tiên!</p>
              ) : (
                reviews.map(rev => (
                  <div key={rev.id} style={{ borderBottom: '1px solid var(--border-solid)', paddingBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <img src={rev.customerAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'} alt={rev.customerName} style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: '700' }}>{rev.customerName}</div>
                          <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{new Date(rev.createdAt).toLocaleDateString('vi-VN')}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '2px' }}>
                        {[1,2,3,4,5].map(n => <Star key={n} size={13} fill={rev.rating >= n ? '#FFB800' : '#E0E9F4'} color={rev.rating >= n ? '#FFB800' : '#E0E9F4'} />)}
                      </div>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--text-dark)', lineHeight: '1.6' }}>{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
