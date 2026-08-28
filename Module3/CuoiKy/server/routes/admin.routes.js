const express = require('express');
const router = express.Router();
const {
  getStats, getUsers, createUser, updateUser, deleteUser,
  getLogs, getNotifications, createNotification,
  getTickets, updateTicket, getIntegrations, getAllDashboards, getReports
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect, adminOnly);

router.get('/stats', getStats);
router.route('/users').get(getUsers).post(createUser);
router.route('/users/:id').put(updateUser).delete(deleteUser);
router.get('/logs', getLogs);
router.route('/notifications').get(getNotifications).post(createNotification);
router.get('/tickets', getTickets);
router.put('/tickets/:id', updateTicket);
router.get('/integrations', getIntegrations);
router.get('/dashboards', getAllDashboards);
router.get('/reports', getReports);

module.exports = router;
