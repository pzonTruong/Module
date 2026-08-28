const mongoose = require('mongoose');

const apiKeySchema = new mongoose.Schema(
  {
    keyName: {
      type: String,
      required: true,
      trim: true,
    },
    publicKey: {
      type: String,
      required: true,
      unique: true,
    },
    secretKey: {
      type: String,
      required: true,
    },
    permissions: {
      type: [String],
      enum: ['READ', 'TRADE', 'WITHDRAW'],
      default: ['READ', 'TRADE'],
    },
    ipWhitelist: {
      type: [String],
      default: [],
    },
    rateLimitPerMin: {
      type: Number,
      default: 1200,
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'REVOKED', 'SUSPENDED'],
      default: 'ACTIVE',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ApiKey', apiKeySchema);
