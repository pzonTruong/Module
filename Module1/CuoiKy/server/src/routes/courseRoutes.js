const router = require('express').Router();
const {
  getCourses, getCourse, createCourse, updateCourse, deleteCourse,
  enrollCourse, getEnrolledCourses, getProviderCourses, getCategories,
} = require('../controllers/courseController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

// Public
router.get('/', getCourses);
router.get('/categories', getCategories);

// Customer - must be before /:id to avoid conflict
router.get('/enrolled', protect, getEnrolledCourses);

// Provider
router.get('/provider/my-courses', protect, authorize('provider'), getProviderCourses);

// Public
router.get('/:id', getCourse);

// Protected
router.post('/', protect, authorize('provider'), createCourse);
router.put('/:id', protect, authorize('provider', 'admin'), updateCourse);
router.delete('/:id', protect, authorize('provider', 'admin'), deleteCourse);
router.post('/:id/enroll', protect, enrollCourse);

module.exports = router;
