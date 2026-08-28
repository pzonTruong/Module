const Order = require('../models/Order');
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

// @desc    Place BUY or SELL order
// @route   POST /api/trading/order
// @access  Private (Trader, Admin)
const placeOrder = async (req, res) => {
  try {
    const { type, orderType = 'MARKET', symbol, amount, price } = req.body;

    if (!type || !symbol || !amount) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng cung cấp đầy đủ: Loại lệnh (BUY/SELL), mã coin và số lượng',
      });
    }

    const symbolUpper = symbol.toUpperCase().trim();
    const crypto = await Crypto.findOne({ symbol: symbolUpper });

    if (!crypto) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy thông tin đồng tiền '${symbolUpper}'`,
      });
    }

    const executionPrice = orderType === 'MARKET' ? crypto.currentPrice : Number(price);
    if (!executionPrice || executionPrice <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Mức giá không hợp lệ',
      });
    }

    const totalValue = Number(amount) * executionPrice;
    const fee = totalValue * 0.001; // 0.1% trading fee

    const wallet = await getOrCreateWallet(req.user.id);
    const orderCode = `ORD-${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 1000)}`;

    if (type === 'BUY') {
      const totalCost = totalValue + fee;
      if (wallet.usdtBalance < totalCost) {
        return res.status(400).json({
          success: false,
          message: `Số dư USDT không đủ. Bạn cần $${totalCost.toLocaleString()} (bao gồm phí $${fee.toFixed(2)}) nhưng chỉ có $${wallet.usdtBalance.toLocaleString()}`,
        });
      }

      // If Market order, execute immediately
      if (orderType === 'MARKET') {
        wallet.usdtBalance -= totalCost;

        // Add or update asset in wallet
        const assetIndex = wallet.assets.findIndex((a) => a.symbol === symbolUpper);
        if (assetIndex > -1) {
          const currentAsset = wallet.assets[assetIndex];
          const newAmount = currentAsset.amount + Number(amount);
          const newAvgPrice =
            (currentAsset.amount * currentAsset.averageBuyPrice + totalValue) / newAmount;
          currentAsset.amount = newAmount;
          currentAsset.averageBuyPrice = newAvgPrice;
        } else {
          wallet.assets.push({
            symbol: symbolUpper,
            name: crypto.name,
            amount: Number(amount),
            averageBuyPrice: executionPrice,
          });
        }
        await wallet.save();
      }

      const order = await Order.create({
        orderCode,
        user: req.user.id,
        type: 'BUY',
        orderType,
        pair: `${symbolUpper}/USDT`,
        amount: Number(amount),
        price: executionPrice,
        total: totalValue,
        fee,
        status: orderType === 'MARKET' ? 'COMPLETED' : 'PENDING',
      });

      return res.status(201).json({
        success: true,
        message:
          orderType === 'MARKET'
            ? `Khớp lệnh MUA thành công ${amount} ${symbolUpper} giá $${executionPrice.toLocaleString()}!`
            : `Đã đặt lệnh MUA giới hạn ${amount} ${symbolUpper} tại giá $${executionPrice.toLocaleString()}`,
        data: order,
        wallet: {
          usdtBalance: wallet.usdtBalance,
          assets: wallet.assets,
        },
      });
    } else if (type === 'SELL') {
      const assetIndex = wallet.assets.findIndex((a) => a.symbol === symbolUpper);
      if (assetIndex === -1 || wallet.assets[assetIndex].amount < Number(amount)) {
        const currentHolding = assetIndex > -1 ? wallet.assets[assetIndex].amount : 0;
        return res.status(400).json({
          success: false,
          message: `Số dư ${symbolUpper} không đủ để bán. Bạn có ${currentHolding} ${symbolUpper}`,
        });
      }

      // If Market order, execute immediately
      if (orderType === 'MARKET') {
        const netReceive = totalValue - fee;
        wallet.usdtBalance += netReceive;
        wallet.assets[assetIndex].amount -= Number(amount);

        if (wallet.assets[assetIndex].amount <= 0.000001) {
          wallet.assets.splice(assetIndex, 1);
        }
        await wallet.save();
      }

      const order = await Order.create({
        orderCode,
        user: req.user.id,
        type: 'SELL',
        orderType,
        pair: `${symbolUpper}/USDT`,
        amount: Number(amount),
        price: executionPrice,
        total: totalValue,
        fee,
        status: orderType === 'MARKET' ? 'COMPLETED' : 'PENDING',
      });

      return res.status(201).json({
        success: true,
        message:
          orderType === 'MARKET'
            ? `Khớp lệnh BÁN thành công ${amount} ${symbolUpper} thu về $${(totalValue - fee).toLocaleString()} USDT!`
            : `Đã đặt lệnh BÁN giới hạn ${amount} ${symbolUpper} tại giá $${executionPrice.toLocaleString()}`,
        data: order,
        wallet: {
          usdtBalance: wallet.usdtBalance,
          assets: wallet.assets,
        },
      });
    }
  } catch (error) {
    console.error('placeOrder error:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi đặt lệnh giao dịch: ' + error.message,
    });
  }
};

// @desc    Swap directly between two cryptocurrencies
// @route   POST /api/trading/swap
// @access  Private (Trader, Admin)
const swapCoins = async (req, res) => {
  try {
    const { fromSymbol, toSymbol, fromAmount } = req.body;

    if (!fromSymbol || !toSymbol || !fromAmount || Number(fromAmount) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng cung cấp đồng tiền nguồn, đồng tiền đích và số lượng muốn chuyển đổi',
      });
    }

    const fromSym = fromSymbol.toUpperCase().trim();
    const toSym = toSymbol.toUpperCase().trim();

    if (fromSym === toSym) {
      return res.status(400).json({
        success: false,
        message: 'Không thể hoán đổi hai đồng tiền giống nhau',
      });
    }

    const wallet = await getOrCreateWallet(req.user.id);

    // Get prices
    let fromPrice = 1;
    let toPrice = 1;
    let toName = toSym;

    if (fromSym !== 'USDT') {
      const fromCrypto = await Crypto.findOne({ symbol: fromSym });
      if (!fromCrypto) return res.status(404).json({ success: false, message: `Không tìm thấy ${fromSym}` });
      fromPrice = fromCrypto.currentPrice;

      // Check balance
      const asset = wallet.assets.find((a) => a.symbol === fromSym);
      if (!asset || asset.amount < Number(fromAmount)) {
        return res.status(400).json({
          success: false,
          message: `Số dư ${fromSym} không đủ (Khả dụng: ${asset ? asset.amount : 0} ${fromSym})`,
        });
      }
      asset.amount -= Number(fromAmount);
      if (asset.amount <= 0.000001) {
        wallet.assets = wallet.assets.filter((a) => a.symbol !== fromSym);
      }
    } else {
      // From USDT
      if (wallet.usdtBalance < Number(fromAmount)) {
        return res.status(400).json({
          success: false,
          message: `Số dư USDT không đủ (Khả dụng: $${wallet.usdtBalance.toLocaleString()})`,
        });
      }
      wallet.usdtBalance -= Number(fromAmount);
    }

    if (toSym !== 'USDT') {
      const toCrypto = await Crypto.findOne({ symbol: toSym });
      if (!toCrypto) return res.status(404).json({ success: false, message: `Không tìm thấy ${toSym}` });
      toPrice = toCrypto.currentPrice;
      toName = toCrypto.name;
    }

    const totalUsdValue = Number(fromAmount) * fromPrice;
    const fee = totalUsdValue * 0.0005; // 0.05% swap fee
    const toAmount = (totalUsdValue - fee) / toPrice;

    // Credit destination
    if (toSym === 'USDT') {
      wallet.usdtBalance += totalUsdValue - fee;
    } else {
      const toAsset = wallet.assets.find((a) => a.symbol === toSym);
      if (toAsset) {
        const newTotalAmt = toAsset.amount + toAmount;
        toAsset.averageBuyPrice = (toAsset.amount * toAsset.averageBuyPrice + (totalUsdValue - fee)) / newTotalAmt;
        toAsset.amount = newTotalAmt;
      } else {
        wallet.assets.push({
          symbol: toSym,
          name: toName,
          amount: toAmount,
          averageBuyPrice: toPrice,
        });
      }
    }

    await wallet.save();

    const orderCode = `SWP-${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 1000)}`;
    const order = await Order.create({
      orderCode,
      user: req.user.id,
      type: 'SWAP',
      orderType: 'MARKET',
      pair: `${fromSym}/${toSym}`,
      fromSymbol: fromSym,
      toSymbol: toSym,
      amount: Number(fromAmount),
      price: fromPrice / toPrice,
      total: totalUsdValue,
      fee,
      status: 'COMPLETED',
    });

    return res.status(200).json({
      success: true,
      message: `Chuyển đổi thành công ${fromAmount} ${fromSym} sang ${toAmount.toFixed(6)} ${toSym}!`,
      data: order,
      wallet: {
        usdtBalance: wallet.usdtBalance,
        assets: wallet.assets,
      },
    });
  } catch (error) {
    console.error('swapCoins error:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi thực hiện Swap: ' + error.message,
    });
  }
};

// @desc    Cancel a pending limit order
// @route   POST /api/trading/order/:id/cancel
// @access  Private
const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user.id });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy lệnh giao dịch',
      });
    }

    if (order.status !== 'PENDING') {
      return res.status(400).json({
        success: false,
        message: 'Chỉ có thể hủy các lệnh đang ở trạng thái Chờ Khớp (Pending)',
      });
    }

    order.status = 'CANCELLED';
    await order.save();

    return res.status(200).json({
      success: true,
      message: `Đã hủy lệnh ${order.orderCode} thành công`,
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi khi hủy lệnh giao dịch: ' + error.message,
    });
  }
};

// @desc    Get user transaction orders history
// @route   GET /api/trading/orders
// @access  Private
const getOrders = async (req, res) => {
  try {
    const { type, status, pair, page = 1, limit = 50 } = req.query;
    let query = { user: req.user.id };

    if (type && type !== 'ALL') query.type = type;
    if (status && status !== 'ALL') query.status = status;
    if (pair && pair !== 'ALL') query.pair = pair;

    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    return res.status(200).json({
      success: true,
      count: orders.length,
      total,
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi tải lịch sử giao dịch: ' + error.message,
    });
  }
};

module.exports = {
  placeOrder,
  swapCoins,
  cancelOrder,
  getOrders,
};
