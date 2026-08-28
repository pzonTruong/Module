const mongoose = require('mongoose');

const degreeSchema = new mongoose.Schema(
  {
    type: { type: String, default: '' },
    school: { type: String, default: '' },
    major: { type: String, default: '' },
    year: { type: Number, default: null },
    isGraduated: { type: Boolean, default: true },
  },
  { _id: false }
);

const teacherSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      length: 10,
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    endDate: {
      type: Date,
      default: null,
    },
    teacherPositions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TeacherPosition',
      },
    ],
    degrees: [degreeSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Teacher', teacherSchema);
