const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  videoUrl: { type: String, default: '' },
  documents: [{ name: String, url: String }],
  order: { type: Number, default: 0 },
  duration: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Lesson', lessonSchema);
