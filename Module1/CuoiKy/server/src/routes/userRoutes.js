const router = require('express').Router();
const { getProfile, updateProfile, changePassword, requestDeletion, registerProvider } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

router.use(protect);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.put('/change-password', changePassword);
router.post('/request-deletion', requestDeletion);
router.post('/register-provider', registerProvider);

module.exports = router;
