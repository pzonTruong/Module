import React, { useState, useEffect } from 'react';
import {
  Gift,
  Sparkles,
  Percent,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Award,
  ArrowRight,
  Flame,
  Trophy,
  PartyPopper,
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './promotions.css';

const PromotionPage = () => {
  const [promotions, setPromotions] = useState([]);
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [claiming, setClaiming] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [luckyResult, setLuckyResult] = useState(null);

  const loadPromotions = async () => {
    try {
      const res = await api.get('/promotions');
      if (res.data.success) {
        setPromotions(res.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadPromotions();
  }, []);

  const handleClaim = async (code) => {
    try {
      setClaiming(true);
      const res = await api.post('/promotions/claim', { code });
      if (res.data.success) {
        toast.success(res.data.message);
        setPromoCodeInput('');
        loadPromotions();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Kích hoạt mã thất bại');
    } finally {
      setClaiming(false);
    }
  };

  const handleSpin = async () => {
    try {
      setSpinning(true);
      setLuckyResult(null);

      // Simulate spinning animation delay
      setTimeout(async () => {
        try {
          const res = await api.post('/promotions/lucky-spin');
          if (res.data.success) {
            setLuckyResult(res.data.data.prize);
            toast.success(res.data.message);
          }
        } catch (err) {
          toast.error('Lỗi khi quay thưởng');
        } finally {
          setSpinning(false);
        }
      }, 1500);
    } catch (err) {
      setSpinning(false);
    }
  };

  return (
    <div className="promo-page">
      <div className="market-header">
        <div className="auth-badge">
          <ShieldCheck size={14} />
          <span>Mã: TRD-PRM01</span>
        </div>
        <h1 className="page-title">
          <Gift className="text-cyan" /> Chương Trình Khuyến Mãi & Ưu Đãi VIP
        </h1>
        <p className="page-subtitle">
          Nhận voucher giảm phí giao dịch, thưởng nạp tiền, airdrop quà tặng và tham gia Vòng quay may mắn
        </p>
      </div>

      {/* Top Welcome Banner */}
      <div className="promo-banner">
        <div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Trophy className="text-cyan" size={22} />
            <span>Nhận Gói Chào Mừng Trader VIP Lên Tới 500 USDT</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: 620 }}>
            Hoàn tất nhiệm vụ giao dịch đầu tiên và duy trì khối lượng tháng để nhận hoàn tiền phí 100% và voucher giảm giá độc quyền.
          </p>
        </div>

        {/* Promo Code Input Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (promoCodeInput) handleClaim(promoCodeInput);
          }}
          style={{ display: 'flex', gap: 8 }}
        >
          <input
            type="text"
            placeholder="Nhập mã voucher (vd: FEE50VIP)"
            value={promoCodeInput}
            onChange={(e) => setPromoCodeInput(e.target.value)}
            style={{ width: 220, textTransform: 'uppercase' }}
            required
          />
          <button type="submit" className="btn-primary" disabled={claiming}>
            {claiming ? 'Đang nhận...' : 'Kích Hoạt'}
          </button>
        </form>
      </div>

      {/* Active Promotion Cards */}
      <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Percent size={18} className="text-cyan" /> Danh Sách Voucher & Ưu Đãi Hiện Có
      </h3>

      <div className="promo-grid">
        {promotions.map((p) => (
          <div key={p._id} className="glass-card promo-card">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 800,
                    background: 'rgba(0, 242, 254, 0.15)',
                    color: 'var(--accent-cyan)',
                    padding: '3px 10px',
                    borderRadius: 6,
                    fontSize: '0.85rem',
                  }}
                >
                  {p.code}
                </span>

                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  HSD: {new Date(p.expiryDate).toLocaleDateString('vi-VN')}
                </span>
              </div>

              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: 6 }}>
                {p.title}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {p.description}
              </p>
            </div>

            <div>
              {p.isClaimed ? (
                <button className="btn-secondary" disabled style={{ width: '100%', justifyContent: 'center', opacity: 0.6 }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--accent-green)' }} />
                  <span>Đã Nhận Ưu Đãi</span>
                </button>
              ) : (
                <button
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => handleClaim(p.code)}
                  disabled={claiming}
                >
                  <Sparkles size={16} />
                  <span>Nhận Thưởng Ngay</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Lucky Wheel Mini-Game */}
      <div className="glass-card lucky-wheel-card">
        <div className="auth-badge">
          <Flame size={14} />
          <span>Mini-Game Hàng Ngày</span>
        </div>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', marginTop: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Sparkles size={22} className="text-cyan" />
          <span>Vòng Quay May Mắn (Lucky Wheel)</span>
        </h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: 500 }}>
          Quay ngẫu nhiên mỗi ngày để nhận trực tiếp USDT, SOL hoặc Bitcoin vào ví giao dịch của bạn!
        </p>

        <div className={`wheel-circle ${spinning ? 'animate-spin' : ''}`}>
          <div className="wheel-inner">
            <Zap size={22} style={{ color: 'var(--accent-gold)' }} />
            <span>QUAY THƯỞNG</span>
          </div>
        </div>

        {luckyResult && (
          <div
            style={{
              marginBottom: 16,
              padding: '10px 20px',
              background: 'rgba(0, 245, 155, 0.15)',
              border: '1px solid rgba(0, 245, 155, 0.3)',
              borderRadius: 8,
              color: 'var(--accent-green)',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <PartyPopper size={18} />
            <span>Bạn đã trúng: {luckyResult.label}! Phần thưởng đã được cộng vào ví của bạn.</span>
          </div>
        )}

        <button
          className="btn-primary"
          style={{ padding: '12px 32px', fontSize: '1rem', fontWeight: 800 }}
          onClick={handleSpin}
          disabled={spinning}
        >
          {spinning ? 'Đang quay...' : 'Quay Ngay Miễn Phí'}
        </button>
      </div>
    </div>
  );
};

export default PromotionPage;
