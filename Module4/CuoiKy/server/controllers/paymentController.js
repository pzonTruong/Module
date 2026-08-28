const PaymentTransaction = require('../models/PaymentTransaction');
const Wallet = require('../models/Wallet');

// Helper to ensure wallet exists
const getOrCreateWallet = async (userId) => {
  let wallet = await Wallet.findOne({ user: userId });
  if (!wallet) {
    wallet = await Wallet.create({
      user: userId,
      usdtBalance: 50000,
      assets: [],
    });
  }
  return wallet;
};

// @desc    Get user's payment / deposit / withdraw transactions
// @route   GET /api/payment/transactions
// @access  Private
const getTransactions = async (req, res) => {
  try {
    const { type, status, page = 1, limit = 50 } = req.query;
    let query = { user: req.user.id };

    if (type && type !== 'ALL') query.type = type;
    if (status && status !== 'ALL') query.status = status;

    const total = await PaymentTransaction.countDocuments(query);
    const transactions = await PaymentTransaction.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    return res.status(200).json({
      success: true,
      count: transactions.length,
      total,
      data: transactions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi tải lịch sử thanh toán: ' + error.message,
    });
  }
};

// @desc    Create Deposit transaction
// @route   POST /api/payment/deposit
// @access  Private
const createDeposit = async (req, res) => {
  try {
    const { amount, method = 'BANK_TRANSFER', bankName, accountNumber, cryptoAddress, network } = req.body;

    if (!amount || Number(amount) < 10) {
      return res.status(400).json({
        success: false,
        message: 'Số tiền nạp tối thiểu là 10 USDT',
      });
    }

    const depositAmount = Number(amount);
    const fee = method === 'VISA_MASTERCARD' ? depositAmount * 0.015 : 0; // 1.5% fee for card
    const netAmount = depositAmount - fee;

    const wallet = await getOrCreateWallet(req.user.id);
    wallet.usdtBalance += netAmount;
    await wallet.save();

    const txCode = `DEP-${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 1000)}`;

    const transaction = await PaymentTransaction.create({
      txCode,
      user: req.user.id,
      type: 'DEPOSIT',
      method,
      amount: depositAmount,
      fee,
      netAmount,
      currency: 'USDT',
      bankName: bankName || '',
      accountNumber: accountNumber || '',
      cryptoAddress: cryptoAddress || '',
      network: network || 'TRC20',
      status: 'SUCCESS',
    });

    return res.status(201).json({
      success: true,
      message: `Nạp thành công $${netAmount.toLocaleString()} USDT vào ví!`,
      data: transaction,
      newBalance: wallet.usdtBalance,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi nạp tiền: ' + error.message,
    });
  }
};

// @desc    Create Withdraw transaction
// @route   POST /api/payment/withdraw
// @access  Private
const createWithdraw = async (req, res) => {
  try {
    const { amount, method = 'BANK_TRANSFER', bankName, accountNumber, accountHolder, cryptoAddress, network } = req.body;

    if (!amount || Number(amount) < 20) {
      return res.status(400).json({
        success: false,
        message: 'Số tiền rút tối thiểu là 20 USDT',
      });
    }

    const withdrawAmount = Number(amount);
    const fee = method === 'CRYPTO_TRANSFER' ? 1.0 : 0.5; // Fixed fee
    const netAmount = withdrawAmount - fee;

    const wallet = await getOrCreateWallet(req.user.id);
    if (wallet.usdtBalance < withdrawAmount) {
      return res.status(400).json({
        success: false,
        message: `Số dư không đủ để rút. Số dư hiện tại: $${wallet.usdtBalance.toLocaleString()} USDT`,
      });
    }

    wallet.usdtBalance -= withdrawAmount;
    await wallet.save();

    const txCode = `WTH-${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 1000)}`;

    const transaction = await PaymentTransaction.create({
      txCode,
      user: req.user.id,
      type: 'WITHDRAW',
      method,
      amount: withdrawAmount,
      fee,
      netAmount,
      currency: 'USDT',
      bankName: bankName || '',
      accountNumber: accountNumber || '',
      accountHolder: accountHolder || '',
      cryptoAddress: cryptoAddress || '',
      network: network || 'TRC20',
      status: 'SUCCESS',
    });

    return res.status(201).json({
      success: true,
      message: `Tạo lệnh rút $${withdrawAmount.toLocaleString()} USDT thành công! Tiền sẽ được chuyển trong ít phút.`,
      data: transaction,
      newBalance: wallet.usdtBalance,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi rút tiền: ' + error.message,
    });
  }
};

module.exports = {
  getTransactions,
  createDeposit,
  createWithdraw,
};
