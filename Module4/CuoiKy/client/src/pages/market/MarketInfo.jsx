import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  TrendingUp,
  TrendingDown,
  Search,
  SlidersHorizontal,
  BarChart2,
  Bell,
  Coins,
  Activity,
  Flame,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import api from '../../services/api';
import Sparkline from '../../components/MiniChart/Sparkline';
import './market.css';

const categories = [
  'All',
  'Layer 1',
  'DeFi',
  'AI & Big Data',
  'Infrastructure',
  'Meme',
];

const MarketInfo = () => {
  const [cryptos, setCryptos] = useState([]);
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('rank');
  const [sortOrder, setSortOrder] = useState('asc');

  const navigate = useNavigate();

  const loadMarketData = async () => {
    try {
      setLoading(true);
      const [cryptoRes, overviewRes] = await Promise.all([
        api.get(`/crypto?category=${selectedCategory}&search=${searchTerm}&sortBy=${sortBy}&order=${sortOrder}`),
        api.get('/crypto/market/overview'),
      ]);

      if (cryptoRes.data.success) {
        setCryptos(cryptoRes.data.data);
      }
      if (overviewRes.data.success) {
        setOverview(overviewRes.data.data);
      }
    } catch (error) {
      console.error('Failed to load market data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMarketData();
  }, [selectedCategory, searchTerm, sortBy, sortOrder]);

  const handleSortChange = (e) => {
    const val = e.target.value;
    if (val === 'price-desc') {
      setSortBy('currentPrice');
      setSortOrder('desc');
    } else if (val === 'price-asc') {
      setSortBy('currentPrice');
      setSortOrder('asc');
    } else if (val === 'change-desc') {
      setSortBy('change24h');
      setSortOrder('desc');
    } else if (val === 'change-asc') {
      setSortBy('change24h');
      setSortOrder('asc');
    } else if (val === 'volume-desc') {
      setSortBy('volume24h');
      setSortOrder('desc');
    } else {
      setSortBy('rank');
      setSortOrder('asc');
    }
  };

  return (
    <div className="market-page">
      {/* Page Header */}
      <div className="market-header">
        <div className="page-title-row">
          <div>
            <div className="auth-badge">
              <ShieldCheck size={14} />
              <span>Mã: VWR-VEW01</span>
            </div>
            <h1 className="page-title">
              <Coins className="text-cyan" /> Thông Tin Thị Trường Tiền Điện Tử
            </h1>
            <p className="page-subtitle">
              Cập nhật giá, khối lượng giao dịch và xu hướng biến động 24h theo thời gian thực
            </p>
          </div>
          <button onClick={loadMarketData} className="btn-secondary" title="Làm mới dữ liệu">
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            <span>Làm mới</span>
          </button>
        </div>
      </div>

      {/* Market Overview Top Cards */}
      {overview && (
        <div className="market-overview-grid">
          <div className="glass-card overview-card">
            <div className="overview-card-header">
              <span>Tổng Vốn Hóa Thị Trường</span>
              <div className="overview-icon icon-blue">
                <Coins size={18} />
              </div>
            </div>
            <div className="overview-value">
              ${(overview.totalMarketCap / 1e12).toFixed(2)} T
            </div>
            <div className="overview-subtext">Vốn hóa toàn thị trường crypto</div>
          </div>

          <div className="glass-card overview-card">
            <div className="overview-card-header">
              <span>Khối Lượng Giao Dịch 24h</span>
              <div className="overview-icon icon-green">
                <Activity size={18} />
              </div>
            </div>
            <div className="overview-value">
              ${(overview.totalVolume24h / 1e9).toFixed(2)} B
            </div>
            <div className="overview-subtext">Khối lượng 24h trên các sàn</div>
          </div>

          <div className="glass-card overview-card">
            <div className="overview-card-header">
              <span>Tỷ Trọng Bitcoin (BTC.D)</span>
              <div className="overview-icon icon-purple">
                <BarChart2 size={18} />
              </div>
            </div>
            <div className="overview-value">
              {overview.btcDominance}%
            </div>
            <div className="overview-subtext">Mức độ chi phối thị trường của BTC</div>
          </div>

          <div className="glass-card overview-card">
            <div className="overview-card-header">
              <span>Tâm Lý Thị Trường</span>
              <div className="overview-icon icon-gold">
                <Flame size={18} />
              </div>
            </div>
            <div className="overview-value" style={{ color: 'var(--accent-gold)' }}>
              {overview.fearAndGreedIndex?.value} / 100
            </div>
            <div className="overview-subtext">
              {overview.fearAndGreedIndex?.sentiment}
            </div>
          </div>
        </div>
      )}

      {/* Market Filter & Search Controls */}
      <div className="market-controls">
        <div className="category-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat === 'All' ? 'Tất cả danh mục' : cat}
            </button>
          ))}
        </div>

        <div className="search-sort-group">
          <div className="search-box">
            <Search className="search-icon" size={16} />
            <input
              type="text"
              placeholder="Tìm kiếm coin / mã..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select className="sort-select" onChange={handleSortChange} defaultValue="rank">
            <option value="rank">Thứ hạng (Mặc định)</option>
            <option value="price-desc">Giá cao nhất</option>
            <option value="price-asc">Giá thấp nhất</option>
            <option value="change-desc">Tăng giá nhiều nhất (24h)</option>
            <option value="change-asc">Giảm giá nhiều nhất (24h)</option>
            <option value="volume-desc">Khối lượng lớn nhất (24h)</option>
          </select>
        </div>
      </div>

      {/* Main Crypto Table */}
      <div className="glass-card crypto-table-container">
        <table className="crypto-table">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>#</th>
              <th>Đồng Tiền</th>
              <th>Giá Hiện Tại</th>
              <th>Biến Động 24h</th>
              <th>Đỉnh 24h / Đáy 24h</th>
              <th>Khối Lượng 24h</th>
              <th>Vốn Hóa</th>
              <th style={{ width: '140px' }}>Xu Hướng 7D</th>
              <th style={{ textAlign: 'center' }}>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '40px' }}>
                  <div className="loading-spinner"></div>
                  <p style={{ marginTop: '12px', color: 'var(--text-muted)' }}>Đang tải bảng dữ liệu thị trường...</p>
                </td>
              </tr>
            ) : cryptos.length === 0 ? (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  Không tìm thấy đồng tiền nào phù hợp với bộ lọc.
                </td>
              </tr>
            ) : (
              cryptos.map((coin) => {
                const isPos = coin.change24h >= 0;
                return (
                  <tr key={coin.symbol}>
                    <td className="rank-cell">#{coin.rank}</td>
                    <td>
                      <div className="coin-cell">
                        <img src={coin.icon} alt={coin.name} className="coin-icon" />
                        <div className="coin-info">
                          <span className="coin-name">{coin.name}</span>
                          <div className="coin-symbol-cat">
                            <span className="coin-symbol">{coin.symbol}</span>
                            <span className="coin-cat-tag">{coin.category}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="price-cell">
                      ${coin.currentPrice?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                    </td>
                    <td>
                      <span className={isPos ? 'badge-up' : 'badge-down'}>
                        {isPos ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {isPos ? '+' : ''}
                        {coin.change24h}%
                      </span>
                    </td>
                    <td className="num-cell">
                      <div style={{ fontSize: '0.88rem' }}>
                        <span style={{ color: 'var(--accent-green)' }}>${coin.high24h?.toLocaleString()}</span> /{' '}
                        <span style={{ color: 'var(--accent-red)' }}>${coin.low24h?.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="num-cell">
                      ${coin.volume24h?.toLocaleString()}
                    </td>
                    <td className="num-cell">
                      ${(coin.marketCap / 1e9).toFixed(2)} B
                    </td>
                    <td>
                      <Sparkline data={coin.sparkline} isPositive={isPos} width={110} height={32} />
                    </td>
                    <td>
                      <div className="table-actions" style={{ justifyContent: 'center' }}>
                        <Link
                          to={`/charts?symbol=${coin.symbol}`}
                          className="btn-table-action"
                          title="Xem biểu đồ kỹ thuật"
                        >
                          <BarChart2 size={14} />
                          <span>Biểu đồ</span>
                        </Link>
                        <Link
                          to={`/alerts?symbol=${coin.symbol}&price=${coin.currentPrice}`}
                          className="btn-table-action"
                          title="Cài đặt cảnh báo giá"
                        >
                          <Bell size={14} />
                          <span>Cảnh báo</span>
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MarketInfo;
