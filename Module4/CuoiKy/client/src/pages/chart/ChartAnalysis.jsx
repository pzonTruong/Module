import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  BarChart2,
  Bell,
  Activity,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import api from '../../services/api';
import './chart.css';

const timeframes = ['1H', '4H', '24H', '7D', '1M', '1Y'];

const ChartAnalysis = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const symbolParam = searchParams.get('symbol') || 'BTC';

  const [allCoins, setAllCoins] = useState([]);
  const [currentCoin, setCurrentCoin] = useState(null);
  const [historyData, setHistoryData] = useState([]);
  const [activeTimeframe, setActiveTimeframe] = useState('24H');
  const [chartType, setChartType] = useState('area');
  const [loading, setLoading] = useState(true);

  // Load all available coins for ticker selector
  useEffect(() => {
    const loadCoins = async () => {
      try {
        const res = await api.get('/crypto?limit=20');
        if (res.data.success) {
          setAllCoins(res.data.data);
        }
      } catch (err) {
        console.error('Failed to load coins list:', err);
      }
    };
    loadCoins();
  }, []);

  // Load current coin details and historical chart data
  useEffect(() => {
    const loadCoinData = async () => {
      try {
        setLoading(true);
        const [coinRes, historyRes] = await Promise.all([
          api.get(`/crypto/${symbolParam}`),
          api.get(`/crypto/${symbolParam}/history?timeframe=${activeTimeframe}`),
        ]);

        if (coinRes.data.success) {
          setCurrentCoin(coinRes.data.data);
        }
        if (historyRes.data.success) {
          setHistoryData(historyRes.data.data);
        }
      } catch (err) {
        console.error('Failed to load chart data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadCoinData();
  }, [symbolParam, activeTimeframe]);

  const handleSelectCoin = (symbol) => {
    setSearchParams({ symbol });
  };

  const isPos = (currentCoin?.change24h || 0) >= 0;
  const strokeColor = isPos ? '#00f59b' : '#ff3b69';

  // Custom Chart Tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-chart-tooltip">
          <div className="tooltip-time">{label}</div>
          <div className="tooltip-row">
            <span style={{ color: 'var(--text-secondary)' }}>Giá Đóng:</span>
            <span style={{ color: '#fff', fontWeight: 700 }}>${data.price?.toLocaleString()}</span>
          </div>
          {data.open && (
            <>
              <div className="tooltip-row">
                <span style={{ color: 'var(--text-secondary)' }}>Mở / Đóng:</span>
                <span>${data.open?.toLocaleString()} / ${data.close?.toLocaleString()}</span>
              </div>
              <div className="tooltip-row">
                <span style={{ color: 'var(--text-secondary)' }}>Cao / Thấp:</span>
                <span>${data.high?.toLocaleString()} / ${data.low?.toLocaleString()}</span>
              </div>
            </>
          )}
          {data.volume && (
            <div className="tooltip-row">
              <span style={{ color: 'var(--text-secondary)' }}>Khối lượng:</span>
              <span style={{ color: 'var(--accent-cyan)' }}>{data.volume?.toLocaleString()}</span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-page">
      {/* Coin Selector Bar */}
      <div className="chart-header-row">
        <div className="coin-select-bar">
          {allCoins.map((coin) => (
            <button
              key={coin.symbol}
              className={`coin-chip ${symbolParam === coin.symbol ? 'active' : ''}`}
              onClick={() => handleSelectCoin(coin.symbol)}
            >
              <img src={coin.icon} alt={coin.name} className="coin-chip-icon" />
              <span>{coin.symbol}</span>
              <span style={{ color: coin.change24h >= 0 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                {coin.change24h >= 0 ? '+' : ''}{coin.change24h}%
              </span>
            </button>
          ))}
        </div>

        <div className="auth-badge">
          <ShieldCheck size={14} />
          <span>Mã: VWR-CHRT01</span>
        </div>
      </div>

      {/* Main Price Banner */}
      {currentCoin && (
        <div className="glass-card chart-price-banner">
          <div className="banner-left">
            <img src={currentCoin.icon} alt={currentCoin.name} className="banner-coin-icon" />
            <div>
              <div className="banner-coin-title">
                <span className="banner-coin-name">{currentCoin.name}</span>
                <span className="banner-coin-symbol">{currentCoin.symbol}/USDT</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
                <span className="banner-main-price">
                  ${currentCoin.currentPrice?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                </span>
                <span className={isPos ? 'badge-up' : 'badge-down'}>
                  {isPos ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {isPos ? '+' : ''}{currentCoin.change24h}%
                </span>
              </div>
            </div>
          </div>

          <div className="banner-stats-grid">
            <div className="stat-item">
              <span className="stat-label">Đỉnh 24h</span>
              <span className="stat-val" style={{ color: 'var(--accent-green)' }}>
                ${currentCoin.high24h?.toLocaleString()}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Đáy 24h</span>
              <span className="stat-val" style={{ color: 'var(--accent-red)' }}>
                ${currentCoin.low24h?.toLocaleString()}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Khối lượng 24h</span>
              <span className="stat-val">${currentCoin.volume24h?.toLocaleString()}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Vốn hóa thị trường</span>
              <span className="stat-val">${(currentCoin.marketCap / 1e9).toFixed(2)} B</span>
            </div>
            <div>
              <Link
                to={`/alerts?symbol=${currentCoin.symbol}&price=${currentCoin.currentPrice}`}
                className="btn-primary"
                style={{ fontSize: '0.85rem', padding: '8px 16px' }}
              >
                <Bell size={14} />
                <span>Đặt Cảnh Báo Giá</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Workspace: Chart on Left, Indicators & Order Book on Right */}
      <div className="chart-workspace">
        {/* Left: Chart Container */}
        <div className="glass-card chart-main-card">
          <div className="chart-toolbar">
            <div className="timeframe-group">
              {timeframes.map((tf) => (
                <button
                  key={tf}
                  className={`timeframe-btn ${activeTimeframe === tf ? 'active' : ''}`}
                  onClick={() => setActiveTimeframe(tf)}
                >
                  {tf}
                </button>
              ))}
            </div>

            <div className="chart-type-group">
              <button
                className={`type-btn ${chartType === 'area' ? 'active' : ''}`}
                onClick={() => setChartType('area')}
              >
                Vùng (Area)
              </button>
              <button
                className={`type-btn ${chartType === 'line' ? 'active' : ''}`}
                onClick={() => setChartType('line')}
              >
                Đường (Line)
              </button>
            </div>
          </div>

          {/* Recharts Main Graph */}
          <div style={{ width: '100%', height: 360 }}>
            {loading ? (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="loading-spinner"></div>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'area' ? (
                  <AreaChart data={historyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={strokeColor} stopOpacity={0.4} />
                        <stop offset="95%" stopColor={strokeColor} stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis
                      dataKey="time"
                      stroke="#64748b"
                      fontSize={11}
                      tickLine={false}
                    />
                    <YAxis
                      domain={['auto', 'auto']}
                      orientation="right"
                      stroke="#64748b"
                      fontSize={11}
                      tickLine={false}
                      tickFormatter={(val) => `$${val.toLocaleString()}`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke={strokeColor}
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#chartGradient)"
                    />
                  </AreaChart>
                ) : (
                  <LineChart data={historyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis
                      domain={['auto', 'auto']}
                      orientation="right"
                      stroke="#64748b"
                      fontSize={11}
                      tickLine={false}
                      tickFormatter={(val) => `$${val.toLocaleString()}`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke={strokeColor}
                      strokeWidth={2.5}
                      dot={false}
                    />
                  </LineChart>
                )}
              </ResponsiveContainer>
            )}
          </div>

          {/* Sub Volume Bar Chart */}
          <div style={{ width: '100%', height: 100, borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Khối lượng (Volume)</div>
            <ResponsiveContainer width="100%" height="80%">
              <BarChart data={historyData}>
                <Bar dataKey="volume" fill="rgba(0, 242, 254, 0.4)" radius={[2, 2, 0, 0]} />
                <Tooltip content={<CustomTooltip />} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Sidebar: Technical Indicators & Order Book */}
        <div className="chart-sidebar">
          {/* Technical Indicators */}
          <div className="glass-card indicator-card">
            <h3>
              <Activity size={18} className="text-cyan" />
              Chỉ Báo Kỹ Thuật
            </h3>

            {currentCoin?.technicalIndicators && (
              <>
                <div className="indicator-row">
                  <span className="indicator-label">RSI (14)</span>
                  <span className="indicator-val">
                    {currentCoin.technicalIndicators.rsi}
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '6px' }}>
                      ({currentCoin.technicalIndicators.rsiSignal})
                    </span>
                  </span>
                </div>

                <div className="indicator-row">
                  <span className="indicator-label">Đường MA 20</span>
                  <span className="indicator-val">${currentCoin.technicalIndicators.ma20?.toLocaleString()}</span>
                </div>

                <div className="indicator-row">
                  <span className="indicator-label">Đường MA 50</span>
                  <span className="indicator-val">${currentCoin.technicalIndicators.ma50?.toLocaleString()}</span>
                </div>

                <div className="indicator-row">
                  <span className="indicator-label">Xu hướng biến động</span>
                  <span className="indicator-val" style={{ color: isPos ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                    {isPos ? 'Tăng giá (Bullish)' : 'Giảm giá (Bearish)'}
                  </span>
                </div>

                <div
                  className={`signal-box ${
                    currentCoin.technicalIndicators.recommendation.includes('BUY')
                      ? 'signal-buy'
                      : currentCoin.technicalIndicators.recommendation.includes('SELL')
                      ? 'signal-sell'
                      : 'signal-neutral'
                  }`}
                >
                  Tín hiệu đề xuất: {currentCoin.technicalIndicators.recommendation}
                </div>
              </>
            )}
          </div>

          {/* Order Book (Sổ lệnh) */}
          <div className="glass-card indicator-card">
            <h3>
              <Layers size={18} className="text-cyan" />
              Sổ Lệnh (Order Book)
            </h3>

            <table className="order-book-table">
              <thead>
                <tr>
                  <th>Giá ($)</th>
                  <th>Số Lượng</th>
                  <th>Tổng ($)</th>
                </tr>
              </thead>
              <tbody>
                {/* Asks (Sell orders - Red) */}
                {currentCoin?.orderBook?.asks?.slice(0, 4).reverse().map((ask, idx) => (
                  <tr key={`ask-${idx}`} className="ask-row">
                    <td>${ask.price?.toLocaleString()}</td>
                    <td>{ask.amount}</td>
                    <td>${ask.total?.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="order-book-mid">
              ${currentCoin?.currentPrice?.toLocaleString()}
            </div>

            <table className="order-book-table">
              <tbody>
                {/* Bids (Buy orders - Green) */}
                {currentCoin?.orderBook?.bids?.slice(0, 4).map((bid, idx) => (
                  <tr key={`bid-${idx}`} className="bid-row">
                    <td>${bid.price?.toLocaleString()}</td>
                    <td>{bid.amount}</td>
                    <td>${bid.total?.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartAnalysis;
