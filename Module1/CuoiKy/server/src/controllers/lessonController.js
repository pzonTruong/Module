const Lesson = require('../models/Lesson');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

// @desc    Get lessons for a course
// @route   GET /api/courses/:courseId/lessons
const getLessons = async (req, res, next) => {
  try {
    const lessons = await Lesson.find({ course: req.params.courseId }).sort({ order: 1 });
    res.json(lessons);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single lesson
// @route   GET /api/courses/:courseId/lessons/:id
const getLesson = async (req, res, next) => {
  try {
    // Check enrollment if user is a customer
    if (req.user && req.user.role === 'customer') {
      const enrollment = await Enrollment.findOne({ user: req.user._id, course: req.params.courseId });
      if (!enrollment) {
        return res.status(403).json({ message: 'Bạn chưa đăng ký khoá học này' });
      }
    }
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) {
      return res.status(404).json({ message: 'Không tìm thấy bài học' });
    }
    res.json(lesson);
  } catch (error) {
    next(error);
  }
};

// @desc    Create lesson (provider)
// @route   POST /api/courses/:courseId/lessons
const createLesson = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ message: 'Không tìm thấy khoá học' });
    }
    if (course.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Không có quyền' });
    }
    const lessonCount = await Lesson.countDocuments({ course: req.params.courseId });
    const { title, description, videoUrl, documents, duration } = req.body;
    const lesson = await Lesson.create({
      course: req.params.courseId,
      title,
      description,
      videoUrl,
      documents: documents || [],
      order: lessonCount + 1,
      duration: duration || 0,
    });
    res.status(201).json(lesson);
  } catch (error) {
    next(error);
  }
};

// @desc    Update lesson (provider)
// @route   PUT /api/courses/:courseId/lessons/:id
const updateLesson = async (req, res, next) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) {
      return res.status(404).json({ message: 'Không tìm thấy bài học' });
    }
    const course = await Course.findById(lesson.course);
    if (course.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Không có quyền' });
    }
    const { title, description, videoUrl, documents, order, duration } = req.body;
    if (title) lesson.title = title;
    if (description !== undefined) lesson.description = description;
    if (videoUrl !== undefined) lesson.videoUrl = videoUrl;
    if (documents) lesson.documents = documents;
    if (order !== undefined) lesson.order = order;
    if (duration !== undefined) lesson.duration = duration;
    const updatedLesson = await lesson.save();
    res.json(updatedLesson);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete lesson (provider)
// @route   DELETE /api/courses/:courseId/lessons/:id
const deleteLesson = async (req, res, next) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) {
      return res.status(404).json({ message: 'Không tìm thấy bài học' });
    }
    const course = await Course.findById(lesson.course);
    if (course.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Không có quyền' });
    }
    await lesson.deleteOne();
    res.json({ message: 'Đã xóa bài học' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getLessons, getLesson, createLesson, updateLesson, deleteLesson };
