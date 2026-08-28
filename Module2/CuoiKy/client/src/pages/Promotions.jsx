import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Tag, Copy, CheckCheck, Calendar, Clock } from 'lucide-react';
import { apiFetch } from '../services/api';

export default function PromotionPage() {
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState('');
  const [validateCode, setValidateCode] = useState('');
  const [validateResult, setValidateResult] = useState(null);
  const [validateMsg, setValidateMsg] = useState('');

  useEffect(() => {
    apiFetch('/promotions').then(data => {
      setPromotions(data);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  const handleValidate = async (e) => {
    e.preventDefault();
    setValidateResult(null);
    setValidateMsg('');
    try {
      const data = await apiFetch('/promotions/validate', { method: 'POST', body: JSON.stringify({ code: validateCode }) });
      setValidateResult(data);
      setValidateMsg('');
    } catch (err) {
      setValidateMsg(err.message);
      setValidateResult(null);
    }
  };

  const colorPalette = ['#3563E9', '#54A6FF', '#7C5CFC', '#FF6B6B', '#2CC56F'];

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px' }}>Khuyến Mãi & Ưu Đãi</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Khám phá các mã giảm giá hấp dẫn dành riêng cho bạn</p>
      </div>

      {/* Validate promo code */}
      <div style={{ background: 'var(--card-bg)', padding: '24px', borderRadius: '10px', boxShadow: 'var(--shadow-sm)', marginBottom: '28px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag size={18} color="var(--primary-color)" /> Kiểm Tra Mã Khuyến Mãi
        </h3>
        <form onSubmit={handleValidate} style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            placeholder="Nhập mã khuyến mãi cần kiểm tra (VD: MORENT20)"
            value={validateCode}
            onChange={e => setValidateCode(e.target.value.toUpperCase())}
            style={{ flex: 1, padding: '11px 14px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '14px', fontWeight: '700', letterSpacing: '1px', outline: 'none' }}
          />
          <button type="submit" className="btn-primary" style={{ padding: '11px 24px' }}>Kiểm Tra</button>
        </form>

        {validateResult && (
          <div style={{ marginTop: '14px', padding: '14px 16px', background: '#EAF9F1', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: '#2CC56F', fontWeight: '700', marginBottom: '4px' }}>Ma hop le! Giam {validateResult.discountPercent}%</p>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{validateResult.description} · Hết hạn: {validateResult.validUntil}</p>
            </div>
            <Link to="/search" className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>Đặt Xe Ngay</Link>
          </div>
        )}
        {validateMsg && (
          <p style={{ marginTop: '10px', color: 'var(--danger-color)', fontSize: '13px', padding: '10px 14px', background: '#FFEBEB', borderRadius: '8px' }}>{validateMsg}</p>
        )}
      </div>

      {/* Promo Cards Grid */}
      {loading ? (
        <p>Đang tải ưu đãi...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {promotions.filter(p => p.active).map((p, idx) => {
            const color = colorPalette[idx % colorPalette.length];
            const isCopied = copiedCode === p.code;
            return (
              <div key={p.id} style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-md)', position: 'relative' }}>
                {/* Card top with color band */}
                <div style={{ background: `linear-gradient(135deg, ${color}dd, ${color})`, padding: '24px', color: '#fff', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                  <div style={{ position: 'absolute', top: '20px', right: '20px', width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
                  <p style={{ fontSize: '12px', fontWeight: '700', opacity: 0.85, marginBottom: '4px' }}>MORENT EXCLUSIVE</p>
                  <h2 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '4px' }}>{p.discountPercent}% OFF</h2>
                  <p style={{ fontSize: '13px', opacity: 0.9 }}>{p.description}</p>
                </div>

                {/* Card bottom */}
                <div style={{ background: '#fff', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px dashed #E0E9F4' }}>
                  <div>
                    <div style={{ fontSize: '18px', fontWeight: '800', letterSpacing: '2px', color: 'var(--text-dark)' }}>{p.code}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      <Calendar size={11} /> Hết hạn: {p.validUntil}
                    </div>
                  </div>
                  <button onClick={() => handleCopy(p.code)} style={{ padding: '8px 14px', borderRadius: '8px', border: `2px solid ${isCopied ? '#2CC56F' : color}`, background: isCopied ? '#EAF9F1' : 'transparent', color: isCopied ? '#2CC56F' : color, fontWeight: '700', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.2s' }}>
                    {isCopied ? <><CheckCheck size={14} /> Đã Sao Chép!</> : <><Copy size={14} /> Sao Chép</>}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
