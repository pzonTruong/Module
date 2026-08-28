const mongoose = require('mongoose');

const systemLogSchema = new mongoose.Schema({
  action: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  ip: { type: String, default: '' },
  level: { type: String, enum: ['info', 'warn', 'error', 'debug'], default: 'info' },
  category: { type: String, enum: ['auth', 'dashboard', 'admin', 'system', 'api'], default: 'system' },
  details: { type: mongoose.Schema.Types.Mixed, default: {} },
  userAgent: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('SystemLog', systemLogSchema);
