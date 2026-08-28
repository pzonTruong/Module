const express = require('express');
const router = express.Router();
const {
  getTickets,
  createTicket,
  getTicketById,
  replyTicket,
} = require('../controllers/supportController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getTickets);
router.post('/', createTicket);
router.get('/:id', getTicketById);
router.post('/:id/reply', replyTicket);

module.exports = router;
