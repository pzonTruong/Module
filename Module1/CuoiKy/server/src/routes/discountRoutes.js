const router = require('express').Router();
const { getDiscounts, createDiscount, updateDiscount, deleteDiscount, verifyDiscount } = require('../controllers/discountController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

router.post('/verify', protect, verifyDiscount);
router.use(protect, authorize('provider'));
router.get('/', getDiscounts);
router.post('/', createDiscount);
router.put('/:id', updateDiscount);
router.delete('/:id', deleteDiscount);

module.exports = router;
