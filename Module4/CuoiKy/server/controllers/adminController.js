const User = require('../models/User');
const Order = require('../models/Order');
const Crypto = require('../models/Crypto');
const Wallet = require('../models/Wallet');
const PaymentTransaction = require('../models/PaymentTransaction');
const SupportTicket = require('../models/SupportTicket');
const Promotion = require('../models/Promotion');
const SystemConfig = require('../models/SystemConfig');
const SystemNotification = require('../models/SystemNotification');
const ApiKey = require('../models/ApiKey');
const AuditLog = require('../models/AuditLog');

// Helper to log admin actions
const logAction = async (adminEmail, action, target, details) => {
  try {
    await AuditLog.create({
      action,
      adminEmail,
      target,
      details,
    });
  } catch (err) {
    console.error('AuditLog error:', err);
  }
};

// -------------------------------------------------------------
// AD-ADM01: USER MANAGEMENT
// -------------------------------------------------------------
const getUsers = async (req, res) => {
  try {
    const { search, role, page = 1, limit = 50 } = req.query;
    let query = {};
    if (search) {
      query.$or = [
        { fullname: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }
    if (role && role !== 'ALL') query.role = role;

    const total = await User.countDocuments(query);
    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    return res.status(200).json({ success: true, count: users.length, total, data: users });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { fullname, email, password, role, phone } = req.body;
    if (!fullname || !email || !password) {
      return res.status(400).json({ success: false, message: 'Thiếu thông tin bắt buộc' });
    }

    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) {
      return res.status(400).json({ success: false, message: 'Email đã tồn tại' });
    }

    const user = await User.create({
      fullname: fullname.trim(),
      email: email.toLowerCase().trim(),
      password,
      role: role || 'Viewer',
      phone: phone || '',
    });

    if (role === 'Trader') {
      await Wallet.create({ user: user._id, usdtBalance: 50000 });
    }

    await logAction(req.user.email, 'CREATE_USER', user.email, `Tạo mới user role ${user.role}`);
    return res.status(201).json({ success: true, message: 'Tạo tài khoản thành công', data: user });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { fullname, role, phone } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'Không tìm thấy user' });

    if (fullname) user.fullname = fullname.trim();
    if (role) user.role = role;
    if (phone !== undefined) user.phone = phone;

    await user.save();
    await logAction(req.user.email, 'UPDATE_USER', user.email, `Cập nhật thông tin/role: ${role}`);
    return res.status(200).json({ success: true, message: 'Cập nhật user thành công', data: user });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'Không tìm thấy user' });

    await logAction(req.user.email, 'DELETE_USER', user.email, `Xóa tài khoản vĩnh viễn`);
    return res.status(200).json({ success: true, message: 'Đã xóa người dùng thành công' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// -------------------------------------------------------------
// AD-ADM02: TRANSACTION MANAGEMENT & AUDIT
// -------------------------------------------------------------
const getTransactions = async (req, res) => {
  try {
    const [orders, payments] = await Promise.all([
      Order.find().populate('user', 'fullname email').sort({ createdAt: -1 }).limit(100),
      PaymentTransaction.find().populate('user', 'fullname email').sort({ createdAt: -1 }).limit(100),
    ]);
    return res.status(200).json({
      success: true,
      data: { orders, payments },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const approvePayment = async (req, res) => {
  try {
    const tx = await PaymentTransaction.findById(req.params.id);
    if (!tx) return res.status(404).json({ success: false, message: 'Không tìm thấy giao dịch' });

    tx.status = 'SUCCESS';
    await tx.save();
    await logAction(req.user.email, 'APPROVE_PAYMENT', tx.txCode, `Duyệt giao dịch ${tx.type} ${tx.amount} USDT`);
    return res.status(200).json({ success: true, message: `Đã phê duyệt giao dịch ${tx.txCode}`, data: tx });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const rejectPayment = async (req, res) => {
  try {
    const tx = await PaymentTransaction.findById(req.params.id);
    if (!tx) return res.status(404).json({ success: false, message: 'Không tìm thấy giao dịch' });

    tx.status = 'FAILED';
    await tx.save();
    await logAction(req.user.email, 'REJECT_PAYMENT', tx.txCode, `Từ chối giao dịch ${tx.type} ${tx.amount} USDT`);
    return res.status(200).json({ success: true, message: `Đã từ chối giao dịch ${tx.txCode}`, data: tx });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// -------------------------------------------------------------
// AD-ADM03: PLATFORM ASSETS MANAGEMENT
// -------------------------------------------------------------
const getPlatformAssets = async (req, res) => {
  try {
    const cryptos = await Crypto.find();
    const wallets = await Wallet.find();

    const totalCirculatingUsdt = wallets.reduce((sum, w) => sum + (w.usdtBalance || 0), 0);

    const assetSummary = cryptos.map((coin) => {
      let totalAmountInWallets = 0;
      wallets.forEach((w) => {
        const found = w.assets.find((a) => a.symbol === coin.symbol);
        if (found) totalAmountInWallets += found.amount;
      });

      return {
        symbol: coin.symbol,
        name: coin.name,
        icon: coin.icon,
        currentPrice: coin.currentPrice,
        marketCap: coin.marketCap,
        userHoldings: Number(totalAmountInWallets.toFixed(4)),
        totalValueUsd: Number((totalAmountInWallets * coin.currentPrice).toFixed(2)),
        hotWalletReserve: Number((totalAmountInWallets * 1.25).toFixed(4)),
      };
    });

    const totalReserveValueUsd = assetSummary.reduce((s, a) => s + a.totalValueUsd, 0) + totalCirculatingUsdt;

    return res.status(200).json({
      success: true,
      data: {
        totalCirculatingUsdt,
        totalReserveValueUsd,
        activeWalletsCount: wallets.length,
        assetSummary,
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// -------------------------------------------------------------
// AD-ADM04: TRADING PAIRS MANAGEMENT
// -------------------------------------------------------------
const getTradingPairs = async (req, res) => {
  try {
    const cryptos = await Crypto.find().sort({ rank: 1 });
    return res.status(200).json({ success: true, count: cryptos.length, data: cryptos });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const createTradingPair = async (req, res) => {
  try {
    const { symbol, name, icon, currentPrice, category, description } = req.body;
    if (!symbol || !name || !currentPrice) {
      return res.status(400).json({ success: false, message: 'Thiếu thông tin cặp tiền bắt buộc' });
    }

    const exists = await Crypto.findOne({ symbol: symbol.toUpperCase() });
    if (exists) {
      return res.status(400).json({ success: false, message: `Mã ${symbol} đã tồn tại` });
    }

    const rankCount = await Crypto.countDocuments();
    const newCrypto = await Crypto.create({
      symbol: symbol.toUpperCase().trim(),
      name: name.trim(),
      icon: icon || 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
      currentPrice: Number(currentPrice),
      rank: rankCount + 1,
      category: category || 'Layer 1',
      description: description || '',
      high24h: Number(currentPrice) * 1.05,
      low24h: Number(currentPrice) * 0.95,
      volume24h: 1000000,
      marketCap: Number(currentPrice) * 10000000,
      sparkline: [currentPrice * 0.95, currentPrice * 0.98, currentPrice],
    });

    await logAction(req.user.email, 'CREATE_TRADING_PAIR', newCrypto.symbol, `Thêm cặp ${newCrypto.symbol}/USDT giá $${currentPrice}`);
    return res.status(201).json({ success: true, message: `Đã niêm yết cặp ${newCrypto.symbol}/USDT thành công!`, data: newCrypto });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const updateTradingPair = async (req, res) => {
  try {
    const { currentPrice, category, description } = req.body;
    const crypto = await Crypto.findById(req.params.id);
    if (!crypto) return res.status(404).json({ success: false, message: 'Không tìm thấy cặp tiền' });

    if (currentPrice) crypto.currentPrice = Number(currentPrice);
    if (category) crypto.category = category;
    if (description !== undefined) crypto.description = description;

    await crypto.save();
    await logAction(req.user.email, 'UPDATE_TRADING_PAIR', crypto.symbol, `Cập nhật thông số cặp`);
    return res.status(200).json({ success: true, message: 'Cập nhật thành công', data: crypto });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const deleteTradingPair = async (req, res) => {
  try {
    const crypto = await Crypto.findByIdAndDelete(req.params.id);
    if (!crypto) return res.status(404).json({ success: false, message: 'Không tìm thấy cặp tiền' });

    await logAction(req.user.email, 'DELETE_TRADING_PAIR', crypto.symbol, `Hủy niêm yết (Delist) cặp tiền`);
    return res.status(200).json({ success: true, message: `Đã hủy niêm yết cặp ${crypto.symbol}/USDT` });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// -------------------------------------------------------------
// AD-ADM05 & AD-ADM10: REPORTS & FINANCIAL MANAGEMENT
// -------------------------------------------------------------
const getReportsAndFinance = async (req, res) => {
  try {
    const [usersCount, orders, payments, cryptos] = await Promise.all([
      User.countDocuments(),
      Order.find({ status: 'COMPLETED' }),
      PaymentTransaction.find({ status: 'SUCCESS' }),
      Crypto.find(),
    ]);

    const totalTradingVolume = orders.reduce((s, o) => s + (o.total || 0), 0);
    const tradingFeeRevenue = orders.reduce((s, o) => s + (o.fee || 0), 0);

    const totalDeposited = payments.filter((p) => p.type === 'DEPOSIT').reduce((s, p) => s + p.amount, 0);
    const totalWithdrawn = payments.filter((p) => p.type === 'WITHDRAW').reduce((s, p) => s + p.amount, 0);
    const paymentFeeRevenue = payments.reduce((s, p) => s + (p.fee || 0), 0);

    const totalPlatformRevenue = tradingFeeRevenue + paymentFeeRevenue;
    const estimatedServerCosts = 850; // Mock operating cost $850 USD
    const netProfit = totalPlatformRevenue - estimatedServerCosts;

    // Monthly Chart Breakdown Simulation
    const monthlyData = [
      { month: 'T1', volume: 120000, revenue: 1450, profit: 800 },
      { month: 'T2', volume: 185000, revenue: 2100, profit: 1300 },
      { month: 'T3', volume: 290000, revenue: 3400, profit: 2400 },
      { month: 'T4', volume: 450000, revenue: 5200, profit: 4100 },
      { month: 'T5', volume: 620000, revenue: 7800, profit: 6400 },
      { month: 'T6', volume: totalTradingVolume || 840000, revenue: totalPlatformRevenue || 10500, profit: netProfit || 8900 },
    ];

    return res.status(200).json({
      success: true,
      data: {
        usersCount,
        completedOrdersCount: orders.length,
        totalTradingVolume,
        tradingFeeRevenue,
        totalDeposited,
        totalWithdrawn,
        paymentFeeRevenue,
        totalPlatformRevenue,
        netProfit,
        monthlyData,
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// -------------------------------------------------------------
// AD-ADM06: NOTIFICATIONS MANAGEMENT
// -------------------------------------------------------------
const getNotifications = async (req, res) => {
  try {
    const notifications = await SystemNotification.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: notifications });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const createNotification = async (req, res) => {
  try {
    const { title, message, type, targetRole } = req.body;
    if (!title || !message) {
      return res.status(400).json({ success: false, message: 'Vui lòng nhập tiêu đề và nội dung thông báo' });
    }

    const notif = await SystemNotification.create({
      title: title.trim(),
      message: message.trim(),
      type: type || 'INFO',
      targetRole: targetRole || 'ALL',
      createdBy: req.user.fullname || 'Admin',
    });

    await logAction(req.user.email, 'BROADCAST_NOTIFICATION', notif.title, `Phát thông báo cho ${targetRole}`);
    return res.status(201).json({ success: true, message: 'Đã phát thông báo hệ thống thành công!', data: notif });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const deleteNotification = async (req, res) => {
  try {
    await SystemNotification.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: 'Đã xóa thông báo' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// -------------------------------------------------------------
// AD-ADM07: SUPPORT TICKETS MANAGEMENT
// -------------------------------------------------------------
const getAllSupportTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: tickets.length, data: tickets });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const updateTicketStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const ticket = await SupportTicket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ success: false, message: 'Không tìm thấy ticket' });

    ticket.status = status;
    await ticket.save();
    return res.status(200).json({ success: true, message: 'Cập nhật trạng thái ticket thành công', data: ticket });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const replyTicketAsAdmin = async (req, res) => {
  try {
    const { message } = req.body;
    const ticket = await SupportTicket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ success: false, message: 'Không tìm thấy ticket' });

    ticket.responses.push({
      sender: `Chuyên Viên Hỗ Trợ (${req.user.fullname})`,
      senderRole: 'Support',
      message: message.trim(),
      createdAt: new Date(),
    });
    ticket.status = 'RESOLVED';
    await ticket.save();

    await logAction(req.user.email, 'REPLY_TICKET', ticket.ticketCode, 'Phản hồi giải quyết hỗ trợ');
    return res.status(200).json({ success: true, message: 'Đã gửi phản hồi tới người dùng', data: ticket });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// -------------------------------------------------------------
// AD-ADM08 & AD-ADM11: SECURITY & SYSTEM CONFIG (FEES & MAINTENANCE)
// -------------------------------------------------------------
const getSystemConfig = async (req, res) => {
  try {
    let config = await SystemConfig.findOne();
    if (!config) {
      config = await SystemConfig.create({});
    }
    const auditLogs = await AuditLog.find().sort({ createdAt: -1 }).limit(30);
    return res.status(200).json({ success: true, data: { config, auditLogs } });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const updateSystemConfig = async (req, res) => {
  try {
    let config = await SystemConfig.findOne();
    if (!config) config = await SystemConfig.create({});

    const {
      spotMakerFee,
      spotTakerFee,
      swapFee,
      withdrawFeeUsdt,
      maintenanceMode,
      maintenanceMessage,
      allowRegistration,
      require2FAForWithdraw,
    } = req.body;

    if (spotMakerFee !== undefined) config.spotMakerFee = Number(spotMakerFee);
    if (spotTakerFee !== undefined) config.spotTakerFee = Number(spotTakerFee);
    if (swapFee !== undefined) config.swapFee = Number(swapFee);
    if (withdrawFeeUsdt !== undefined) config.withdrawFeeUsdt = Number(withdrawFeeUsdt);
    if (maintenanceMode !== undefined) config.maintenanceMode = maintenanceMode;
    if (maintenanceMessage) config.maintenanceMessage = maintenanceMessage;
    if (allowRegistration !== undefined) config.allowRegistration = allowRegistration;
    if (require2FAForWithdraw !== undefined) config.require2FAForWithdraw = require2FAForWithdraw;

    await config.save();
    await logAction(req.user.email, 'UPDATE_CONFIG', 'SYSTEM_SETTINGS', `Cập nhật cấu hình bảo mật / biểu phí`);
    return res.status(200).json({ success: true, message: 'Cập nhật cấu hình hệ thống thành công!', data: config });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// -------------------------------------------------------------
// AD-ADM09: API KEYS MANAGEMENT
// -------------------------------------------------------------
const getApiKeys = async (req, res) => {
  try {
    const keys = await ApiKey.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: keys });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const createApiKey = async (req, res) => {
  try {
    const { keyName, permissions } = req.body;
    if (!keyName) return res.status(400).json({ success: false, message: 'Vui lòng đặt tên cho API Key' });

    const randomHex = () => Math.random().toString(36).substring(2) + Date.now().toString(36);
    const publicKey = `cp_live_${randomHex()}`;
    const secretKey = `cp_sec_${randomHex()}_${randomHex()}`;

    const newKey = await ApiKey.create({
      keyName: keyName.trim(),
      publicKey,
      secretKey,
      permissions: permissions || ['READ', 'TRADE'],
    });

    await logAction(req.user.email, 'CREATE_API_KEY', newKey.publicKey, `Tạo API Key mới: ${keyName}`);
    return res.status(201).json({ success: true, message: 'Tạo API Key thành công!', data: newKey });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const revokeApiKey = async (req, res) => {
  try {
    const key = await ApiKey.findById(req.params.id);
    if (!key) return res.status(404).json({ success: false, message: 'Không tìm thấy API Key' });

    key.status = 'REVOKED';
    await key.save();
    await logAction(req.user.email, 'REVOKE_API_KEY', key.publicKey, 'Thu hồi khóa API');
    return res.status(200).json({ success: true, message: 'Đã thu hồi API Key thành công' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// -------------------------------------------------------------
// AD-ADM12: PROMOTIONS CRUD
// -------------------------------------------------------------
const createPromotionAdmin = async (req, res) => {
  try {
    const { title, description, code, category, discountPercent, rewardAmount, rewardSymbol, expiryDays } = req.body;
    if (!title || !code) {
      return res.status(400).json({ success: false, message: 'Tiêu đề và mã khuyến mãi là bắt buộc' });
    }

    const expiryDate = new Date(Date.now() + (Number(expiryDays) || 30) * 24 * 3600 * 1000);
    const promo = await Promotion.create({
      title: title.trim(),
      description: description || '',
      code: code.toUpperCase().trim(),
      category: category || 'FEE_DISCOUNT',
      discountPercent: Number(discountPercent) || 0,
      rewardAmount: Number(rewardAmount) || 0,
      rewardSymbol: rewardSymbol || 'USDT',
      expiryDate,
    });

    await logAction(req.user.email, 'CREATE_PROMOTION', promo.code, `Tạo ưu đãi mới ${promo.code}`);
    return res.status(201).json({ success: true, message: 'Tạo chương trình khuyến mãi thành công!', data: promo });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const deletePromotionAdmin = async (req, res) => {
  try {
    const promo = await Promotion.findByIdAndDelete(req.params.id);
    if (!promo) return res.status(404).json({ success: false, message: 'Không tìm thấy khuyến mãi' });

    await logAction(req.user.email, 'DELETE_PROMOTION', promo.code, 'Xóa ưu đãi');
    return res.status(200).json({ success: true, message: 'Đã xóa khuyến mãi thành công' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  // AD-ADM01
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  // AD-ADM02
  getTransactions,
  approvePayment,
  rejectPayment,
  // AD-ADM03
  getPlatformAssets,
  // AD-ADM04
  getTradingPairs,
  createTradingPair,
  updateTradingPair,
  deleteTradingPair,
  // AD-ADM05 & AD-ADM10
  getReportsAndFinance,
  // AD-ADM06
  getNotifications,
  createNotification,
  deleteNotification,
  // AD-ADM07
  getAllSupportTickets,
  updateTicketStatus,
  replyTicketAsAdmin,
  // AD-ADM08 & AD-ADM11
  getSystemConfig,
  updateSystemConfig,
  // AD-ADM09
  getApiKeys,
  createApiKey,
  revokeApiKey,
  // AD-ADM12
  createPromotionAdmin,
  deletePromotionAdmin,
};
