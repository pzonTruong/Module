const mongoose = require('mongoose');

const widgetSchema = new mongoose.Schema({
  type: { type: String, enum: ['chart-line', 'chart-bar', 'chart-pie', 'chart-area', 'stat', 'table', 'map'], default: 'stat' },
  title: { type: String, required: true },
  config: { type: mongoose.Schema.Types.Mixed, default: {} },
  dataSource: { type: String, default: 'mock' },
  position: { x: Number, y: Number, w: Number, h: Number },
  dashboard: { type: mongoose.Schema.Types.ObjectId, ref: 'Dashboard' },
}, { timestamps: true });

module.exports = mongoose.model('Widget', widgetSchema);
