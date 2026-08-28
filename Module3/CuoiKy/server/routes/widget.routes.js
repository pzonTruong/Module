const express = require('express');
const router = express.Router();
const { updateWidget, deleteWidget } = require('../controllers/dashboardController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.route('/:id').put(updateWidget).delete(deleteWidget);

module.exports = router;
