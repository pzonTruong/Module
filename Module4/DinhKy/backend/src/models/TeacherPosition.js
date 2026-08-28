const mongoose = require('mongoose');

const teacherPositionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Position name is required'],
      trim: true,
    },
    code: {
      type: String,
      required: [true, 'Position code is required'],
      unique: true,
      trim: true,
    },
    des: {
      type: String,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('TeacherPosition', teacherPositionSchema);
