const express = require('express');
const router = express.Router();
const {
  getTransactions,
  createDeposit,
  createWithdraw,
} = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/transactions', getTransactions);
router.post('/deposit', createDeposit);
router.post('/withdraw', createWithdraw);

module.exports = router;
