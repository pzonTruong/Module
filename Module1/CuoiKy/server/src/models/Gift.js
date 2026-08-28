const mongoose = require('mongoose');

const giftSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', default: null },
  imageUrl: { type: String, default: '' },
  quantity: { type: Number, default: 1 },
  remaining: { type: Number, default: 1 },
}, { timestamps: true });

module.exports = mongoose.model('Gift', giftSchema);
