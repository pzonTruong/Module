const User = require('../models/User');
const Teacher = require('../models/Teacher');
const TeacherPosition = require('../models/TeacherPosition');

// Generate 10 random digit code for teacher
const generateUniqueCode = async () => {
  let code = '';
  let isUnique = false;
  while (!isUnique) {
    code = Math.floor(1000000000 + Math.random() * 9000000000).toString();
    const existing = await Teacher.findOne({ code });
    if (!existing) {
      isUnique = true;
    }
  }
  return code;
};

// GET /teachers - Get teachers with pagination & population
exports.getTeachers = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const total = await Teacher.countDocuments({ isDeleted: false });

    const teachers = await Teacher.find({ isDeleted: false })
      .populate({
        path: 'userId',
        select: 'name email phoneNumber address identity dob role isDeleted',
      })
      .populate({
        path: 'teacherPositions',
        select: 'name code des isActive',
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
      data: teachers,
    });
  } catch (error) {
    console.error('Error fetching teachers:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi hệ thống khi lấy danh sách giáo viên',
      error: error.message,
    });
  }
};

// POST /teachers - Create a new teacher
exports.createTeacher = async (req, res) => {
  try {
    const {
      name,
      email,
      phoneNumber,
      address,
      identity,
      dob,
      startDate,
      endDate,
      teacherPositions,
      degrees,
      isActive = true,
    } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Tên và Email là các trường bắt buộc',
      });
    }

    // Check if user email already exists
    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email đã tồn tại trong hệ thống',
      });
    }

    // Generate unique 10-digit code
    const code = await generateUniqueCode();

    // Create User record
    const newUser = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phoneNumber: phoneNumber || '',
      address: address || '',
      identity: identity || '',
      dob: dob ? new Date(dob) : null,
      role: 'TEACHER',
    });

    // Create Teacher record
    const newTeacher = await Teacher.create({
      userId: newUser._id,
      code,
      isActive: isActive ?? true,
      startDate: startDate ? new Date(startDate) : new Date(),
      endDate: endDate ? new Date(endDate) : null,
      teacherPositions: Array.isArray(teacherPositions) ? teacherPositions : [],
      degrees: Array.isArray(degrees) ? degrees : [],
    });

    // Populate response data
    const populatedTeacher = await Teacher.findById(newTeacher._id)
      .populate('userId', 'name email phoneNumber address identity dob role')
      .populate('teacherPositions', 'name code des isActive');

    res.status(201).json({
      success: true,
      message: 'Tạo mới giáo viên thành công',
      data: populatedTeacher,
    });
  } catch (error) {
    console.error('Error creating teacher:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi hệ thống khi tạo mới giáo viên',
      error: error.message,
    });
  }
};
