const PriceAlert = require('../models/PriceAlert');
const Crypto = require('../models/Crypto');

// @desc    Get all alerts for logged in user
// @route   GET /api/alerts
// @access  Private (Viewer, Trader, Admin)
const getAlerts = async (req, res) => {
  try {
    const alerts = await PriceAlert.find({ user: req.user.id }).sort({ createdAt: -1 });

    // Fetch current prices to display live comparisons
    const cryptos = await Crypto.find();
    const cryptoMap = {};
    cryptos.forEach((c) => {
      cryptoMap[c.symbol] = c.currentPrice;
    });

    const enrichedAlerts = alerts.map((alert) => {
      const currentPrice = cryptoMap[alert.cryptoSymbol] || 0;
      const isTargetMet =
        alert.condition === 'ABOVE'
          ? currentPrice >= alert.targetPrice
          : currentPrice <= alert.targetPrice;

      return {
        ...alert.toObject(),
        currentPrice,
        isTargetMet,
      };
    });

    return res.status(200).json({
      success: true,
      count: enrichedAlerts.length,
      data: enrichedAlerts,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi tải danh sách cảnh báo: ' + error.message,
    });
  }
};

// @desc    Create new price alert
// @route   POST /api/alerts
// @access  Private
const createAlert = async (req, res) => {
  try {
    const { cryptoSymbol, targetPrice, condition, note } = req.body;

    if (!cryptoSymbol || !targetPrice) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng chọn loại coin và nhập mức giá mục tiêu',
      });
    }

    const symbolUpper = cryptoSymbol.toUpperCase().trim();
    const crypto = await Crypto.findOne({ symbol: symbolUpper });

    const cryptoName = crypto ? crypto.name : symbolUpper;

    const alert = await PriceAlert.create({
      user: req.user.id,
      cryptoSymbol: symbolUpper,
      cryptoName,
      targetPrice: Number(targetPrice),
      condition: condition || 'ABOVE',
      note: note || '',
      status: 'ACTIVE',
    });

    return res.status(201).json({
      success: true,
      message: `Đã thiết lập cảnh báo cho ${symbolUpper} tại mức giá $${Number(targetPrice).toLocaleString()}`,
      data: alert,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi tạo cảnh báo giá: ' + error.message,
    });
  }
};

// @desc    Update an existing price alert
// @route   PUT /api/alerts/:id
// @access  Private
const updateAlert = async (req, res) => {
  try {
    const { targetPrice, condition, note, status } = req.body;
    let alert = await PriceAlert.findOne({ _id: req.params.id, user: req.user.id });

    if (!alert) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy cảnh báo giá hoặc bạn không có quyền sửa',
      });
    }

    if (targetPrice !== undefined) alert.targetPrice = Number(targetPrice);
    if (condition) alert.condition = condition;
    if (note !== undefined) alert.note = note;
    if (status) alert.status = status;

    await alert.save();

    return res.status(200).json({
      success: true,
      message: 'Cập nhật cảnh báo thành công',
      data: alert,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi cập nhật cảnh báo: ' + error.message,
    });
  }
};

// @desc    Toggle alert status (ACTIVE <-> DISABLED)
// @route   PATCH /api/alerts/:id/toggle
// @access  Private
const toggleAlert = async (req, res) => {
  try {
    const alert = await PriceAlert.findOne({ _id: req.params.id, user: req.user.id });

    if (!alert) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy cảnh báo giá',
      });
    }

    alert.status = alert.status === 'ACTIVE' ? 'DISABLED' : 'ACTIVE';
    await alert.save();

    return res.status(200).json({
      success: true,
      message: `Đã ${alert.status === 'ACTIVE' ? 'kích hoạt' : 'tạm dừng'} cảnh báo`,
      data: alert,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi chuyển đổi trạng thái: ' + error.message,
    });
  }
};

// @desc    Delete a price alert
// @route   DELETE /api/alerts/:id
// @access  Private
const deleteAlert = async (req, res) => {
  try {
    const alert = await PriceAlert.findOneAndDelete({ _id: req.params.id, user: req.user.id });

    if (!alert) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy cảnh báo giá để xóa',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Đã xóa cảnh báo giá thành công',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi khi xóa cảnh báo: ' + error.message,
    });
  }
};

module.exports = {
  getAlerts,
  createAlert,
  updateAlert,
  toggleAlert,
  deleteAlert,
};
