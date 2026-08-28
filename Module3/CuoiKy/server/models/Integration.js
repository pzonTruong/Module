const mongoose = require('mongoose');

const integrationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['database', 'api', 'file', 'cloud', 'third-party'], default: 'api' },
  provider: { type: String, default: '' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  config: { type: mongoose.Schema.Types.Mixed, default: {} },
  status: { type: String, enum: ['connected', 'disconnected', 'error'], default: 'disconnected' },
  lastSync: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Integration', integrationSchema);
