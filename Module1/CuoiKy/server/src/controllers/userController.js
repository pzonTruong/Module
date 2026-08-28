const User = require('../models/User');
const ProviderRequest = require('../models/ProviderRequest');

// @desc    Get user profile
// @route   GET /api/users/profile
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const { name, phone, address, avatar } = req.body;
    if (name) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (address !== undefined) user.address = address;
    if (avatar !== undefined) user.avatar = avatar;
    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      address: updatedUser.address,
      avatar: updatedUser.avatar,
      role: updatedUser.role,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Change password
// @route   PUT /api/users/change-password
const changePassword = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const { currentPassword, newPassword } = req.body;
    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({ message: 'Mật khẩu hiện tại không đúng' });
    }
    user.password = newPassword;
    await user.save();
    res.json({ message: 'Đổi mật khẩu thành công' });
  } catch (error) {
    next(error);
  }
};

// @desc    Request account deletion
// @route   POST /api/users/request-deletion
const requestDeletion = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    user.deletionRequested = true;
    user.deletionReason = req.body.reason || '';
    await user.save();
    res.json({ message: 'Yêu cầu xóa tài khoản đã được gửi' });
  } catch (error) {
    next(error);
  }
};

// @desc    Register as course provider
// @route   POST /api/users/register-provider
const registerProvider = async (req, res, next) => {
  try {
    const existingRequest = await ProviderRequest.findOne({ user: req.user._id, status: 'pending' });
    if (existingRequest) {
      return res.status(400).json({ message: 'Bạn đã có yêu cầu đăng ký NCC đang chờ duyệt' });
    }
    if (req.user.role === 'provider') {
      return res.status(400).json({ message: 'Bạn đã là nhà cung cấp khoá học' });
    }
    const { companyName, contactInfo, description } = req.body;
    const request = await ProviderRequest.create({
      user: req.user._id,
      companyName,
      contactInfo,
      description,
    });
    res.status(201).json({ message: 'Yêu cầu đăng ký NCC đã được gửi', request });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, updateProfile, changePassword, requestDeletion, registerProvider };
