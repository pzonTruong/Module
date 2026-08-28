import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, Fuel, Users, Settings, MapPin, ChevronRight } from 'lucide-react';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function CarDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [car, setCar] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiFetch(`/vehicles/${id}`),
      apiFetch(`/reviews/vehicle/${id}`)
    ]).then(([carData, revData]) => {
      setCar(carData);
      setReviews(revData);
    }).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={{ padding: '40px', textAlign: 'center' }}>Đang tải chi tiết xe...</p>;
  if (!car) return <p style={{ padding: '40px', textAlign: 'center' }}>Không tìm thấy thông tin xe.</p>;

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
        <Link to="/" style={{ color: 'var(--text-secondary)' }}>Trang Chủ</Link>
        <ChevronRight size={14} />
        <Link to="/search" style={{ color: 'var(--text-secondary)' }}>Tìm Xe</Link>
        <ChevronRight size={14} />
        <span style={{ color: 'var(--text-dark)', fontWeight: '600' }}>{car.name}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        {/* Gallery */}
        <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
          <img src={car.image} alt={car.name} style={{ width: '100%', height: '300px', objectFit: 'contain', background: '#F6F7F9', borderRadius: '8px' }} />
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px', justifyContent: 'center' }}>
            {[car.image, car.image].map((img, i) => (
              <img key={i} src={img} alt="preview" style={{ width: '90px', height: '60px', objectFit: 'cover', borderRadius: '8px', border: i === 0 ? '2px solid var(--primary-color)' : '2px solid var(--border-solid)', cursor: 'pointer' }} />
            ))}
          </div>
        </div>

        {/* Info */}
        <div style={{ background: 'var(--card-bg)', padding: '28px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>{car.name}</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1,2,3,4,5].map(n => <Star key={n} size={14} fill={car.rating >= n ? '#FFB800' : '#E0E9F4'} color={car.rating >= n ? '#FFB800' : '#E0E9F4'} />)}
              </div>
              <span style={{ fontSize: '14px', fontWeight: '700' }}>{car.rating}</span>
              <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>({car.reviewsCount}+ đánh giá)</span>
            </div>

            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '24px', fontSize: '14px' }}>
              {car.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', fontSize: '14px', marginBottom: '20px' }}>
              {[
                { label: 'Dòng xe', value: car.type },
                { label: 'Sức chứa', value: car.capacity },
                { label: 'Truyền động', value: car.transmission },
                { label: 'Nhiên liệu', value: car.fuel },
                { label: 'Địa điểm', value: car.location },
                { label: 'Nhà cung cấp', value: car.providerName || 'Car Rental Pro' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '12px', marginBottom: '2px' }}>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-solid)', paddingTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '26px', fontWeight: '800' }}>${car.pricePerDay.toFixed(2)}<span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '500' }}>/ngày</span></div>
              {car.oldPrice && <span style={{ fontSize: '13px', textDecoration: 'line-through', color: 'var(--text-secondary)' }}>${car.oldPrice.toFixed(2)}</span>}
            </div>
            <button className="btn-primary" style={{ padding: '14px 32px', fontSize: '15px' }} onClick={() => {
              if (!user) { navigate('/login'); return; }
              navigate(`/booking/${car.id}`);
            }}>
              Thuê Xe Ngay
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Preview */}
      <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)', marginTop: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Đánh Giá Từ Khách Hàng ({reviews.length})</h3>
          <Link to={`/reviews/${car.id}`} style={{ color: 'var(--primary-color)', fontWeight: '700', fontSize: '14px' }}>Xem tất cả & Đánh giá →</Link>
        </div>

        {reviews.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '20px 0' }}>Chưa có đánh giá nào. Hãy là người đầu tiên!</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
            {reviews.slice(0, 3).map(rev => (
              <div key={rev.id} style={{ padding: '16px', background: '#F6F7F9', borderRadius: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <img src={rev.customerAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'} alt={rev.customerName} style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '700' }}>{rev.customerName}</div>
                    <div style={{ display: 'flex', gap: '2px' }}>{[1,2,3,4,5].map(n => <Star key={n} size={12} fill={rev.rating >= n ? '#FFB800' : '#E0E9F4'} color={rev.rating >= n ? '#FFB800' : '#E0E9F4'} />)}</div>
                  </div>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
