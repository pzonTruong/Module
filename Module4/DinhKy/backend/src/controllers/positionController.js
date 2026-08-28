const TeacherPosition = require('../models/TeacherPosition');

// GET /teacher-positions - Get all teacher positions
exports.getPositions = async (req, res) => {
  try {
    const positions = await TeacherPosition.find({ isDeleted: false }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: positions.length,
      data: positions,
    });
  } catch (error) {
    console.error('Error fetching positions:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi hệ thống khi lấy danh sách vị trí công tác',
      error: error.message,
    });
  }
};

// POST /teacher-positions - Create a new position
exports.createPosition = async (req, res) => {
  try {
    const { name, code, des, isActive = true } = req.body;

    if (!name || !code) {
      return res.status(400).json({
        success: false,
        message: 'Tên vị trí và Mã vị trí là bắt buộc',
      });
    }

    const existingCode = await TeacherPosition.findOne({
      code: code.trim().toUpperCase(),
      isDeleted: false,
    });

    if (existingCode) {
      return res.status(400).json({
        success: false,
        message: 'Mã vị trí đã tồn tại trong hệ thống',
      });
    }

    const newPosition = await TeacherPosition.create({
      name: name.trim(),
      code: code.trim().toUpperCase(),
      des: des ? des.trim() : '',
      isActive: isActive ?? true,
    });

    res.status(201).json({
      success: true,
      message: 'Tạo vị trí công tác thành công',
      data: newPosition,
    });
  } catch (error) {
    console.error('Error creating position:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi hệ thống khi tạo vị trí công tác',
      error: error.message,
    });
  }
};
