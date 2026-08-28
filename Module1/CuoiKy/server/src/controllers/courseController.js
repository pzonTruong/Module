const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Order = require('../models/Order');
const Discount = require('../models/Discount');

// @desc    Get all courses (public, with search/filter/pagination)
// @route   GET /api/courses
const getCourses = async (req, res, next) => {
  try {
    const { search, category, minPrice, maxPrice, sort, page = 1, limit = 12 } = req.query;
    const query = { status: 'approved' };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    if (category) query.category = category;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };
    if (sort === 'rating') sortOption = { averageRating: -1 };
    if (sort === 'popular') sortOption = { totalStudents: -1 };

    const total = await Course.countDocuments(query);
    const courses = await Course.find(query)
      .populate('provider', 'name avatar')
      .sort(sortOption)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    res.json({
      courses,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single course
// @route   GET /api/courses/:id
const getCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id).populate('provider', 'name avatar email');
    if (!course) {
      return res.status(404).json({ message: 'Không tìm thấy khoá học' });
    }
    res.json(course);
  } catch (error) {
    next(error);
  }
};

// @desc    Create course (provider)
// @route   POST /api/courses
const createCourse = async (req, res, next) => {
  try {
    const { title, description, objectives, thumbnail, price, category } = req.body;
    const course = await Course.create({
      title,
      description,
      objectives: objectives || [],
      thumbnail,
      price: price || 0,
      category: category || 'Chung',
      provider: req.user._id,
      status: 'pending',
    });
    res.status(201).json(course);
  } catch (error) {
    next(error);
  }
};

// @desc    Update course (provider)
// @route   PUT /api/courses/:id
const updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Không tìm thấy khoá học' });
    }
    if (course.provider.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Không có quyền chỉnh sửa khoá học này' });
    }
    const { title, description, objectives, thumbnail, price, category } = req.body;
    if (title) course.title = title;
    if (description !== undefined) course.description = description;
    if (objectives) course.objectives = objectives;
    if (thumbnail !== undefined) course.thumbnail = thumbnail;
    if (price !== undefined) course.price = price;
    if (category) course.category = category;

    const updatedCourse = await course.save();
    res.json(updatedCourse);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete course (provider)
// @route   DELETE /api/courses/:id
const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Không tìm thấy khoá học' });
    }
    if (course.provider.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Không có quyền xóa khoá học này' });
    }
    await course.deleteOne();
    res.json({ message: 'Đã xóa khoá học' });
  } catch (error) {
    next(error);
  }
};

// @desc    Enroll in course
// @route   POST /api/courses/:id/enroll
const enrollCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Không tìm thấy khoá học' });
    }
    if (course.status !== 'approved') {
      return res.status(400).json({ message: 'Khoá học chưa được phê duyệt' });
    }

    const existingEnrollment = await Enrollment.findOne({ user: req.user._id, course: course._id });
    if (existingEnrollment) {
      return res.status(400).json({ message: 'Bạn đã đăng ký khoá học này rồi' });
    }

    // Handle payment (mock)
    let finalPrice = course.price;
    const { discountCode } = req.body;
    if (discountCode) {
      const discount = await Discount.findOne({ code: discountCode.toUpperCase(), isActive: true, expiresAt: { $gt: new Date() } });
      if (discount && (discount.course === null || discount.course?.toString() === course._id.toString())) {
        if (discount.usedCount < discount.maxUses) {
          if (discount.type === 'percentage') {
            finalPrice = course.price * (1 - discount.value / 100);
          } else {
            finalPrice = Math.max(0, course.price - discount.value);
          }
          discount.usedCount += 1;
          await discount.save();
        }
      }
    }

    // Create order (mock payment - auto complete)
    const order = await Order.create({
      user: req.user._id,
      course: course._id,
      originalPrice: course.price,
      discountCode: discountCode || '',
      finalPrice,
      paymentMethod: 'mock',
      paymentStatus: 'completed',
    });

    // Create enrollment
    const enrollment = await Enrollment.create({
      user: req.user._id,
      course: course._id,
    });

    course.totalStudents += 1;
    await course.save();

    res.status(201).json({ message: 'Đăng ký khoá học thành công', enrollment, order });
  } catch (error) {
    next(error);
  }
};

// @desc    Get enrolled courses
// @route   GET /api/courses/enrolled
const getEnrolledCourses = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({ user: req.user._id })
      .populate({
        path: 'course',
        populate: { path: 'provider', select: 'name avatar' },
      })
      .sort({ enrolledAt: -1 });
    res.json(enrollments);
  } catch (error) {
    next(error);
  }
};

// @desc    Get provider's courses
// @route   GET /api/courses/provider/my-courses
const getProviderCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ provider: req.user._id }).sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    next(error);
  }
};

// @desc    Get categories
// @route   GET /api/courses/categories
const getCategories = async (req, res, next) => {
  try {
    const categories = await Course.distinct('category', { status: 'approved' });
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCourses, getCourse, createCourse, updateCourse, deleteCourse,
  enrollCourse, getEnrolledCourses, getProviderCourses, getCategories,
};
