const express = require('express');
const router = express.Router();
const {
  getDashboards, createDashboard, getDashboard, updateDashboard, deleteDashboard,
  shareDashboard, getWidgets, addWidget, updateWidget, deleteWidget
} = require('../controllers/dashboardController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.route('/').get(getDashboards).post(createDashboard);
router.route('/:id').get(getDashboard).put(updateDashboard).delete(deleteDashboard);
router.post('/:id/share', shareDashboard);
router.route('/:id/widgets').get(getWidgets).post(addWidget);

module.exports = router;
