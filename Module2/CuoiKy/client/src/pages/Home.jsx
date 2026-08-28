import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpDown, Calendar, MapPin } from 'lucide-react';
import CarCard from '../components/CarCard';
import { apiFetch } from '../services/api';

export default function Home() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  const [pickupCity, setPickupCity] = useState('TP. Hồ Chí Minh');
  const [pickupDate, setPickupDate] = useState('2026-09-01');
  const [dropoffCity, setDropoffCity] = useState('TP. Hồ Chí Minh');
  const [dropoffDate, setDropoffDate] = useState('2026-09-03');

  const navigate = useNavigate();

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const data = await apiFetch('/vehicles');
      setVehicles(data);
    } catch (err) {
      console.error('Error fetching cars:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = () => {
    navigate(`/search?location=${encodeURIComponent(pickupCity)}`);
  };

  return (
    <div>
      {/* Hero Banners */}
      <section className="hero-banners">
        <div className="banner-card banner-bg-1">
          <div>
            <h2 className="banner-title">Nền Tảng Cho Thuê Xe Nhanh Nhất</h2>
            <p className="banner-desc">Cung cấp sự thoải mái, an toàn và mức giá hấp dẫn cho mọi hành trình.</p>
          </div>
          <Link to="/search" className="btn-primary" style={{ width: 'fit-content' }}>
            Thuê Xe Ngay
          </Link>
        </div>

        <div className="banner-card banner-bg-2">
          <div>
            <h2 className="banner-title">Xe Ô Tô Sang Trọng Với Giá Tốt</h2>
            <p className="banner-desc">Trải nghiệm dịch vụ thuê xe tự lái đẳng cấp với chi phí tối ưu nhất.</p>
          </div>
          <Link to="/search" className="btn-primary" style={{ width: 'fit-content', backgroundColor: '#54A6FF' }}>
            Khám Phá Thêm
          </Link>
        </div>
      </section>

      {/* Pickup Dropoff Booking Bar */}
      <section className="booking-bar">
        <div className="booking-form-box">
          <div className="box-title">
            <MapPin size={18} color="var(--primary-color)" /> Điểm Nhận Xe (Pick - Up)
          </div>
          <div className="box-inputs">
            <div className="input-field">
              <label>Thành phố</label>
              <select value={pickupCity} onChange={e => setPickupCity(e.target.value)}>
                <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                <option value="Hà Nội">Hà Nội</option>
                <option value="Đà Nẵng">Đà Nẵng</option>
                <option value="Cần Thơ">Cần Thơ</option>
              </select>
            </div>
            <div className="input-field">
              <label>Ngày nhận</label>
              <input type="date" value={pickupDate} onChange={e => setPickupDate(e.target.value)} />
            </div>
          </div>
        </div>

        <button className="swap-btn" onClick={handleSearchSubmit} title="Tìm kiếm theo địa điểm">
          <ArrowUpDown size={20} />
        </button>

        <div className="booking-form-box">
          <div className="box-title">
            <MapPin size={18} color="var(--primary-light)" /> Điểm Trả Xe (Drop - Off)
          </div>
          <div className="box-inputs">
            <div className="input-field">
              <label>Thành phố</label>
              <select value={dropoffCity} onChange={e => setDropoffCity(e.target.value)}>
                <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                <option value="Hà Nội">Hà Nội</option>
                <option value="Đà Nẵng">Đà Nẵng</option>
                <option value="Cần Thơ">Cần Thơ</option>
              </select>
            </div>
            <div className="input-field">
              <label>Ngày trả</label>
              <input type="date" value={dropoffDate} onChange={e => setDropoffDate(e.target.value)} />
            </div>
          </div>
        </div>
      </section>

      {/* Popular Vehicles Section */}
      <section style={{ marginBottom: '40px' }}>
        <div className="section-header">
          <span className="section-title">Xe Nổi Bật (Popular Car)</span>
          <Link to="/search" style={{ color: 'var(--primary-color)', fontWeight: '700', fontSize: '14px' }}>
            Xem tất cả
          </Link>
        </div>

        {loading ? (
          <p>Đang tải danh sách xe...</p>
        ) : (
          <div className="cars-grid">
            {vehicles.slice(0, 4).map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </section>

      {/* Recommendation Vehicles Section */}
      <section style={{ marginBottom: '40px' }}>
        <div className="section-header">
          <span className="section-title">Xe Đề Xuất Cho Bạn (Recommendation Car)</span>
        </div>

        <div className="cars-grid">
          {vehicles.slice(2, 6).map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <Link to="/search" className="btn-primary" style={{ padding: '14px 32px' }}>
          Xem Thêm Xe Khác ({vehicles.length} xe khả dụng)
        </Link>
      </div>
    </div>
  );
}
