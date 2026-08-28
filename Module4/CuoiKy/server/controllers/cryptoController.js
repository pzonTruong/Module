const Crypto = require('../models/Crypto');

// Helper to generate simulated historical chart data based on current price and timeframe
const generateHistoryData = (currentPrice, timeframe = '24H') => {
  let points = 24;
  let volatility = 0.015; // 1.5%
  let timeStepMinutes = 60;

  switch (timeframe) {
    case '1H':
      points = 30;
      volatility = 0.003;
      timeStepMinutes = 2;
      break;
    case '4H':
      points = 24;
      volatility = 0.008;
      timeStepMinutes = 10;
      break;
    case '24H':
      points = 24;
      volatility = 0.015;
      timeStepMinutes = 60;
      break;
    case '7D':
      points = 28;
      volatility = 0.035;
      timeStepMinutes = 6 * 60;
      break;
    case '1M':
      points = 30;
      volatility = 0.06;
      timeStepMinutes = 24 * 60;
      break;
    case '1Y':
      points = 52;
      volatility = 0.15;
      timeStepMinutes = 7 * 24 * 60;
      break;
    default:
      points = 24;
      volatility = 0.015;
      timeStepMinutes = 60;
  }

  const now = Date.now();
  const data = [];
  let price = currentPrice * (1 - volatility * (Math.random() - 0.45) * 3);

  for (let i = points; i >= 0; i--) {
    const timestamp = new Date(now - i * timeStepMinutes * 60 * 1000);
    const timeStr =
      timeframe === '1H' || timeframe === '4H' || timeframe === '24H'
        ? timestamp.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
        : timestamp.toLocaleDateString('vi-VN', { month: 'short', day: 'numeric' });

    // Brownian motion simulation
    const delta = (Math.random() - 0.48) * volatility * price;
    price = Math.max(price * 0.5, price + delta);
    
    // For last point, stick close to current price
    if (i === 0) {
      price = currentPrice;
    }

    const open = Number((price * (1 + (Math.random() - 0.5) * 0.004)).toFixed(2));
    const close = Number(price.toFixed(2));
    const high = Number((Math.max(open, close) * (1 + Math.random() * 0.006)).toFixed(2));
    const low = Number((Math.min(open, close) * (1 - Math.random() * 0.006)).toFixed(2));
    const volume = Math.floor((currentPrice * 1000 + Math.random() * 50000) / (i + 1));

    data.push({
      time: timeStr,
      timestamp: timestamp.toISOString(),
      price: Number(price.toFixed(2)),
      open,
      high,
      low,
      close,
      volume,
    });
  }

  return data;
};

// @desc    Get all cryptos with filters, search, sort
// @route   GET /api/crypto
// @access  Public
const getAllCrypto = async (req, res) => {
  try {
    const { search, category, sortBy, order = 'asc', page = 1, limit = 50 } = req.query;

    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { symbol: { $regex: search, $options: 'i' } },
      ];
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    let sortOptions = { rank: 1 };
    if (sortBy) {
      const sortDirection = order === 'desc' ? -1 : 1;
      sortOptions = { [sortBy]: sortDirection };
    }

    const total = await Crypto.countDocuments(query);
    const cryptos = await Crypto.find(query)
      .sort(sortOptions)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    return res.status(200).json({
      success: true,
      count: cryptos.length,
      total,
      data: cryptos,
    });
  } catch (error) {
    console.error('getAllCrypto error:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi tải dữ liệu tiền điện tử: ' + error.message,
    });
  }
};

// @desc    Get single crypto details by symbol
// @route   GET /api/crypto/:symbol
// @access  Public
const getCryptoBySymbol = async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const crypto = await Crypto.findOne({ symbol });

    if (!crypto) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy thông tin đồng tiền '${symbol}'`,
      });
    }

    // Generate dynamic technical indicator stats
    const rsi = Math.floor(40 + Math.random() * 30);
    const ma20 = (crypto.currentPrice * (1 + (Math.random() - 0.5) * 0.02)).toFixed(2);
    const ma50 = (crypto.currentPrice * (1 + (Math.random() - 0.5) * 0.04)).toFixed(2);

    return res.status(200).json({
      success: true,
      data: {
        ...crypto.toObject(),
        technicalIndicators: {
          rsi,
          rsiSignal: rsi > 70 ? 'Overbought (Quá mua)' : rsi < 30 ? 'Oversold (Quá bán)' : 'Neutral (Trung lập)',
          ma20: Number(ma20),
          ma50: Number(ma50),
          recommendation: crypto.change24h > 2 ? 'STRONG BUY' : crypto.change24h > 0 ? 'BUY' : crypto.change24h < -3 ? 'STRONG SELL' : 'HOLD',
        },
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ: ' + error.message,
    });
  }
};

// @desc    Get crypto history chart data
// @route   GET /api/crypto/:symbol/history
// @access  Public
const getCryptoHistory = async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const timeframe = req.query.timeframe || '24H';

    const crypto = await Crypto.findOne({ symbol });
    if (!crypto) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy đồng tiền '${symbol}'`,
      });
    }

    const historyData = generateHistoryData(crypto.currentPrice, timeframe);

    return res.status(200).json({
      success: true,
      symbol,
      timeframe,
      data: historyData,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi tải biểu đồ lịch sử: ' + error.message,
    });
  }
};

// @desc    Get overall market statistics
// @route   GET /api/crypto/market/overview
// @access  Public
const getMarketOverview = async (req, res) => {
  try {
    const cryptos = await Crypto.find();

    const totalMarketCap = cryptos.reduce((acc, curr) => acc + (curr.marketCap || 0), 0);
    const totalVolume24h = cryptos.reduce((acc, curr) => acc + (curr.volume24h || 0), 0);

    const btc = cryptos.find((c) => c.symbol === 'BTC');
    const btcDominance = btc && totalMarketCap > 0 ? ((btc.marketCap / totalMarketCap) * 100).toFixed(1) : '54.2';

    // Top Gainers & Losers
    const sortedByChange = [...cryptos].sort((a, b) => b.change24h - a.change24h);
    const topGainers = sortedByChange.slice(0, 4);
    const topLosers = [...sortedByChange].reverse().slice(0, 4);

    return res.status(200).json({
      success: true,
      data: {
        totalMarketCap,
        totalVolume24h,
        btcDominance: Number(btcDominance),
        activeCryptosCount: cryptos.length,
        fearAndGreedIndex: {
          value: 68,
          sentiment: 'Greed (Tham lam)',
        },
        topGainers,
        topLosers,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi tải tổng quan thị trường: ' + error.message,
    });
  }
};

module.exports = {
  getAllCrypto,
  getCryptoBySymbol,
  getCryptoHistory,
  getMarketOverview,
};
