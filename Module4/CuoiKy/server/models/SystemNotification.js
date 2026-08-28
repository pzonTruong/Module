const mongoose = require('mongoose');

const systemNotificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ['INFO', 'WARNING', 'MAINTENANCE', 'PROMOTION', 'SECURITY'],
      default: 'INFO',
    },
    targetRole: {
      type: String,
      enum: ['ALL', 'Trader', 'Viewer', 'Admin'],
      default: 'ALL',
    },
    isBroadcast: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: String,
      default: 'Admin Hệ Thống',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SystemNotification', systemNotificationSchema);
