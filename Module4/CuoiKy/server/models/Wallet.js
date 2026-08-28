const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    usdtBalance: {
      type: Number,
      default: 50000, // Initial demo balance $50,000 USDT for trading
    },
    assets: [
      {
        symbol: {
          type: String,
          required: true,
          uppercase: true,
        },
        name: {
          type: String,
          required: true,
        },
        amount: {
          type: Number,
          default: 0,
        },
        averageBuyPrice: {
          type: Number,
          default: 0,
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Wallet', walletSchema);
