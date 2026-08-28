const router = require('express').Router();
const { getProviderRevenue, getProviderRevenueDetail, getAdminOverview, getAdminFinancial } = require('../controllers/reportController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

router.get('/provider/revenue', protect, authorize('provider'), getProviderRevenue);
router.get('/provider/revenue/:courseId', protect, authorize('provider'), getProviderRevenueDetail);
router.get('/admin/overview', protect, authorize('admin'), getAdminOverview);
router.get('/admin/financial', protect, authorize('admin'), getAdminFinancial);

module.exports = router;
