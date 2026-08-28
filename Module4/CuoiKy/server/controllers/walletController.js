const Wallet = require('../models/Wallet');
const Crypto = require('../models/Crypto');

// Helper to ensure wallet exists
const getOrCreateWallet = async (userId) => {
  let wallet = await Wallet.findOne({ user: userId });
  if (!wallet) {
    wallet = await Wallet.create({
      user: userId,
      usdtBalance: 50000,
      assets: [
        { symbol: 'BTC', name: 'Bitcoin', amount: 0.5, averageBuyPrice: 92000 },
        { symbol: 'ETH', name: 'Ethereum', amount: 4.2, averageBuyPrice: 2650 },
        { symbol: 'SOL', name: 'Solana', amount: 25, averageBuyPrice: 175 },
      ],
    });
  }
  return wallet;
};

// @desc    Get user's wallet with live asset calculations and PnL
// @route   GET /api/wallet
// @access  Private
const getWallet = async (req, res) => {
  try {
    const wallet = await getOrCreateWallet(req.user.id);
    const cryptos = await Crypto.find();
    const cryptoMap = {};
    cryptos.forEach((c) => {
      cryptoMap[c.symbol] = c;
    });

    let totalCryptoValueUsd = 0;
    let totalInvestedUsd = 0;

    const enrichedAssets = wallet.assets.map((asset) => {
      const liveCoin = cryptoMap[asset.symbol];
      const currentPrice = liveCoin ? liveCoin.currentPrice : asset.averageBuyPrice;
      const totalValue = asset.amount * currentPrice;
      const initialCost = asset.amount * (asset.averageBuyPrice || currentPrice);
      const pnlUsd = totalValue - initialCost;
      const pnlPercent = initialCost > 0 ? (pnlUsd / initialCost) * 100 : 0;

      totalCryptoValueUsd += totalValue;
      totalInvestedUsd += initialCost;

      return {
        symbol: asset.symbol,
        name: asset.name,
        icon: liveCoin?.icon || '',
        amount: asset.amount,
        averageBuyPrice: asset.averageBuyPrice,
        currentPrice,
        change24h: liveCoin?.change24h || 0,
        totalValue,
        pnlUsd,
        pnlPercent,
      };
    });

    const netWorth = wallet.usdtBalance + totalCryptoValueUsd;
    const totalPnlUsd = totalCryptoValueUsd - totalInvestedUsd;
    const totalPnlPercent = totalInvestedUsd > 0 ? (totalPnlUsd / totalInvestedUsd) * 100 : 0;

    // Calculate allocation percentage
    const allocation = [
      {
        name: 'USDT (Cash)',
        symbol: 'USDT',
        value: wallet.usdtBalance,
        percent: netWorth > 0 ? Number(((wallet.usdtBalance / netWorth) * 100).toFixed(1)) : 0,
        color: '#00f2fe',
      },
      ...enrichedAssets.map((a, idx) => {
        const colors = ['#f59e0b', '#8b5cf6', '#10b981', '#ec4899', '#3b82f6', '#06b6d4'];
        return {
          name: a.name,
          symbol: a.symbol,
          value: a.totalValue,
          percent: netWorth > 0 ? Number(((a.totalValue / netWorth) * 100).toFixed(1)) : 0,
          color: colors[idx % colors.length],
        };
      }),
    ];

    return res.status(200).json({
      success: true,
      data: {
        usdtBalance: wallet.usdtBalance,
        totalCryptoValueUsd,
        netWorth,
        totalPnlUsd,
        totalPnlPercent,
        assets: enrichedAssets,
        allocation,
      },
    });
  } catch (error) {
    console.error('getWallet error:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi tải thông tin tài sản ví: ' + error.message,
    });
  }
};

module.exports = {
  getWallet,
};
