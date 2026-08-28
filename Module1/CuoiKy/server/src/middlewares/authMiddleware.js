const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - verify JWT token
const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) {
        return res.status(401).json({ message: 'Người dùng không tồn tại' });
      }
      if (!req.user.isActive) {
        return res.status(403).json({ message: 'Tài khoản đã bị vô hiệu hóa' });
      }
      next();
    } catch (error) {
      return res.status(401).json({ message: 'Token không hợp lệ' });
    }
  }
  if (!token) {
    return res.status(401).json({ message: 'Chưa đăng nhập, không có token' });
  }
};

module.exports = { protect };
