const mongoose = require('mongoose');

const paymentTransactionSchema = new mongoose.Schema(
  {
    txCode: {
      type: String,
      required: true,
      unique: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['DEPOSIT', 'WITHDRAW'],
      required: true,
    },
    method: {
      type: String,
      enum: ['BANK_TRANSFER', 'VISA_MASTERCARD', 'CRYPTO_TRANSFER', 'E_WALLET'],
      default: 'BANK_TRANSFER',
    },
    amount: {
      type: Number,
      required: true,
    },
    fee: {
      type: Number,
      default: 0,
    },
    netAmount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'USDT',
    },
    bankName: {
      type: String,
      default: '',
    },
    accountNumber: {
      type: String,
      default: '',
    },
    accountHolder: {
      type: String,
      default: '',
    },
    cryptoAddress: {
      type: String,
      default: '',
    },
    network: {
      type: String,
      default: 'TRC20',
    },
    status: {
      type: String,
      enum: ['SUCCESS', 'PROCESSING', 'FAILED'],
      default: 'SUCCESS',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PaymentTransaction', paymentTransactionSchema);
