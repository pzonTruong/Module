const Order = require('../models/Order');
const Course = require('../models/Course');

// @desc    Provider revenue report
const getProviderRevenue = async (req, res, next) => {
  try {
    const courses = await Course.find({ provider: req.user._id });
    const courseIds = courses.map(c => c._id);
    const orders = await Order.find({ course: { $in: courseIds }, paymentStatus: 'completed' });

    const totalRevenue = orders.reduce((sum, o) => sum + o.finalPrice, 0);
    const totalOrders = orders.length;

    // Revenue by course
    const revenueByCourse = courses.map(course => {
      const courseOrders = orders.filter(o => o.course.toString() === course._id.toString());
      return {
        courseId: course._id,
        courseTitle: course.title,
        revenue: courseOrders.reduce((sum, o) => sum + o.finalPrice, 0),
        orders: courseOrders.length,
        students: course.totalStudents,
      };
    });

    // Revenue by month (last 6 months)
    const monthlyRevenue = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
      const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0);
      const monthOrders = orders.filter(o => {
        const d = new Date(o.createdAt);
        return d >= startOfMonth && d <= endOfMonth;
      });
      monthlyRevenue.push({
        month: `${date.getMonth() + 1}/${date.getFullYear()}`,
        revenue: monthOrders.reduce((sum, o) => sum + o.finalPrice, 0),
        orders: monthOrders.length,
      });
    }

    res.json({ totalRevenue, totalOrders, revenueByCourse, monthlyRevenue });
  } catch (error) {
    next(error);
  }
};

// @desc    Provider revenue detail for a course
const getProviderRevenueDetail = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) return res.status(404).json({ message: 'Không tìm thấy khoá học' });
    if (course.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Không có quyền' });
    }
    const orders = await Order.find({ course: course._id, paymentStatus: 'completed' })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    const totalRevenue = orders.reduce((sum, o) => sum + o.finalPrice, 0);
    res.json({ course: { _id: course._id, title: course.title }, orders, totalRevenue });
  } catch (error) {
    next(error);
  }
};

// @desc    Admin overview report
const getAdminOverview = async (req, res, next) => {
  try {
    const User = require('../models/User');
    const Enrollment = require('../models/Enrollment');

    const totalUsers = await User.countDocuments({ role: 'customer' });
    const totalProviders = await User.countDocuments({ role: 'provider' });
    const totalCourses = await Course.countDocuments({ status: 'approved' });
    const totalEnrollments = await Enrollment.countDocuments();
    const totalOrders = await Order.countDocuments({ paymentStatus: 'completed' });
    const orders = await Order.find({ paymentStatus: 'completed' });
    const totalRevenue = orders.reduce((sum, o) => sum + o.finalPrice, 0);

    // Monthly stats (last 6 months)
    const monthlyStats = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
      const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0);
      const monthOrders = orders.filter(o => {
        const d = new Date(o.createdAt);
        return d >= startOfMonth && d <= endOfMonth;
      });
      const monthEnrollments = await Enrollment.countDocuments({
        enrolledAt: { $gte: startOfMonth, $lte: endOfMonth },
      });
      monthlyStats.push({
        month: `${date.getMonth() + 1}/${date.getFullYear()}`,
        revenue: monthOrders.reduce((sum, o) => sum + o.finalPrice, 0),
        enrollments: monthEnrollments,
        orders: monthOrders.length,
      });
    }

    // Top courses
    const topCourses = await Course.find({ status: 'approved' })
      .sort({ totalStudents: -1 })
      .limit(5)
      .populate('provider', 'name');

    res.json({
      totalUsers, totalProviders, totalCourses, totalEnrollments, totalOrders, totalRevenue,
      monthlyStats, topCourses,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Admin financial report
const getAdminFinancial = async (req, res, next) => {
  try {
    const orders = await Order.find({ paymentStatus: 'completed' })
      .populate('user', 'name email')
      .populate('course', 'title')
      .sort({ createdAt: -1 });
    const totalRevenue = orders.reduce((sum, o) => sum + o.finalPrice, 0);
    res.json({ orders, totalRevenue });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProviderRevenue, getProviderRevenueDetail, getAdminOverview, getAdminFinancial };
