const Dashboard = require('../models/Dashboard');
const Widget = require('../models/Widget');
const SystemLog = require('../models/SystemLog');

// GET /api/dashboards
const getDashboards = async (req, res) => {
  try {
    const dashboards = await Dashboard.find({
      $or: [{ owner: req.user._id }, { sharedWith: req.user._id }, { isPublic: true }]
    }).populate('owner', 'name email').sort('-createdAt');
    res.json(dashboards);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/dashboards
const createDashboard = async (req, res) => {
  try {
    const { title, description, tags, isPublic } = req.body;
    const dashboard = await Dashboard.create({ title, description, tags, isPublic, owner: req.user._id });
    await SystemLog.create({ action: `Created dashboard: ${title}`, user: req.user._id, category: 'dashboard', level: 'info' });
    res.status(201).json(dashboard);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/dashboards/:id
const getDashboard = async (req, res) => {
  try {
    const dashboard = await Dashboard.findById(req.params.id)
      .populate('owner', 'name email')
      .populate('widgets')
      .populate('sharedWith', 'name email avatar');
    if (!dashboard) return res.status(404).json({ message: 'Dashboard not found' });
    dashboard.views += 1;
    await dashboard.save();
    res.json(dashboard);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/dashboards/:id
const updateDashboard = async (req, res) => {
  try {
    const dashboard = await Dashboard.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body, { new: true }
    );
    if (!dashboard) return res.status(404).json({ message: 'Dashboard not found or unauthorized' });
    res.json(dashboard);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/dashboards/:id
const deleteDashboard = async (req, res) => {
  try {
    const dashboard = await Dashboard.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!dashboard) return res.status(404).json({ message: 'Dashboard not found or unauthorized' });
    await Widget.deleteMany({ dashboard: req.params.id });
    res.json({ message: 'Dashboard deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/dashboards/:id/share
const shareDashboard = async (req, res) => {
  try {
    const { userIds, isPublic } = req.body;
    const dashboard = await Dashboard.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      { $addToSet: { sharedWith: userIds }, isPublic },
      { new: true }
    ).populate('sharedWith', 'name email avatar');
    res.json(dashboard);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/dashboards/:id/widgets
const getWidgets = async (req, res) => {
  try {
    const widgets = await Widget.find({ dashboard: req.params.id });
    res.json(widgets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/dashboards/:id/widgets
const addWidget = async (req, res) => {
  try {
    const widget = await Widget.create({ ...req.body, dashboard: req.params.id });
    await Dashboard.findByIdAndUpdate(req.params.id, { $push: { widgets: widget._id } });
    res.status(201).json(widget);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/widgets/:id
const updateWidget = async (req, res) => {
  try {
    const widget = await Widget.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(widget);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/widgets/:id
const deleteWidget = async (req, res) => {
  try {
    const widget = await Widget.findByIdAndDelete(req.params.id);
    if (widget) await Dashboard.findByIdAndUpdate(widget.dashboard, { $pull: { widgets: widget._id } });
    res.json({ message: 'Widget deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getDashboards, createDashboard, getDashboard, updateDashboard, deleteDashboard, shareDashboard, getWidgets, addWidget, updateWidget, deleteWidget };
