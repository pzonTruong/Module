const router = require('express').Router();
const { getPromotions, createPromotion, updatePromotion, deletePromotion } = require('../controllers/promotionController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

router.get('/', protect, getPromotions);
router.post('/', protect, authorize('provider'), createPromotion);
router.put('/:id', protect, authorize('provider'), updatePromotion);
router.delete('/:id', protect, authorize('provider'), deletePromotion);

module.exports = router;
