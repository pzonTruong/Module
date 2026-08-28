const express = require('express');
const router = express.Router();
const {
  getAlerts,
  createAlert,
  updateAlert,
  toggleAlert,
  deleteAlert,
} = require('../controllers/alertController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getAlerts);
router.post('/', createAlert);
router.put('/:id', updateAlert);
router.patch('/:id/toggle', toggleAlert);
router.delete('/:id', deleteAlert);

module.exports = router;
