import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Fuel, Users, Settings, Star, MapPin, ChevronRight, CheckCircle, Tag, CreditCard, Banknote, Smartphone } from 'lucide-react';
import { apiFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function CarBooking() {
  const { id } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  const [pickupLocation, setPickupLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [dropoffDate, setDropoffDate] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [promoCode, setPromoCode] = useState('');
  const [promoData, setPromoData] = useState(null);
  const [promoMsg, setPromoMsg] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Promo status
  const [step, setStep] = useState(1); // 1: Pickup/Dropoff, 2: Payment & Confirm

  useEffect(() => {
    if (id) {
      apiFetch(`/vehicles/${id}`).then(data => {
        setCar(data);
        setPickupLocation(data.location);
        setDropoffLocation(data.location);
      }).catch(console.error).finally(() => setLoading(false));
    }
  }, [id]);

  const calculateDays = () => {
    if (!pickupDate || !dropoffDate) return 1;
    const diff = Math.ceil((new Date(dropoffDate) - new Date(pickupDate)) / 86400000);
    return diff > 0 ? diff : 1;
  };

  const days = calculateDays();
  const subtotal = (car?.pricePerDay || 0) * days;
  const discount = promoData ? subtotal * promoData.discountPercent / 100 : 0;
  const total = subtotal - discount;

  const handleApplyPromo = async () => {
    setPromoMsg('');
    setPromoData(null);
    if (!promoCode.trim()) return;
    try {
      const data = await apiFetch('/promotions/validate', { method: 'POST', body: JSON.stringify({ code: promoCode }) });
      setPromoData(data);
      setPromoMsg(`Ap dung thanh cong! Giam ${data.discountPercent}%`);
    } catch (err) {
      setPromoMsg(`Ma khong hop le: ${err.message}`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    if (!agreeTerms) { setErrorMsg('Bạn cần đồng ý với điều khoản dịch vụ.'); return; }
    if (!pickupDate || !dropoffDate) { setErrorMsg('Vui lòng chọn ngày nhận và trả xe.'); return; }
    if (new Date(dropoffDate) <= new Date(pickupDate)) { setErrorMsg('Ngày trả xe phải sau ngày nhận xe.'); return; }

    try {
      setSubmitting(true);
      setErrorMsg('');
      const order = await apiFetch('/orders', {
        method: 'POST',
        body: JSON.stringify({ vehicleId: id, pickupLocation, pickupDate, dropoffLocation, dropoffDate, paymentMethod })
      }, token);
      setOrderId(order.id);
      setSuccess(true);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p style={{ padding: '40px', textAlign: 'center' }}>Đang tải thông tin xe...</p>;
  if (!car) return <p style={{ padding: '40px', textAlign: 'center' }}>Không tìm thấy xe.</p>;

  if (success) {
    return (
      <div style={{ maxWidth: '500px', margin: '60px auto', background: 'var(--card-bg)', padding: '48px', borderRadius: '16px', boxShadow: 'var(--shadow-md)', textAlign: 'center' }}>
        <CheckCircle size={72} color="#2CC56F" style={{ marginBottom: '20px' }} />
        <h2 style={{ fontSize: '26px', fontWeight: '800', marginBottom: '8px' }}>Đặt Xe Thành Công!</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>Mã đơn hàng: <strong style={{ color: 'var(--primary-color)' }}>#{orderId}</strong></p>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '28px' }}>Cảm ơn bạn đã tin dùng Morent. Chúng tôi sẽ liên hệ xác nhận sớm nhất!</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <Link to="/orders" className="btn-primary">Xem Lịch Sử Đơn Hàng</Link>
          <Link to="/" className="btn-outline">Về Trang Chủ</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
        <Link to="/" style={{ color: 'var(--text-secondary)' }}>Trang Chủ</Link>
        <ChevronRight size={14} />
        <Link to="/search" style={{ color: 'var(--text-secondary)' }}>Tìm Xe</Link>
        <ChevronRight size={14} />
        <Link to={`/car/${id}`} style={{ color: 'var(--text-secondary)' }}>{car.name}</Link>
        <ChevronRight size={14} />
        <span style={{ color: 'var(--text-dark)', fontWeight: '600' }}>Đặt Xe & Thanh Toán</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '24px', alignItems: 'start' }}>
        {/* Left - Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Step Indicators */}
          <div style={{ display: 'flex', gap: '0', background: 'var(--card-bg)', borderRadius: '10px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            {[
              { num: 1, label: 'Thông Tin Đặt Xe', sub: 'Chọn ngày & địa điểm' },
              { num: 2, label: 'Thanh Toán', sub: 'Phương thức & Xác nhận' }
            ].map(s => (
              <div key={s.num} onClick={() => setStep(s.num)} style={{ flex: 1, padding: '16px 20px', cursor: 'pointer', background: step === s.num ? 'var(--primary-color)' : 'transparent', color: step === s.num ? '#fff' : 'var(--text-secondary)', transition: 'all 0.2s' }}>
                <div style={{ fontSize: '12px', fontWeight: '700', marginBottom: '2px', opacity: 0.8 }}>Bước 0{s.num}/02</div>
                <div style={{ fontSize: '14px', fontWeight: '700' }}>{s.label}</div>
                <div style={{ fontSize: '12px', opacity: 0.8 }}>{s.sub}</div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Pickup & Dropoff */}
            {step === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Pickup */}
                <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '20px', height: '20px', background: 'var(--primary-color)', borderRadius: '50%', display: 'inline-block' }}></span>
                    Thông Tin Nhận Xe (Pick-Up)
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px', marginLeft: '28px' }}>Chọn địa điểm và ngày nhận xe</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>Địa Điểm Nhận Xe</label>
                      <input type="text" value={pickupLocation} onChange={e => setPickupLocation(e.target.value)} placeholder="Nhập thành phố nhận xe" style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '13px' }} required />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>Ngày & Giờ Nhận Xe</label>
                      <input type="date" value={pickupDate} onChange={e => setPickupDate(e.target.value)} style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '13px' }} required />
                    </div>
                  </div>
                </div>

                {/* Dropoff */}
                <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '20px', height: '20px', background: '#54A6FF', borderRadius: '50%', display: 'inline-block' }}></span>
                    Thông Tin Trả Xe (Drop-Off)
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px', marginLeft: '28px' }}>Chọn địa điểm và ngày trả xe</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>Địa Điểm Trả Xe</label>
                      <input type="text" value={dropoffLocation} onChange={e => setDropoffLocation(e.target.value)} placeholder="Nhập thành phố trả xe" style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '13px' }} required />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>Ngày & Giờ Trả Xe</label>
                      <input type="date" value={dropoffDate} onChange={e => setDropoffDate(e.target.value)} style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '13px' }} required />
                    </div>
                  </div>
                </div>

                <button type="button" className="btn-primary" style={{ padding: '14px', width: '100%' }} onClick={() => setStep(2)}>
                  Tiếp Tục → Chọn Phương Thức Thanh Toán
                </button>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Payment Method */}
                <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Chọn Phương Thức Thanh Toán</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { value: 'Credit Card', label: 'Thẻ Tín Dụng / Ghi Nợ', icon: <CreditCard size={20} /> },
                      { value: 'MoMo Wallet', label: 'Ví Điện Tử MoMo', icon: <Smartphone size={20} /> },
                      { value: 'Bank Transfer', label: 'Chuyển Khoản Ngân Hàng', icon: <Banknote size={20} /> },
                    ].map(pm => (
                      <label key={pm.value} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', borderRadius: '8px', border: `2px solid ${paymentMethod === pm.value ? 'var(--primary-color)' : 'var(--border-solid)'}`, cursor: 'pointer', background: paymentMethod === pm.value ? '#EEF3FF' : '#fff', transition: 'all 0.2s' }}>
                        <input type="radio" name="paymentMethod" value={pm.value} checked={paymentMethod === pm.value} onChange={e => setPaymentMethod(e.target.value)} style={{ accentColor: 'var(--primary-color)' }} />
                        <span style={{ color: paymentMethod === pm.value ? 'var(--primary-color)' : 'var(--text-secondary)' }}>{pm.icon}</span>
                        <span style={{ fontWeight: '600', fontSize: '14px', color: paymentMethod === pm.value ? 'var(--primary-color)' : 'var(--text-dark)' }}>{pm.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Promo Code */}
                <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Tag size={18} color="var(--primary-color)" /> Mã Khuyến Mãi
                  </h3>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input type="text" placeholder="Nhập mã (VD: MORENT20, SUMMER15)" value={promoCode} onChange={e => setPromoCode(e.target.value.toUpperCase())} style={{ flex: 1, padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '14px', fontWeight: '700', letterSpacing: '1px' }} />
                    <button type="button" className="btn-outline" onClick={handleApplyPromo} style={{ padding: '10px 20px' }}>Áp Dụng</button>
                  </div>
                  {promoMsg && <p style={{ fontSize: '13px', marginTop: '8px', color: promoData ? '#2CC56F' : 'var(--danger-color)' }}>{promoMsg}</p>}
                </div>

                {/* Terms */}
                <div style={{ background: 'var(--card-bg)', padding: '20px 24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={agreeTerms} onChange={e => setAgreeTerms(e.target.checked)} style={{ marginTop: '3px', accentColor: 'var(--primary-color)', width: '16px', height: '16px' }} />
                    <span style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                      Tôi đã đọc và đồng ý với <strong style={{ color: 'var(--primary-color)' }}>Điều Khoản Dịch Vụ</strong> và <strong style={{ color: 'var(--primary-color)' }}>Chính Sách Thuê Xe</strong> của Morent. Tôi xác nhận thông tin đặt xe là chính xác.
                    </span>
                  </label>
                </div>

                {errorMsg && <div style={{ padding: '12px 16px', background: '#FFEBEB', color: 'var(--danger-color)', borderRadius: '8px', fontSize: '13px' }}>{errorMsg}</div>}

                <div style={{ display: 'flex', gap: '12px' }}>
                  <button type="button" className="btn-outline" style={{ flex: 1, padding: '14px' }} onClick={() => setStep(1)}>← Quay Lại</button>
                  <button type="submit" className="btn-primary" style={{ flex: 2, padding: '14px' }} disabled={submitting || !agreeTerms}>
                    {submitting ? 'Đang xử lý...' : `Xác Nhận Đặt Xe - $${total.toFixed(2)}`}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Right - Booking Summary */}
        <div style={{ position: 'sticky', top: '88px' }}>
          <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Tóm Tắt Đặt Xe</h3>

            <img src={car.image} alt={car.name} style={{ width: '100%', height: '140px', objectFit: 'contain', background: '#F6F7F9', borderRadius: '8px', marginBottom: '16px' }} />

            <h4 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '4px' }}>{car.name}</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <Star size={14} fill="#FFB800" color="#FFB800" />
              <span style={{ fontSize: '13px', fontWeight: '700' }}>{car.rating}</span>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>({car.reviewsCount}+ đánh giá)</span>
            </div>

            <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px', flexWrap: 'wrap' }}>
              <span><Fuel size={13} /> {car.fuel}</span>
              <span><Settings size={13} /> {car.transmission}</span>
              <span><Users size={13} /> {car.capacity}</span>
            </div>

            <div style={{ borderTop: '1px solid var(--border-solid)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              {pickupDate && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Ngày nhận:</span>
                  <strong>{pickupDate}</strong>
                </div>
              )}
              {dropoffDate && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Ngày trả:</span>
                  <strong>{dropoffDate}</strong>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Số ngày thuê:</span>
                <strong>{days} ngày</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Giá/ngày:</span>
                <strong>${car.pricePerDay}/ngày</strong>
              </div>
              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2CC56F' }}>
                  <span>Giảm giá ({promoData.discountPercent}%):</span>
                  <strong>-${discount.toFixed(2)}</strong>
                </div>
              )}
              <div style={{ borderTop: '1px solid var(--border-solid)', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: '800' }}>
                <span>Tổng Tiền:</span>
                <span style={{ color: 'var(--primary-color)' }}>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
