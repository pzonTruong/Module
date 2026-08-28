const Report = require('../models/Report');
const Integration = require('../models/Integration');
const SupportTicket = require('../models/SupportTicket');
const SystemLog = require('../models/SystemLog');

// GET /api/reports
const getReports = async (req, res) => {
  try {
    const reports = await Report.find({ owner: req.user._id }).sort('-createdAt');
    res.json(reports);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// POST /api/reports
const createReport = async (req, res) => {
  try {
    const report = await Report.create({ ...req.body, owner: req.user._id });
    res.status(201).json(report);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// DELETE /api/reports/:id
const deleteReport = async (req, res) => {
  try {
    await Report.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    res.json({ message: 'Report deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/integrations
const getIntegrations = async (req, res) => {
  try {
    const integrations = await Integration.find({ owner: req.user._id });
    res.json(integrations);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// POST /api/integrations
const createIntegration = async (req, res) => {
  try {
    const integration = await Integration.create({ ...req.body, owner: req.user._id });
    res.status(201).json(integration);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// DELETE /api/integrations/:id
const deleteIntegration = async (req, res) => {
  try {
    await Integration.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    res.json({ message: 'Integration deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// POST /api/support
const createTicket = async (req, res) => {
  try {
    const ticket = await SupportTicket.create({ ...req.body, owner: req.user._id });
    res.status(201).json(ticket);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/support
const getMyTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find({ owner: req.user._id }).sort('-createdAt');
    res.json(tickets);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// GET /api/activity - dashboard history
const getActivity = async (req, res) => {
  try {
    const logs = await SystemLog.find({ user: req.user._id }).sort('-createdAt').limit(50);
    res.json(logs);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getReports, createReport, deleteReport, getIntegrations, createIntegration, deleteIntegration, createTicket, getMyTickets, getActivity };
