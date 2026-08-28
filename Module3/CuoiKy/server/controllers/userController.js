const User = require('../models/User');
const SystemLog = require('../models/SystemLog');

// @GET /api/users/profile
const getProfile = async (req, res) => {
  res.json(req.user);
};

// @PUT /api/users/profile
const updateProfile = async (req, res) => {
  try {
    const { name, phone, department, avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, department, avatar },
      { new: true, runValidators: true }
    ).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @PUT /api/users/change-password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);
    if (!(await user.matchPassword(currentPassword))) {
      return res.status(400).json({ message: 'Current password incorrect' });
    }
    user.password = newPassword;
    await user.save();
    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/users/notifications
const getMyNotifications = async (req, res) => {
  const Notification = require('../models/Notification');
  try {
    const notifs = await Notification.find({
      $or: [{ recipients: req.user._id }, { isGlobal: true }]
    }).sort('-createdAt').limit(20);
    res.json(notifs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProfile, updateProfile, changePassword, getMyNotifications };
