const express = require('express');
const router = express.Router();
const {
  // AD-ADM01
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  // AD-ADM02
  getTransactions,
  approvePayment,
  rejectPayment,
  // AD-ADM03
  getPlatformAssets,
  // AD-ADM04
  getTradingPairs,
  createTradingPair,
  updateTradingPair,
  deleteTradingPair,
  // AD-ADM05 & AD-ADM10
  getReportsAndFinance,
  // AD-ADM06
  getNotifications,
  createNotification,
  deleteNotification,
  // AD-ADM07
  getAllSupportTickets,
  updateTicketStatus,
  replyTicketAsAdmin,
  // AD-ADM08 & AD-ADM11
  getSystemConfig,
  updateSystemConfig,
  // AD-ADM09
  getApiKeys,
  createApiKey,
  revokeApiKey,
  // AD-ADM12
  createPromotionAdmin,
  deletePromotionAdmin,
} = require('../controllers/adminController');

const { protect, authorize } = require('../middleware/authMiddleware');

// Ensure all admin routes are protected and strictly accessible by Admin role
router.use(protect);
router.use(authorize('Admin'));

// AD-ADM01: Users
router.get('/users', getUsers);
router.post('/users', createUser);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

// AD-ADM02: Transactions & Approvals
router.get('/transactions', getTransactions);
router.patch('/transactions/:id/approve', approvePayment);
router.patch('/transactions/:id/reject', rejectPayment);

// AD-ADM03: Assets
router.get('/assets', getPlatformAssets);

// AD-ADM04: Trading Pairs
router.get('/pairs', getTradingPairs);
router.post('/pairs', createTradingPair);
router.put('/pairs/:id', updateTradingPair);
router.delete('/pairs/:id', deleteTradingPair);

// AD-ADM05 & AD-ADM10: Reports & Finance
router.get('/reports', getReportsAndFinance);

// AD-ADM06: Notifications Broadcast
router.get('/notifications', getNotifications);
router.post('/notifications', createNotification);
router.delete('/notifications/:id', deleteNotification);

// AD-ADM07: Support Tickets
router.get('/support', getAllSupportTickets);
router.patch('/support/:id/status', updateTicketStatus);
router.post('/support/:id/reply', replyTicketAsAdmin);

// AD-ADM08 & AD-ADM11: Security & Fees Config
router.get('/config', getSystemConfig);
router.put('/config', updateSystemConfig);

// AD-ADM09: API Keys
router.get('/api-keys', getApiKeys);
router.post('/api-keys', createApiKey);
router.delete('/api-keys/:id', revokeApiKey);

// AD-ADM12: Promotions
router.post('/promotions', createPromotionAdmin);
router.delete('/promotions/:id', deletePromotionAdmin);

module.exports = router;
