const router = require('express').Router();
const { getGifts, createGift, updateGift, deleteGift } = require('../controllers/giftController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

router.get('/', protect, getGifts);
router.post('/', protect, authorize('provider'), createGift);
router.put('/:id', protect, authorize('provider'), updateGift);
router.delete('/:id', protect, authorize('provider'), deleteGift);

module.exports = router;
