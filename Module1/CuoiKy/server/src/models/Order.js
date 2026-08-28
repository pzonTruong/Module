const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  originalPrice: { type: Number, required: true },
  discountCode: { type: String, default: '' },
  finalPrice: { type: Number, required: true },
  paymentMethod: { type: String, default: 'mock' },
  paymentStatus: { type: String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
