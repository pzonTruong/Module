const express = require('express');
const router = express.Router();
const {
  getPromotions,
  claimPromotion,
  spinLuckyWheel,
} = require('../controllers/promotionController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getPromotions);
router.post('/claim', claimPromotion);
router.post('/lucky-spin', spinLuckyWheel);

module.exports = router;
