const mongoose = require('mongoose');

const cryptoSchema = new mongoose.Schema(
  {
    symbol: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    icon: {
      type: String,
      default: '',
    },
    currentPrice: {
      type: Number,
      required: true,
    },
    change24h: {
      type: Number,
      default: 0,
    },
    high24h: {
      type: Number,
      default: 0,
    },
    low24h: {
      type: Number,
      default: 0,
    },
    volume24h: {
      type: Number,
      default: 0,
    },
    marketCap: {
      type: Number,
      default: 0,
    },
    circulatingSupply: {
      type: String,
      default: '',
    },
    rank: {
      type: Number,
      default: 1,
    },
    category: {
      type: String,
      enum: ['Layer 1', 'DeFi', 'AI & Big Data', 'Meme', 'NFT & Gaming', 'Infrastructure'],
      default: 'Layer 1',
    },
    description: {
      type: String,
      default: '',
    },
    sparkline: {
      type: [Number],
      default: [],
    },
    orderBook: {
      bids: [
        {
          price: Number,
          amount: Number,
          total: Number,
        },
      ],
      asks: [
        {
          price: Number,
          amount: Number,
          total: Number,
        },
      ],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Crypto', cryptoSchema);
