const User = require('../models/User');
const Course = require('../models/Course');
const ProviderRequest = require('../models/ProviderRequest');
const Order = require('../models/Order');
const Notification = require('../models/Notification');
const Review = require('../models/Review');
const Lesson = require('../models/Lesson');

// ===== NCC Management =====
const getProviders = async (req, res, next) => {
  try {
    const providers = await User.find({ role: 'provider' }).select('-password').sort({ createdAt: -1 });
    res.json(providers);
  } catch (error) { next(error); }
};

const getPendingProviders = async (req, res, next) => {
  try {
    const requests = await ProviderRequest.find({ status: 'pending' }).populate('user', 'name email phone').sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) { next(error); }
};

const approveProvider = async (req, res, next) => {
  try {
    const request = await ProviderRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Không tìm thấy yêu cầu' });
    request.status = 'approved';
    request.reviewedBy = req.user._id;
    request.reviewNote = req.body.note || '';
    await request.save();
    await User.findByIdAndUpdate(request.user, { role: 'provider' });
    // Notify user
    await Notification.create({
      recipient: request.user,
      title: 'Đăng ký NCC thành công',
      message: 'Yêu cầu đăng ký nhà cung cấp khoá học đã được phê duyệt. Bạn có thể bắt đầu tạo khoá học!',
      type: 'system',
    });
    res.json({ message: 'Đã phê duyệt NCC' });
  } catch (error) { next(error); }
};

const rejectProvider = async (req, res, next) => {
  try {
    const request = await ProviderRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Không tìm thấy yêu cầu' });
    request.status = 'rejected';
    request.reviewedBy = req.user._id;
    request.reviewNote = req.body.note || '';
    await request.save();
    await Notification.create({
      recipient: request.user,
      title: 'Đăng ký NCC bị từ chối',
      message: `Yêu cầu đăng ký NCC đã bị từ chối. Lý do: ${req.body.note || 'Không rõ'}`,
      type: 'system',
    });
    res.json({ message: 'Đã từ chối NCC' });
  } catch (error) { next(error); }
};

const disableProvider = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Không tìm thấy NCC' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ message: user.isActive ? 'Đã kích hoạt NCC' : 'Đã vô hiệu hóa NCC' });
  } catch (error) { next(error); }
};

const getProviderReviews = async (req, res, next) => {
  try {
    const courses = await Course.find({ provider: req.params.id });
    const courseIds = courses.map(c => c._id);
    const reviews = await Review.find({ course: { $in: courseIds } })
      .populate('user', 'name avatar')
      .populate('course', 'title')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) { next(error); }
};

// ===== Course Management =====
const getAdminCourses = async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};
    const courses = await Course.find(query).populate('provider', 'name email').sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) { next(error); }
};

const getPendingCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ status: 'pending' }).populate('provider', 'name email').sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) { next(error); }
};

const approveCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Không tìm thấy khoá học' });
    course.status = 'approved';
    await course.save();
    await Notification.create({
      recipient: course.provider,
      title: 'Khoá học đã được duyệt',
      message: `Khoá học "${course.title}" đã được phê duyệt và hiển thị trên hệ thống.`,
      type: 'course',
    });
    res.json({ message: 'Đã phê duyệt khoá học' });
  } catch (error) { next(error); }
};

const rejectCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Không tìm thấy khoá học' });
    course.status = 'rejected';
    await course.save();
    await Notification.create({
      recipient: course.provider,
      title: 'Khoá học bị từ chối',
      message: `Khoá học "${course.title}" đã bị từ chối. Lý do: ${req.body.note || 'Không rõ'}`,
      type: 'course',
    });
    res.json({ message: 'Đã từ chối khoá học' });
  } catch (error) { next(error); }
};

const disableCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Không tìm thấy khoá học' });
    course.status = course.status === 'disabled' ? 'approved' : 'disabled';
    await course.save();
    res.json({ message: course.status === 'disabled' ? 'Đã vô hiệu hóa khoá học' : 'Đã kích hoạt khoá học' });
  } catch (error) { next(error); }
};

const getCourseContent = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id).populate('provider', 'name');
    if (!course) return res.status(404).json({ message: 'Không tìm thấy khoá học' });
    const lessons = await Lesson.find({ course: course._id }).sort({ order: 1 });
    res.json({ course, lessons });
  } catch (error) { next(error); }
};

// ===== Customer Management =====
const getCustomers = async (req, res, next) => {
  try {
    const customers = await User.find({ role: 'customer' }).select('-password').sort({ createdAt: -1 });
    res.json(customers);
  } catch (error) { next(error); }
};

const disableCustomer = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Không tìm thấy khách hàng' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ message: user.isActive ? 'Đã kích hoạt tài khoản' : 'Đã vô hiệu hóa tài khoản' });
  } catch (error) { next(error); }
};

// ===== Payment Management =====
const getPayments = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('course', 'title')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) { next(error); }
};

// ===== Notification Management =====
const sendNotification = async (req, res, next) => {
  try {
    const { recipients, title, message, type } = req.body;
    let userIds = [];
    if (recipients === 'all') {
      const users = await User.find({ isActive: true }).select('_id');
      userIds = users.map(u => u._id);
    } else if (recipients === 'customers') {
      const users = await User.find({ role: 'customer', isActive: true }).select('_id');
      userIds = users.map(u => u._id);
    } else if (recipients === 'providers') {
      const users = await User.find({ role: 'provider', isActive: true }).select('_id');
      userIds = users.map(u => u._id);
    } else if (Array.isArray(recipients)) {
      userIds = recipients;
    }
    const notifications = userIds.map(id => ({
      recipient: id,
      title,
      message,
      type: type || 'system',
    }));
    await Notification.insertMany(notifications);
    res.json({ message: `Đã gửi thông báo cho ${userIds.length} người dùng` });
  } catch (error) { next(error); }
};

// ===== Access Management =====
const getAccessRoles = async (req, res, next) => {
  try {
    const users = await User.find().select('name email role isActive').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) { next(error); }
};

const updateAccessRole = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: 'Không tìm thấy người dùng' });
    if (req.body.role) user.role = req.body.role;
    if (req.body.isActive !== undefined) user.isActive = req.body.isActive;
    await user.save();
    res.json({ message: 'Đã cập nhật quyền truy cập' });
  } catch (error) { next(error); }
};

module.exports = {
  getProviders, getPendingProviders, approveProvider, rejectProvider, disableProvider, getProviderReviews,
  getAdminCourses, getPendingCourses, approveCourse, rejectCourse, disableCourse, getCourseContent,
  getCustomers, disableCustomer,
  getPayments,
  sendNotification,
  getAccessRoles, updateAccessRole,
};
