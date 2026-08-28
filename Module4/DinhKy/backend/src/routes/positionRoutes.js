const express = require('express');
const router = express.Router();
const { getPositions, createPosition } = require('../controllers/positionController');

router.get('/teacher-positions', getPositions);
router.post('/teacher-positions', createPosition);

module.exports = router;
