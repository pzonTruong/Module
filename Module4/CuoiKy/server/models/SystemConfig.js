const mongoose = require('mongoose');

const systemConfigSchema = new mongoose.Schema(
  {
    spotMakerFee: {
      type: Number,
      default: 0.001, // 0.1%
    },
    spotTakerFee: {
      type: Number,
      default: 0.001, // 0.1%
    },
    swapFee: {
      type: Number,
      default: 0.0005, // 0.05%
    },
    withdrawFeeUsdt: {
      type: Number,
      default: 0.5,
    },
    maintenanceMode: {
      type: Boolean,
      default: false,
    },
    maintenanceMessage: {
      type: String,
      default: 'Hệ thống Crypto Planet đang bảo trì nâng cấp định kỳ.',
    },
    allowRegistration: {
      type: Boolean,
      default: true,
    },
    require2FAForWithdraw: {
      type: Boolean,
      default: true,
    },
    hotWalletReserveRatio: {
      type: Number,
      default: 85, // 85% reserve ratio
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SystemConfig', systemConfigSchema);
