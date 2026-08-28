const mongoose = require('mongoose');

const responseSchema = new mongoose.Schema({
  sender: {
    type: String,
    required: true,
  },
  senderRole: {
    type: String,
    enum: ['Viewer', 'Trader', 'Admin', 'Support'],
    default: 'Viewer',
  },
  message: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const supportTicketSchema = new mongoose.Schema(
  {
    ticketCode: {
      type: String,
      unique: true,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    userName: {
      type: String,
      required: true,
    },
    userEmail: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: [true, 'Tiêu đề là bắt buộc'],
      trim: true,
    },
    category: {
      type: String,
      enum: ['TECHNICAL', 'ACCOUNT', 'DATA_ANALYSIS', 'PRICE_ALERT', 'GENERAL'],
      default: 'GENERAL',
    },
    priority: {
      type: String,
      enum: ['LOW', 'MEDIUM', 'HIGH', 'URGENT'],
      default: 'MEDIUM',
    },
    description: {
      type: String,
      required: [true, 'Nội dung yêu cầu là bắt buộc'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['PENDING', 'PROCESSING', 'RESOLVED', 'CLOSED'],
      default: 'PENDING',
    },
    responses: [responseSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('SupportTicket', supportTicketSchema);
