const express = require('express');
const router = express.Router();
const {
  getReports, createReport, deleteReport,
  getIntegrations, createIntegration, deleteIntegration,
  createTicket, getMyTickets, getActivity
} = require('../controllers/featureController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.route('/reports').get(getReports).post(createReport);
router.delete('/reports/:id', deleteReport);
router.route('/integrations').get(getIntegrations).post(createIntegration);
router.delete('/integrations/:id', deleteIntegration);
router.route('/support').get(getMyTickets).post(createTicket);
router.get('/activity', getActivity);

module.exports = router;
