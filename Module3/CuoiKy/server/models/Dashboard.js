const mongoose = require('mongoose');

const dashboardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  widgets: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Widget' }],
  isPublic: { type: Boolean, default: false },
  sharedWith: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  tags: [String],
  thumbnail: { type: String, default: '' },
  status: { type: String, enum: ['active', 'archived'], default: 'active' },
  views: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Dashboard', dashboardSchema);
