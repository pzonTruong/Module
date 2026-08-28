const express = require('express');
const router = express.Router();
const {
  getAllCrypto,
  getCryptoBySymbol,
  getCryptoHistory,
  getMarketOverview,
} = require('../controllers/cryptoController');

router.get('/market/overview', getMarketOverview);
router.get('/', getAllCrypto);
router.get('/:symbol', getCryptoBySymbol);
router.get('/:symbol/history', getCryptoHistory);

module.exports = router;
