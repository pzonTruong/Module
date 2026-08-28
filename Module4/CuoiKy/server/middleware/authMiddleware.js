const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verify JWT token
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'crypto_planet_super_secret_jwt_key_2026_module4');
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) {
        return res.status(401).json({ success: false, message: 'Người dùng không tồn tại hoặc đã bị khóa' });
      }
      return next();
    } catch (error) {
      console.error('Token verify error:', error.message);
      return res.status(401).json({ success: false, message: 'Phiên đăng nhập hết hạn hoặc không hợp lệ' });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Không có token xác thực, vui lòng đăng nhập' });
  }
};

// Check specific roles
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Tài khoản với quyền '${req.user?.role}' không có quyền thực hiện thao tác này`,
      });
    }
    next();
  };
};

module.exports = { protect, authorize };
