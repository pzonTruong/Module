const TeacherPosition = require('../models/TeacherPosition');

// 1.4: GET /teacher-positions
exports.getTeacherPositions = async (req, res) => {
  try {
    const positions = await TeacherPosition.find({ isDeleted: false }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: positions
    });
  } catch (error) {
    console.error('Error fetching teacher positions:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi server khi lấy danh sách vị trí công tác',
      error: error.message
    });
  }
};

// 1.5: POST /teacher-positions
exports.createTeacherPosition = async (req, res) => {
  try {
    const { name, code, des, isActive = true } = req.body;

    if (!name || !code) {
      return res.status(400).json({
        success: false,
        message: 'Tên vị trí và Mã vị trí là bắt buộc'
      });
    }

    // Check unique code
    const existing = await TeacherPosition.findOne({ code });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'Mã vị trí công tác đã tồn tại'
      });
    }

    const newPosition = await TeacherPosition.create({
      name,
      code,
      des,
      isActive
    });

    return res.status(201).json({
      success: true,
      message: 'Tạo vị trí công tác thành công',
      data: newPosition
    });
  } catch (error) {
    console.error('Error creating teacher position:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi server khi tạo vị trí công tác',
      error: error.message
    });
  }
};
