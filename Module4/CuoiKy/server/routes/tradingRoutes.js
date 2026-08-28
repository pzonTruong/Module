const express = require('express');
const router = express.Router();
const {
  placeOrder,
  swapCoins,
  cancelOrder,
  getOrders,
} = require('../controllers/tradingController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/order', placeOrder);
router.post('/swap', swapCoins);
router.post('/order/:id/cancel', cancelOrder);
router.get('/orders', getOrders);

module.exports = router;
