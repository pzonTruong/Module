const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ['manual', 'auto'], default: 'manual' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  dashboard: { type: mongoose.Schema.Types.ObjectId, ref: 'Dashboard' },
  schedule: { type: String, default: '' }, // cron expression for auto reports
  format: { type: String, enum: ['pdf', 'csv', 'excel', 'json'], default: 'pdf' },
  status: { type: String, enum: ['pending', 'generated', 'failed'], default: 'pending' },
  data: { type: mongoose.Schema.Types.Mixed, default: {} },
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
