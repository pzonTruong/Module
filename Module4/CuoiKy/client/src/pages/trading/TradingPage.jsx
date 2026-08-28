import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  ArrowRightLeft,
  XCircle,
  Clock,
  CheckCircle,
  Wallet,
  Zap,
  ShieldCheck,
  RefreshCw,
  Sliders,
  ArrowRight,
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './trading.css';

const timeframes = ['1H', '4H', '24H', '7D'];

const TradingPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const symbolParam = searchParams.get('symbol') || 'BTC';

  const [allCoins, setAllCoins] = useState([]);
  const [currentCoin, setCurrentCoin] = useState(null);
  const [historyData, setHistoryData] = useState([]);
  const [activeTimeframe, setActiveTimeframe] = useState('24H');
  const [wallet, setWallet] = useState(null);
  const [userOrders, setUserOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Trade form states
  const [tradeAction, setTradeAction] = useState('BUY'); // 'BUY', 'SELL', 'SWAP'
  const [orderType, setOrderType] = useState('MARKET'); // 'MARKET', 'LIMIT'
  const [limitPrice, setLimitPrice] = useState('');
  const [amount, setAmount] = useState('');
  const [swapToSymbol, setSwapToSymbol] = useState('ETH');
  const [submitting, setSubmitting] = useState(false);

  // Bottom table active tab
  const [bottomTab, setBottomTab] = useState('OPEN_ORDERS'); // 'OPEN_ORDERS' | 'RECENT_ORDERS'

  // Load coins list
  const loadCoins = async () => {
    try {
      const res = await api.get('/crypto?limit=20');
      if (res.data.success) {
        setAllCoins(res.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Load wallet & orders
  const loadUserData = async () => {
    try {
      const [walletRes, ordersRes] = await Promise.all([
        api.get('/wallet'),
        api.get('/trading/orders?limit=20'),
      ]);
      if (walletRes.data.success) {
        setWallet(walletRes.data.data);
      }
      if (ordersRes.data.success) {
        setUserOrders(ordersRes.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Load current coin data
  const loadCoinData = async () => {
    try {
      setLoading(true);
      const [coinRes, historyRes] = await Promise.all([
        api.get(`/crypto/${symbolParam}`),
        api.get(`/crypto/${symbolParam}/history?timeframe=${activeTimeframe}`),
      ]);

      if (coinRes.data.success) {
        setCurrentCoin(coinRes.data.data);
        if (orderType === 'LIMIT' && !limitPrice) {
          setLimitPrice(coinRes.data.data.currentPrice);
        }
      }
      if (historyRes.data.success) {
        setHistoryData(historyRes.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCoins();
    loadUserData();
  }, []);

  useEffect(() => {
    loadCoinData();
  }, [symbolParam, activeTimeframe]);

  const handleSelectCoin = (symbol) => {
    setSearchParams({ symbol });
    setAmount('');
    if (symbol === swapToSymbol) {
      setSwapToSymbol(symbol === 'BTC' ? 'ETH' : 'BTC');
    }
  };

  // Calculate percentage amount helper
  const handlePercentClick = (percent) => {
    if (!wallet || !currentCoin) return;
    const price = orderType === 'MARKET' ? currentCoin.currentPrice : Number(limitPrice) || currentCoin.currentPrice;

    if (tradeAction === 'BUY') {
      const availableUsdt = wallet.usdtBalance * (percent / 100);
      const calculatedAmount = (availableUsdt / price) * 0.999; // account for 0.1% fee
      setAmount(calculatedAmount > 0 ? Number(calculatedAmount.toFixed(4)) : '');
    } else if (tradeAction === 'SELL') {
      const holding = wallet.assets?.find((a) => a.symbol === symbolParam)?.amount || 0;
      const calculatedAmount = holding * (percent / 100);
      setAmount(calculatedAmount > 0 ? Number(calculatedAmount.toFixed(4)) : '');
    } else if (tradeAction === 'SWAP') {
      const holding = symbolParam === 'USDT' ? wallet.usdtBalance : wallet.assets?.find((a) => a.symbol === symbolParam)?.amount || 0;
      const calculatedAmount = holding * (percent / 100);
      setAmount(calculatedAmount > 0 ? Number(calculatedAmount.toFixed(4)) : '');
    }
  };

  // Submit Order (Buy / Sell / Swap)
  const handleExecuteTrade = async (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) {
      toast.error('Vui lòng nhập số lượng giao dịch hợp lệ');
      return;
    }

    try {
      setSubmitting(true);
      if (tradeAction === 'SWAP') {
        const res = await api.post('/trading/swap', {
          fromSymbol: symbolParam,
          toSymbol: swapToSymbol,
          fromAmount: Number(amount),
        });
        if (res.data.success) {
          toast.success(res.data.message);
          setAmount('');
          loadUserData();
        }
      } else {
        const res = await api.post('/trading/order', {
          type: tradeAction,
          orderType,
          symbol: symbolParam,
          amount: Number(amount),
          price: orderType === 'LIMIT' ? Number(limitPrice) : currentCoin.currentPrice,
        });
        if (res.data.success) {
          toast.success(res.data.message);
          setAmount('');
          loadUserData();
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Giao dịch thất bại');
    } finally {
      setSubmitting(false);
    }
  };

  // Cancel pending order (TRD-TRD04)
  const handleCancelOrder = async (orderId) => {
    try {
      const res = await api.post(`/trading/order/${orderId}/cancel`);
      if (res.data.success) {
        toast.success(res.data.message);
        loadUserData();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Không thể hủy lệnh');
    }
  };

  const isPos = (currentCoin?.change24h || 0) >= 0;
  const currentHolding = wallet?.assets?.find((a) => a.symbol === symbolParam)?.amount || 0;
  const pendingOrders = userOrders.filter((o) => o.status === 'PENDING');

  const execPrice = orderType === 'MARKET' ? (currentCoin?.currentPrice || 0) : (Number(limitPrice) || currentCoin?.currentPrice || 0);
  const estTotal = Number(amount || 0) * execPrice;
  const estFee = estTotal * (tradeAction === 'SWAP' ? 0.0005 : 0.001);

  return (
    <div className="trading-page">
      {/* Top Coin Switcher */}
      <div className="coin-select-bar" style={{ marginBottom: '14px' }}>
        {allCoins.map((coin) => (
          <button
            key={coin.symbol}
            className={`coin-chip ${symbolParam === coin.symbol ? 'active' : ''}`}
            onClick={() => handleSelectCoin(coin.symbol)}
          >
            <img src={coin.icon} alt={coin.name} className="coin-chip-icon" />
            <span>{coin.symbol}/USDT</span>
            <span style={{ color: coin.change24h >= 0 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
              ${coin.currentPrice?.toLocaleString()}
            </span>
          </button>
        ))}
      </div>

      {/* Main 3-Column Trading Layout */}
      <div className="trading-grid">
        {/* Column 1: Chart & Live Ticker */}
        <div className="glass-card trade-panel">
          {/* Header Info */}
          {currentCoin && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src={currentCoin.icon} alt={currentCoin.name} style={{ width: 36, height: 36, borderRadius: '50%' }} />
                <div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
                    {currentCoin.symbol}/USDT
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{currentCoin.name}</div>
                </div>
                <div style={{ marginLeft: '12px' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: isPos ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                    ${currentCoin.currentPrice?.toLocaleString()}
                  </div>
                  <span className={isPos ? 'badge-up' : 'badge-down'}>
                    {isPos ? '+' : ''}{currentCoin.change24h}%
                  </span>
                </div>
              </div>

              {/* Timeframes */}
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
            </div>
          )}

          {/* Recharts Area */}
          <div style={{ width: '100%', height: 320, marginTop: '10px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historyData}>
                <defs>
                  <linearGradient id="tradeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={isPos ? '#00f59b' : '#ff3b69'} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={isPos ? '#00f59b' : '#ff3b69'} stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis
                  domain={['auto', 'auto']}
                  orientation="right"
                  stroke="#64748b"
                  fontSize={10}
                  tickLine={false}
                  tickFormatter={(val) => `$${val.toLocaleString()}`}
                />
                <Tooltip
                  contentStyle={{ background: '#0e131f', borderColor: 'rgba(255,255,255,0.1)', borderRadius: 8, fontSize: '0.8rem' }}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke={isPos ? '#00f59b' : '#ff3b69'}
                  strokeWidth={2}
                  fill="url(#tradeGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Sub Volume */}
          <div style={{ width: '100%', height: 70 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={historyData}>
                <Bar dataKey="volume" fill="rgba(0, 242, 254, 0.3)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Column 2: Live Order Book */}
        <div className="glass-card trade-panel">
          <div style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>Sổ Lệnh (Order Book)</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>0.1 USDT</span>
          </div>

          <table className="order-book-table" style={{ marginTop: '4px' }}>
            <thead>
              <tr>
                <th>Giá ($)</th>
                <th>SL ({symbolParam})</th>
                <th>Tổng ($)</th>
              </tr>
            </thead>
            <tbody>
              {/* Asks (Sell) */}
              {currentCoin?.orderBook?.asks?.slice(0, 5).reverse().map((ask, idx) => (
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
              {/* Bids (Buy) */}
              {currentCoin?.orderBook?.bids?.slice(0, 5).map((bid, idx) => (
                <tr key={`bid-${idx}`} className="bid-row">
                  <td>${bid.price?.toLocaleString()}</td>
                  <td>{bid.amount}</td>
                  <td>${bid.total?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Column 3: Order Execution Form (BUY / SELL / SWAP) */}
        <div className="glass-card trade-panel">
          {/* Main Action Tabs */}
          <div className="order-type-tabs">
            <button
              className={`order-tab-btn buy ${tradeAction === 'BUY' ? 'active' : ''}`}
              onClick={() => setTradeAction('BUY')}
            >
              MUA {symbolParam}
            </button>
            <button
              className={`order-tab-btn sell ${tradeAction === 'SELL' ? 'active' : ''}`}
              onClick={() => setTradeAction('SELL')}
            >
              BÁN {symbolParam}
            </button>
            <button
              className={`order-tab-btn swap ${tradeAction === 'SWAP' ? 'active' : ''}`}
              onClick={() => setTradeAction('SWAP')}
            >
              HOÁN ĐỔI
            </button>
          </div>

          {/* Sub Order Type (Market / Limit) - for Buy/Sell */}
          {tradeAction !== 'SWAP' && (
            <div className="sub-order-types">
              <button
                className={`sub-type-btn ${orderType === 'MARKET' ? 'active' : ''}`}
                onClick={() => setOrderType('MARKET')}
              >
                Giá Thị Trường (Market)
              </button>
              <button
                className={`sub-type-btn ${orderType === 'LIMIT' ? 'active' : ''}`}
                onClick={() => {
                  setOrderType('LIMIT');
                  setLimitPrice(currentCoin?.currentPrice || '');
                }}
              >
                Lệnh Giới Hạn (Limit)
              </button>
            </div>
          )}

          {/* Wallet Balance Info */}
          <div className="trade-wallet-bar">
            <span>
              <Wallet size={14} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
              {tradeAction === 'BUY' ? 'Số dư khả dụng:' : `Sở hữu ${symbolParam}:`}
            </span>
            <span className="wallet-balance-val">
              {tradeAction === 'BUY'
                ? `$${wallet?.usdtBalance?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT`
                : `${currentHolding} ${symbolParam}`}
            </span>
          </div>

          {/* Form Fields */}
          <form onSubmit={handleExecuteTrade} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {tradeAction === 'SWAP' ? (
              <>
                <div className="form-group">
                  <label>Từ đồng tiền</label>
                  <select value={symbolParam} onChange={(e) => handleSelectCoin(e.target.value)}>
                    <option value="USDT">USDT (Tether)</option>
                    {allCoins.map((c) => (
                      <option key={c.symbol} value={c.symbol}>
                        {c.name} ({c.symbol})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Sang đồng tiền</label>
                  <select value={swapToSymbol} onChange={(e) => setSwapToSymbol(e.target.value)}>
                    <option value="USDT">USDT (Tether)</option>
                    {allCoins
                      .filter((c) => c.symbol !== symbolParam)
                      .map((c) => (
                        <option key={c.symbol} value={c.symbol}>
                          {c.name} ({c.symbol})
                        </option>
                      ))}
                  </select>
                </div>
              </>
            ) : (
              orderType === 'LIMIT' && (
                <div className="form-group">
                  <label>Giá đặt lệnh ($ USD)</label>
                  <input
                    type="number"
                    step="any"
                    value={limitPrice}
                    onChange={(e) => setLimitPrice(e.target.value)}
                    placeholder="Mức giá giới hạn"
                    required
                  />
                </div>
              )
            )}

            <div className="form-group">
              <label>Số lượng ({tradeAction === 'SWAP' ? symbolParam : symbolParam})</label>
              <input
                type="number"
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                required
              />
            </div>

            {/* Quick Percentage Chips */}
            <div className="percent-grid">
              <button type="button" className="percent-btn" onClick={() => handlePercentClick(25)}>25%</button>
              <button type="button" className="percent-btn" onClick={() => handlePercentClick(50)}>50%</button>
              <button type="button" className="percent-btn" onClick={() => handlePercentClick(75)}>75%</button>
              <button type="button" className="percent-btn" onClick={() => handlePercentClick(100)}>100%</button>
            </div>

            {/* Trade Summary */}
            <div className="trade-summary-box">
              <div className="trade-summary-row">
                <span>Ước tính giá trị:</span>
                <span>${estTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT</span>
              </div>
              <div className="trade-summary-row">
                <span>Phí giao dịch ({tradeAction === 'SWAP' ? '0.05%' : '0.1%'}):</span>
                <span>${estFee.toFixed(3)} USDT</span>
              </div>
            </div>

            {/* Action Submit Button */}
            <button
              type="submit"
              className={`btn-trade-submit ${
                tradeAction === 'BUY'
                  ? 'btn-trade-buy'
                  : tradeAction === 'SELL'
                  ? 'btn-trade-sell'
                  : 'btn-trade-swap'
              }`}
              disabled={submitting}
            >
              {submitting
                ? 'Đang thực hiện lệnh...'
                : tradeAction === 'BUY'
                ? `MUA ${symbolParam}`
                : tradeAction === 'SELL'
                ? `BÁN ${symbolParam}`
                : `HOÁN ĐỔI ${symbolParam} SANG ${swapToSymbol}`}
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Orders Panel (Pending Limit Orders & History) */}
      <div className="glass-card trading-bottom-panel">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className={`category-pill ${bottomTab === 'OPEN_ORDERS' ? 'active' : ''}`}
              onClick={() => setBottomTab('OPEN_ORDERS')}
            >
              Lệnh Đang Chờ Khớp ({pendingOrders.length})
            </button>
            <button
              className={`category-pill ${bottomTab === 'RECENT_ORDERS' ? 'active' : ''}`}
              onClick={() => setBottomTab('RECENT_ORDERS')}
            >
              Lịch Sử Lệnh Gần Đây
            </button>
          </div>
          <Link to="/transactions" className="btn-secondary" style={{ fontSize: '0.82rem', padding: '6px 14px', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span>Xem toàn bộ lịch sử</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {bottomTab === 'OPEN_ORDERS' ? (
          pendingOrders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
              Không có lệnh chờ khớp nào.
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="trading-table">
                <thead>
                  <tr>
                    <th>Mã Lệnh</th>
                    <th>Thời Gian</th>
                    <th>Cặp Giao Dịch</th>
                    <th>Loại Lệnh</th>
                    <th>Giá Đặt</th>
                    <th>Số Lượng</th>
                    <th>Tổng Tiền</th>
                    <th>Trạng Thái</th>
                    <th style={{ textAlign: 'center' }}>Thao Tác</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingOrders.map((ord) => (
                    <tr key={ord._id}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{ord.orderCode}</td>
                      <td>{new Date(ord.createdAt).toLocaleTimeString('vi-VN')}</td>
                      <td style={{ fontWeight: 700 }}>{ord.pair}</td>
                      <td>
                        <span className={`type-badge type-${ord.type}`}>{ord.type} ({ord.orderType})</span>
                      </td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>${ord.price?.toLocaleString()}</td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>{ord.amount}</td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>${ord.total?.toLocaleString()}</td>
                      <td>
                        <span className="status-badge-order status-PENDING">Chờ khớp</span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <button
                          className="btn-danger"
                          style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                          onClick={() => handleCancelOrder(ord._id)}
                          title="Hủy lệnh này"
                        >
                          <XCircle size={12} style={{ display: 'inline', marginRight: 4 }} />
                          Hủy Lệnh
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="trading-table">
              <thead>
                <tr>
                  <th>Mã Lệnh</th>
                  <th>Thời Gian</th>
                  <th>Cặp Giao Dịch</th>
                  <th>Loại Lệnh</th>
                  <th>Giá Khớp</th>
                  <th>Số Lượng</th>
                  <th>Tổng Giá Trị</th>
                  <th>Phí</th>
                  <th>Trạng Thái</th>
                </tr>
              </thead>
              <tbody>
                {userOrders.slice(0, 8).map((ord) => (
                  <tr key={ord._id}>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{ord.orderCode}</td>
                    <td>{new Date(ord.createdAt).toLocaleString('vi-VN')}</td>
                    <td style={{ fontWeight: 700 }}>{ord.pair}</td>
                    <td>
                      <span className={`type-badge type-${ord.type}`}>{ord.type}</span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>${ord.price?.toLocaleString()}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{ord.amount}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>${ord.total?.toLocaleString()}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>${ord.fee?.toFixed(3)}</td>
                    <td>
                      <span className={`status-badge-order status-${ord.status}`}>
                        {ord.status === 'COMPLETED' ? 'Thành công' : ord.status === 'CANCELLED' ? 'Đã hủy' : 'Chờ khớp'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default TradingPage;
