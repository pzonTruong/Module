import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div style={{ maxWidth: '300px' }}>
          <div className="logo" style={{ marginBottom: '16px' }}>MORENT</div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            Tầm nhìn của chúng tôi là cung cấp sự tiện lợi và nâng cao trải nghiệm thuê xe ô tô an toàn, hiện đại cho mọi hành trình.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '48px', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Về Chúng Tôi</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-secondary)', fontSize: '14px' }}>
              <li><Link to="#">Cách hoạt động</Link></li>
              <li><Link to="#">Hợp tác cho thuê</Link></li>
              <li><Link to="#">Quan hệ nhà đầu tư</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Cộng Đồng</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-secondary)', fontSize: '14px' }}>
              <li><Link to="#">Sự kiện nổi bật</Link></li>
              <li><Link to="#">Blog chia sẻ</Link></li>
              <li><Link to="#">Mạng xã hội</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Mạng Xã Hội</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-secondary)', fontSize: '14px' }}>
              <li><Link to="#">Discord</Link></li>
              <li><Link to="#">Instagram</Link></li>
              <li><Link to="#">Facebook</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 MORENT. Tất cả quyền được bảo lưu.</p>
        <div style={{ display: 'flex', gap: '24px' }}>
          <Link to="#">Chính sách bảo mật</Link>
          <Link to="#">Điều khoản dịch vụ</Link>
        </div>
      </div>
    </footer>
  );
}
