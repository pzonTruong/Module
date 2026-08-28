const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, changePassword, getMyNotifications } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.put('/change-password', changePassword);
router.get('/notifications', getMyNotifications);

module.exports = router;
