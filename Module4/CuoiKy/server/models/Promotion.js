const mongoose = require('mongoose');

const promotionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
    },
    category: {
      type: String,
      enum: ['FEE_DISCOUNT', 'DEPOSIT_BONUS', 'AIRDROP', 'LUCKY_SPIN', 'TRADING_REWARD'],
      default: 'FEE_DISCOUNT',
    },
    discountPercent: {
      type: Number,
      default: 0,
    },
    rewardAmount: {
      type: Number,
      default: 0,
    },
    rewardSymbol: {
      type: String,
      default: 'USDT',
    },
    expiryDate: {
      type: Date,
      required: true,
    },
    claimedUsers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Promotion', promotionSchema);
