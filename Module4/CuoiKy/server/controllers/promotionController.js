const Promotion = require('../models/Promotion');
const Wallet = require('../models/Wallet');

// @desc    Get all promotions & rewards
// @route   GET /api/promotions
// @access  Private
const getPromotions = async (req, res) => {
  try {
    const promotions = await Promotion.find().sort({ createdAt: -1 });

    const enriched = promotions.map((p) => {
      const isClaimed = p.claimedUsers.some((u) => u.toString() === req.user.id);
      return {
        ...p.toObject(),
        isClaimed,
      };
    });

    return res.status(200).json({
      success: true,
      data: enriched,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi tải danh sách khuyến mãi: ' + error.message,
    });
  }
};

// @desc    Claim a promotion code or welcome reward
// @route   POST /api/promotions/claim
// @access  Private
const claimPromotion = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập mã khuyến mãi',
      });
    }

    const promotion = await Promotion.findOne({ code: code.toUpperCase().trim() });

    if (!promotion) {
      return res.status(404).json({
        success: false,
        message: 'Mã khuyến mãi không tồn tại hoặc đã hết hạn',
      });
    }

    if (promotion.claimedUsers.includes(req.user.id)) {
      return res.status(400).json({
        success: false,
        message: 'Bạn đã nhận ưu đãi từ mã khuyến mãi này rồi',
      });
    }

    // Award bonus if applicable
    if (promotion.rewardAmount > 0) {
      let wallet = await Wallet.findOne({ user: req.user.id });
      if (!wallet) {
        wallet = await Wallet.create({ user: req.user.id, usdtBalance: 50000 });
      }

      if (promotion.rewardSymbol === 'USDT') {
        wallet.usdtBalance += promotion.rewardAmount;
      } else {
        const asset = wallet.assets.find((a) => a.symbol === promotion.rewardSymbol);
        if (asset) {
          asset.amount += promotion.rewardAmount;
        } else {
          wallet.assets.push({
            symbol: promotion.rewardSymbol,
            name: promotion.rewardSymbol,
            amount: promotion.rewardAmount,
            averageBuyPrice: 0,
          });
        }
      }
      await wallet.save();
    }

    promotion.claimedUsers.push(req.user.id);
    await promotion.save();

    return res.status(200).json({
      success: true,
      message: `Chúc mừng bạn đã nhận thành công ưu đãi: ${promotion.title}! ${
        promotion.rewardAmount > 0 ? `(+${promotion.rewardAmount} ${promotion.rewardSymbol})` : ''
      }`,
      data: promotion,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi kích hoạt khuyến mãi: ' + error.message,
    });
  }
};

// @desc    Spin Lucky Wheel to win prizes
// @route   POST /api/promotions/lucky-spin
// @access  Private
const spinLuckyWheel = async (req, res) => {
  try {
    const wheelPrizes = [
      { id: 1, label: '10 USDT', amount: 10, symbol: 'USDT', prob: 0.3 },
      { id: 2, label: '25 USDT', amount: 25, symbol: 'USDT', prob: 0.2 },
      { id: 3, label: '0.05 SOL', amount: 0.05, symbol: 'SOL', prob: 0.2 },
      { id: 4, label: '50 USDT', amount: 50, symbol: 'USDT', prob: 0.15 },
      { id: 5, label: '0.001 BTC', amount: 0.001, symbol: 'BTC', prob: 0.1 },
      { id: 6, label: '100 USDT (Jackpot)', amount: 100, symbol: 'USDT', prob: 0.05 },
    ];

    // Pick prize based on probability
    const rand = Math.random();
    let accumulated = 0;
    let wonPrize = wheelPrizes[0];

    for (const prize of wheelPrizes) {
      accumulated += prize.prob;
      if (rand <= accumulated) {
        wonPrize = prize;
        break;
      }
    }

    // Credit prize to wallet
    let wallet = await Wallet.findOne({ user: req.user.id });
    if (!wallet) {
      wallet = await Wallet.create({ user: req.user.id, usdtBalance: 50000 });
    }

    if (wonPrize.symbol === 'USDT') {
      wallet.usdtBalance += wonPrize.amount;
    } else {
      const asset = wallet.assets.find((a) => a.symbol === wonPrize.symbol);
      if (asset) {
        asset.amount += wonPrize.amount;
      } else {
        wallet.assets.push({
          symbol: wonPrize.symbol,
          name: wonPrize.symbol === 'BTC' ? 'Bitcoin' : 'Solana',
          amount: wonPrize.amount,
          averageBuyPrice: 0,
        });
      }
    }
    await wallet.save();

    return res.status(200).json({
      success: true,
      message: `🎉 Chúc mừng bạn đã quay trúng phần thưởng: ${wonPrize.label}!`,
      data: {
        prize: wonPrize,
        newBalance: wallet.usdtBalance,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi quay vòng quay may mắn: ' + error.message,
    });
  }
};

module.exports = {
  getPromotions,
  claimPromotion,
  spinLuckyWheel,
};
