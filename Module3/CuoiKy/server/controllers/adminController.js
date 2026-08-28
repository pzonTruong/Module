const User = require('../models/User');
const Dashboard = require('../models/Dashboard');
const SystemLog = require('../models/SystemLog');
const Notification = require('../models/Notification');
const SupportTicket = require('../models/SupportTicket');
const Integration = require('../models/Integration');
const Report = require('../models/Report');

// GET /api/admin/stats
const getStats = async (req, res) => {
  try {
    const [totalUsers, totalDashboards, totalAdmins, recentLogs] = await Promise.all([
      User.countDocuments(),
      Dashboard.countDocuments(),
      User.countDocuments({ role: 'admin' }),
      SystemLog.find().sort('-createdAt').limit(10).populate('user', 'name email'),
    ]);
    res.json({ totalUsers, totalDashboards, totalAdmins, recentLogs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/users
const getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', role, status } = req.query;
    const query = {};
    if (search) query.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];
    if (role) query.role = role;
    if (status) query.status = status;

    const users = await User.find(query).select('-password')
      .sort('-createdAt').limit(Number(limit)).skip((Number(page) - 1) * Number(limit));
    const total = await User.countDocuments(query);
    res.json({ users, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/admin/users
const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ ...user.toObject(), password: undefined });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/admin/users/:id
const updateUser = async (req, res) => {
  try {
    const { password, ...rest } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, rest, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/admin/users/:id
const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/logs
const getLogs = async (req, res) => {
  try {
    const { page = 1, limit = 20, level, category } = req.query;
    const query = {};
    if (level) query.level = level;
    if (category) query.category = category;
    const logs = await SystemLog.find(query).populate('user', 'name email')
      .sort('-createdAt').limit(Number(limit)).skip((Number(page) - 1) * Number(limit));
    const total = await SystemLog.countDocuments(query);
    res.json({ logs, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/notifications
const getNotifications = async (req, res) => {
  try {
    const notifs = await Notification.find().populate('sender', 'name').sort('-createdAt');
    res.json(notifs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/admin/notifications
const createNotification = async (req, res) => {
  try {
    const notif = await Notification.create({ ...req.body, sender: req.user._id });
    res.status(201).json(notif);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/tickets
const getTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find().populate('owner', 'name email').sort('-createdAt');
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/admin/tickets/:id
const updateTicket = async (req, res) => {
  try {
    const ticket = await SupportTicket.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/integrations
const getIntegrations = async (req, res) => {
  try {
    const integrations = await Integration.find().populate('owner', 'name email').sort('-createdAt');
    res.json(integrations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/dashboards
const getAllDashboards = async (req, res) => {
  try {
    const dashboards = await Dashboard.find().populate('owner', 'name email').sort('-createdAt');
    res.json(dashboards);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/reports
const getReports = async (req, res) => {
  try {
    const reports = await Report.find().populate('owner', 'name email').sort('-createdAt');
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getStats, getUsers, createUser, updateUser, deleteUser,
  getLogs, getNotifications, createNotification,
  getTickets, updateTicket, getIntegrations, getAllDashboards, getReports
};
