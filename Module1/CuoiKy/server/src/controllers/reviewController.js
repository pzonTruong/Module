const Review = require('../models/Review');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

// @desc    Get reviews for a course
// @route   GET /api/courses/:courseId/reviews
const getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ course: req.params.courseId })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

// @desc    Create review
// @route   POST /api/courses/:courseId/reviews
const createReview = async (req, res, next) => {
  try {
    const enrollment = await Enrollment.findOne({ user: req.user._id, course: req.params.courseId });
    if (!enrollment) {
      return res.status(400).json({ message: 'Bạn cần đăng ký khoá học trước khi đánh giá' });
    }
    const existingReview = await Review.findOne({ user: req.user._id, course: req.params.courseId });
    if (existingReview) {
      return res.status(400).json({ message: 'Bạn đã đánh giá khoá học này rồi' });
    }
    const { rating, comment } = req.body;
    const review = await Review.create({
      user: req.user._id,
      course: req.params.courseId,
      rating,
      comment,
    });

    // Update course averageRating
    const reviews = await Review.find({ course: req.params.courseId });
    const course = await Course.findById(req.params.courseId);
    course.totalReviews = reviews.length;
    course.averageRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    await course.save();

    const populatedReview = await review.populate('user', 'name avatar');
    res.status(201).json(populatedReview);
  } catch (error) {
    next(error);
  }
};

module.exports = { getReviews, createReview };
