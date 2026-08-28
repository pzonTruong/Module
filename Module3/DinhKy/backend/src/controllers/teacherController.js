const Teacher = require('../models/Teacher');
const User = require('../models/User');
const TeacherPosition = require('../models/TeacherPosition');

// Helper to generate unique 10-digit random code
const generateUniqueTeacherCode = async () => {
  let isUnique = false;
  let code = '';
  while (!isUnique) {
    // Generate 10-digit random number
    code = Math.floor(1000000000 + Math.random() * 9000000000).toString();
    const existing = await Teacher.findOne({ code });
    if (!existing) {
      isUnique = true;
    }
  }
  return code;
};

// 1.1 & 1.2: GET /teachers (with pagination)
exports.getTeachers = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const total = await Teacher.countDocuments({ isDeleted: false });

    const teachers = await Teacher.find({ isDeleted: false })
      .populate('userId', 'name email phoneNumber address identity dob role')
      .populate('teacherPositions', 'name code des isActive')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(total / limit) || 1;

    return res.status(200).json({
      success: true,
      data: teachers,
      pagination: {
        total,
        page,
        limit,
        totalPages
      }
    });
  } catch (error) {
    console.error('Error fetching teachers:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi server khi lấy danh sách giáo viên',
      error: error.message
    });
  }
};

// 1.3: POST /teachers
exports.createTeacher = async (req, res) => {
  try {
    const {
      name,
      email,
      phoneNumber,
      address,
      identity,
      dob,
      isActive = true,
      startDate,
      endDate,
      teacherPositions = [],
      degrees = []
    } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Tên và email là bắt buộc'
      });
    }

    // Check unique email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email đã tồn tại trên hệ thống'
      });
    }

    // Generate unique 10-digit code
    const code = await generateUniqueTeacherCode();

    // Create User record
    const newUser = await User.create({
      name,
      email,
      phoneNumber,
      address,
      identity,
      dob,
      role: 'TEACHER'
    });

    // Create Teacher record
    const newTeacher = await Teacher.create({
      userId: newUser._id,
      code,
      isActive,
      startDate,
      endDate,
      teacherPositions,
      degrees
    });

    const populatedTeacher = await Teacher.findById(newTeacher._id)
      .populate('userId', 'name email phoneNumber address identity dob role')
      .populate('teacherPositions', 'name code des isActive');

    return res.status(201).json({
      success: true,
      message: 'Tạo giáo viên thành công',
      data: populatedTeacher
    });
  } catch (error) {
    console.error('Error creating teacher:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi server khi tạo giáo viên',
      error: error.message
    });
  }
};
