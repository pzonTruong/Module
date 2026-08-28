const router = require('express').Router();
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const {
  getProviders, getPendingProviders, approveProvider, rejectProvider, disableProvider, getProviderReviews,
  getAdminCourses, getPendingCourses, approveCourse, rejectCourse, disableCourse, getCourseContent,
  getCustomers, disableCustomer,
  getPayments,
  sendNotification,
  getAccessRoles, updateAccessRole,
} = require('../controllers/adminController');

router.use(protect, authorize('admin'));

// NCC
router.get('/providers', getProviders);
router.get('/providers/pending', getPendingProviders);
router.put('/providers/:id/approve', approveProvider);
router.put('/providers/:id/reject', rejectProvider);
router.put('/providers/:id/disable', disableProvider);
router.get('/providers/:id/reviews', getProviderReviews);

// Courses
router.get('/courses', getAdminCourses);
router.get('/courses/pending', getPendingCourses);
router.put('/courses/:id/approve', approveCourse);
router.put('/courses/:id/reject', rejectCourse);
router.put('/courses/:id/disable', disableCourse);
router.get('/courses/:id/content', getCourseContent);

// Customers
router.get('/customers', getCustomers);
router.put('/customers/:id/disable', disableCustomer);

// Payments
router.get('/payments', getPayments);

// Notifications
router.post('/notifications', sendNotification);

// Access
router.get('/access-roles', getAccessRoles);
router.put('/access-roles/:userId', updateAccessRole);

module.exports = router;
