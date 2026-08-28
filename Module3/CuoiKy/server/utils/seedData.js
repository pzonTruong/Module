const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');
const Dashboard = require('../models/Dashboard');
const Widget = require('../models/Widget');
const Notification = require('../models/Notification');
const Integration = require('../models/Integration');
const SupportTicket = require('../models/SupportTicket');
const SystemLog = require('../models/SystemLog');
const Report = require('../models/Report');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('🌱 Connected to MongoDB for seeding...');

  // Clear all
  await Promise.all([
    User.deleteMany(), Dashboard.deleteMany(), Widget.deleteMany(),
    Notification.deleteMany(), Integration.deleteMany(),
    SupportTicket.deleteMany(), SystemLog.deleteMany(), Report.deleteMany()
  ]);

  // Create users
  const admin = await User.create({
    name: 'Admin System', email: 'admin@zdashstack.com', password: 'Admin@123',
    role: 'admin', status: 'active', plan: 'enterprise',
    phone: '0901234567', department: 'IT Department'
  });

  const user1 = await User.create({
    name: 'Nguyễn Văn An', email: 'an@zdashstack.com', password: 'User@123',
    role: 'user', status: 'active', plan: 'pro',
    phone: '0912345678', department: 'Marketing'
  });

  const user2 = await User.create({
    name: 'Trần Thị Bình', email: 'binh@zdashstack.com', password: 'User@123',
    role: 'user', status: 'active', plan: 'free',
    phone: '0923456789', department: 'Sales'
  });

  const user3 = await User.create({
    name: 'Lê Văn Cường', email: 'cuong@zdashstack.com', password: 'User@123',
    role: 'user', status: 'inactive', plan: 'free',
    phone: '0934567890', department: 'Finance'
  });

  const user4 = await User.create({
    name: 'Phạm Thị Dung', email: 'dung@zdashstack.com', password: 'User@123',
    role: 'user', status: 'active', plan: 'pro',
    phone: '0945678901', department: 'Operations'
  });

  // Create widgets for dashboard 1
  const widgets1 = await Widget.insertMany([
    { type: 'stat', title: 'Total Revenue', config: { value: '₫124,500,000', change: '+12.5%', color: 'green' }, position: { x: 0, y: 0, w: 3, h: 2 } },
    { type: 'stat', title: 'Active Users', config: { value: '1,284', change: '+8.3%', color: 'blue' }, position: { x: 3, y: 0, w: 3, h: 2 } },
    { type: 'stat', title: 'Dashboards', config: { value: '48', change: '+4', color: 'purple' }, position: { x: 6, y: 0, w: 3, h: 2 } },
    { type: 'stat', title: 'Reports', config: { value: '312', change: '+15%', color: 'orange' }, position: { x: 9, y: 0, w: 3, h: 2 } },
    { type: 'chart-area', title: 'Revenue Overview', config: { period: 'monthly' }, position: { x: 0, y: 2, w: 8, h: 4 } },
    { type: 'chart-pie', title: 'User Distribution', config: { categories: ['Pro', 'Free', 'Enterprise'] }, position: { x: 8, y: 2, w: 4, h: 4 } },
    { type: 'chart-bar', title: 'Monthly Signups', config: { period: 'monthly' }, position: { x: 0, y: 6, w: 6, h: 3 } },
    { type: 'chart-line', title: 'Performance Trend', config: { period: 'weekly' }, position: { x: 6, y: 6, w: 6, h: 3 } },
  ]);

  // Create dashboards
  const dashboard1 = await Dashboard.create({
    title: 'Sales Overview Dashboard', description: 'Comprehensive sales and revenue tracking',
    owner: user1._id, widgets: widgets1.map(w => w._id),
    tags: ['sales', 'revenue', 'overview'], isPublic: false, views: 145
  });

  // Assign dashboard to widgets
  await Widget.updateMany({ _id: { $in: widgets1.map(w => w._id) } }, { dashboard: dashboard1._id });

  const widgets2 = await Widget.insertMany([
    { type: 'stat', title: 'Total Leads', config: { value: '3,420', change: '+22%', color: 'blue' }, position: { x: 0, y: 0, w: 4, h: 2 } },
    { type: 'stat', title: 'Conversion Rate', config: { value: '18.5%', change: '+2.1%', color: 'green' }, position: { x: 4, y: 0, w: 4, h: 2 } },
    { type: 'chart-bar', title: 'Lead Sources', config: { period: 'monthly' }, position: { x: 0, y: 2, w: 12, h: 4 } },
  ]);

  const dashboard2 = await Dashboard.create({
    title: 'Marketing Analytics', description: 'Marketing campaign performance and leads',
    owner: user1._id, widgets: widgets2.map(w => w._id),
    tags: ['marketing', 'leads', 'campaigns'], isPublic: true, views: 89,
    sharedWith: [user2._id]
  });

  await Widget.updateMany({ _id: { $in: widgets2.map(w => w._id) } }, { dashboard: dashboard2._id });

  const dashboard3 = await Dashboard.create({
    title: 'Financial Reports', description: 'Monthly financial performance tracker',
    owner: user4._id, tags: ['finance', 'budget'], isPublic: false, views: 34
  });

  // Notifications
  await Notification.insertMany([
    { title: 'System Update', message: 'zDashstack v2.0 released with new features.', type: 'info', sender: admin._id, isGlobal: true },
    { title: 'Maintenance Scheduled', message: 'Scheduled maintenance on Saturday 2AM-4AM.', type: 'warning', sender: admin._id, isGlobal: true },
    { title: 'Your report is ready', message: 'Monthly Sales Report has been generated.', type: 'success', sender: admin._id, recipients: [user1._id] },
    { title: 'New dashboard shared', message: 'Marketing Analytics dashboard has been shared with you.', type: 'info', sender: user1._id, recipients: [user2._id] },
  ]);

  // Integrations
  await Integration.insertMany([
    { name: 'Google Analytics', type: 'api', provider: 'Google', owner: user1._id, status: 'connected', lastSync: new Date() },
    { name: 'PostgreSQL Production', type: 'database', provider: 'PostgreSQL', owner: user1._id, status: 'connected', lastSync: new Date() },
    { name: 'Salesforce CRM', type: 'third-party', provider: 'Salesforce', owner: user1._id, status: 'disconnected' },
    { name: 'AWS S3 Storage', type: 'cloud', provider: 'Amazon AWS', owner: user4._id, status: 'connected', lastSync: new Date() },
  ]);

  // Support tickets
  await SupportTicket.insertMany([
    { title: 'Cannot connect Google Analytics', description: 'Integration keeps failing with 403 error.', category: 'technical', priority: 'high', status: 'in-progress', owner: user1._id, assignedTo: admin._id },
    { title: 'Dashboard not loading widgets', description: 'Charts are showing blank after the update.', category: 'bug', priority: 'critical', status: 'open', owner: user2._id },
    { title: 'Request for bulk export feature', description: 'Would be great to export all dashboards at once.', category: 'feature', priority: 'low', status: 'open', owner: user4._id },
    { title: 'Billing question about Pro plan', description: 'I was charged twice this month.', category: 'billing', priority: 'high', status: 'resolved', owner: user1._id, assignedTo: admin._id },
  ]);

  // Reports
  await Report.insertMany([
    { title: 'Q2 Sales Report', type: 'manual', owner: user1._id, dashboard: dashboard1._id, format: 'pdf', status: 'generated' },
    { title: 'Monthly Marketing Report', type: 'auto', owner: user1._id, dashboard: dashboard2._id, schedule: '0 8 1 * *', format: 'excel', status: 'generated' },
    { title: 'Weekly Finance Summary', type: 'auto', owner: user4._id, dashboard: dashboard3._id, schedule: '0 9 * * 1', format: 'csv', status: 'pending' },
  ]);

  // System logs
  await SystemLog.insertMany([
    { action: 'User logged in', user: admin._id, level: 'info', category: 'auth', ip: '192.168.1.1' },
    { action: 'User logged in', user: user1._id, level: 'info', category: 'auth', ip: '192.168.1.10' },
    { action: 'Dashboard created: Sales Overview Dashboard', user: user1._id, level: 'info', category: 'dashboard', ip: '192.168.1.10' },
    { action: 'Widget added to dashboard', user: user1._id, level: 'info', category: 'dashboard', ip: '192.168.1.10' },
    { action: 'Integration connected: Google Analytics', user: user1._id, level: 'info', category: 'api', ip: '192.168.1.10' },
    { action: 'Failed login attempt', user: null, level: 'warn', category: 'auth', ip: '10.0.0.5', details: { email: 'hacker@test.com' } },
    { action: 'User banned by admin', user: user3._id, level: 'warn', category: 'admin', ip: '192.168.1.1' },
    { action: 'System backup completed', user: admin._id, level: 'info', category: 'system', ip: '127.0.0.1' },
    { action: 'Report generated: Q2 Sales Report', user: user1._id, level: 'info', category: 'system', ip: '192.168.1.10' },
    { action: 'API key generated', user: user4._id, level: 'info', category: 'api', ip: '192.168.1.20' },
  ]);

  console.log('✅ Seed completed!');
  console.log('📧 Admin: admin@zdashstack.com | Password: Admin@123');
  console.log('📧 User:  an@zdashstack.com    | Password: User@123');
  mongoose.disconnect();
};

seed().catch(err => {
  console.error('Seed failed:', err);
  mongoose.disconnect();
  process.exit(1);
});
