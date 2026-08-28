import express from 'express';
import cors from 'cors';
import { JsonStore } from './db/store.js';

const app = express();

app.use(cors());
app.use(express.json());

// Helper middleware for simulated token check
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'No authorization header provided' });
  }
  const token = authHeader.split(' ')[1];
  const db = JsonStore.load();
  const user = db.users.find(u => u.id === token || u.email === token);
  if (!user) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
  req.user = user;
  next();
};

// ----------------------------------------------------
// AUTH ENDPOINTS
// ----------------------------------------------------
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const db = JsonStore.load();
  const user = db.users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(400).json({ error: 'Invalid email or password' });
  }

  // Token is user.id for simplicity & instant client portability
  const token = user.id;
  const { password: _, ...userWithoutPassword } = user;
  res.json({ token, user: userWithoutPassword });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password, role = 'customer', phone } = req.body;
  const db = JsonStore.load();

  if (db.users.some(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already registered' });
  }

  const newUser = {
    id: `u-${Date.now()}`,
    name,
    email,
    password,
    role: ['admin', 'provider', 'customer'].includes(role) ? role : 'customer',
    phone: phone || '',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  JsonStore.save(db);

  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json({ token: newUser.id, user: userWithoutPassword });
});

app.get('/api/auth/me', authenticate, (req, res) => {
  const { password: _, ...userWithoutPassword } = req.user;
  res.json(userWithoutPassword);
});

app.put('/api/auth/profile', authenticate, (req, res) => {
  const { name, phone, avatar } = req.body;
  const db = JsonStore.load();
  const userIndex = db.users.findIndex(u => u.id === req.user.id);
  if (userIndex === -1) return res.status(404).json({ error: 'User not found' });

  if (name) db.users[userIndex].name = name;
  if (phone) db.users[userIndex].phone = phone;
  if (avatar) db.users[userIndex].avatar = avatar;

  JsonStore.save(db);
  const { password: _, ...updatedUser } = db.users[userIndex];
  res.json(updatedUser);
});

// ----------------------------------------------------
// VEHICLE ENDPOINTS
// ----------------------------------------------------
app.get('/api/vehicles', (req, res) => {
  const { search, type, capacity, maxPrice, status, providerId } = req.query;
  const db = JsonStore.load();
  let list = db.vehicles;

  if (status) {
    list = list.filter(v => v.status === status);
  } else {
    // By default, public list shows approved cars only
    if (!providerId && !req.headers.authorization) {
      list = list.filter(v => v.status === 'approved');
    }
  }

  if (providerId) {
    list = list.filter(v => v.providerId === providerId);
  }

  if (search) {
    const q = search.toLowerCase();
    list = list.filter(v => v.name.toLowerCase().includes(q) || v.type.toLowerCase().includes(q) || v.location.toLowerCase().includes(q));
  }

  if (type) {
    const types = Array.isArray(type) ? type : type.split(',');
    list = list.filter(v => types.includes(v.type));
  }

  if (capacity) {
    const caps = Array.isArray(capacity) ? capacity : capacity.split(',');
    list = list.filter(v => caps.some(c => v.capacity.includes(c)));
  }

  if (maxPrice) {
    list = list.filter(v => v.pricePerDay <= parseFloat(maxPrice));
  }

  res.json(list);
});

app.get('/api/vehicles/:id', (req, res) => {
  const db = JsonStore.load();
  const vehicle = db.vehicles.find(v => v.id === req.params.id);
  if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });
  res.json(vehicle);
});

app.post('/api/vehicles', authenticate, (req, res) => {
  if (req.user.role !== 'provider' && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Only providers and admins can add vehicles' });
  }

  const { name, type, capacity, transmission, fuel, pricePerDay, oldPrice, image, description, location } = req.body;
  if (!name || !pricePerDay) {
    return res.status(400).json({ error: 'Name and pricePerDay are required' });
  }

  const db = JsonStore.load();
  const newVehicle = {
    id: `v-${Date.now()}`,
    name,
    type: type || 'SUV',
    capacity: capacity || '4 People',
    transmission: transmission || 'Automatic',
    fuel: fuel || '70L',
    pricePerDay: parseFloat(pricePerDay),
    oldPrice: oldPrice ? parseFloat(oldPrice) : null,
    image: image || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
    description: description || 'New car available for rental.',
    location: location || 'TP. Hồ Chí Minh',
    providerId: req.user.id,
    providerName: req.user.name,
    status: req.user.role === 'admin' ? 'approved' : 'pending',
    isAvailable: true,
    rating: 5.0,
    reviewsCount: 0,
    createdAt: new Date().toISOString()
  };

  db.vehicles.push(newVehicle);
  JsonStore.save(db);
  res.status(201).json(newVehicle);
});

app.put('/api/vehicles/:id', authenticate, (req, res) => {
  const db = JsonStore.load();
  const idx = db.vehicles.findIndex(v => v.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Vehicle not found' });

  const car = db.vehicles[idx];
  if (req.user.role !== 'admin' && car.providerId !== req.user.id) {
    return res.status(403).json({ error: 'Unauthorized to edit this vehicle' });
  }

  db.vehicles[idx] = { ...car, ...req.body, id: car.id };
  JsonStore.save(db);
  res.json(db.vehicles[idx]);
});

app.patch('/api/vehicles/:id/status', authenticate, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Only admin can moderate vehicle status' });
  }

  const { status } = req.body;
  const db = JsonStore.load();
  const idx = db.vehicles.findIndex(v => v.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Vehicle not found' });

  db.vehicles[idx].status = status;
  JsonStore.save(db);
  res.json(db.vehicles[idx]);
});

app.delete('/api/vehicles/:id', authenticate, (req, res) => {
  const db = JsonStore.load();
  const car = db.vehicles.find(v => v.id === req.params.id);
  if (!car) return res.status(404).json({ error: 'Vehicle not found' });

  if (req.user.role !== 'admin' && car.providerId !== req.user.id) {
    return res.status(403).json({ error: 'Unauthorized to delete this vehicle' });
  }

  db.vehicles = db.vehicles.filter(v => v.id !== req.params.id);
  JsonStore.save(db);
  res.json({ message: 'Vehicle deleted successfully' });
});

// ----------------------------------------------------
// ORDER / BOOKING ENDPOINTS
// ----------------------------------------------------
app.get('/api/orders', authenticate, (req, res) => {
  const db = JsonStore.load();
  let list = db.orders;

  if (req.user.role === 'customer') {
    list = list.filter(o => o.customerId === req.user.id);
  } else if (req.user.role === 'provider') {
    list = list.filter(o => o.providerId === req.user.id);
  }
  // Admin gets all orders

  res.json(list);
});

app.post('/api/orders', authenticate, (req, res) => {
  const { vehicleId, pickupLocation, pickupDate, dropoffLocation, dropoffDate, paymentMethod = 'Credit Card' } = req.body;

  const db = JsonStore.load();
  const vehicle = db.vehicles.find(v => v.id === vehicleId);
  if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });

  const start = new Date(pickupDate);
  const end = new Date(dropoffDate);
  const diffTime = Math.max(1, Math.abs(end - start));
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
  const totalAmount = diffDays * vehicle.pricePerDay;

  const newOrder = {
    id: `ord-${Date.now().toString().slice(-5)}`,
    vehicleId: vehicle.id,
    vehicleName: vehicle.name,
    vehicleImage: vehicle.image,
    customerId: req.user.id,
    customerName: req.user.name,
    customerEmail: req.user.email,
    providerId: vehicle.providerId,
    pickupLocation: pickupLocation || vehicle.location,
    pickupDate,
    dropoffLocation: dropoffLocation || vehicle.location,
    dropoffDate,
    totalDays: diffDays,
    pricePerDay: vehicle.pricePerDay,
    totalAmount,
    status: 'pending',
    paymentStatus: 'paid',
    paymentMethod,
    createdAt: new Date().toISOString()
  };

  db.orders.unshift(newOrder);
  JsonStore.save(db);
  res.status(201).json(newOrder);
});

app.patch('/api/orders/:id/status', authenticate, (req, res) => {
  const { status } = req.body;
  const db = JsonStore.load();
  const idx = db.orders.findIndex(o => o.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Order not found' });

  const order = db.orders[idx];
  // Verify permissions: provider, admin, or customer cancelling own order
  if (req.user.role === 'customer' && order.customerId !== req.user.id) {
    return res.status(403).json({ error: 'Unauthorized to update this order' });
  }

  db.orders[idx].status = status;
  JsonStore.save(db);
  res.json(db.orders[idx]);
});

// ----------------------------------------------------
// REVIEWS ENDPOINTS
// ----------------------------------------------------
app.get('/api/reviews/vehicle/:vehicleId', (req, res) => {
  const db = JsonStore.load();
  const list = db.reviews.filter(r => r.vehicleId === req.params.vehicleId);
  res.json(list);
});

app.post('/api/reviews', authenticate, (req, res) => {
  const { vehicleId, rating, comment } = req.body;
  if (!vehicleId || !rating || !comment) {
    return res.status(400).json({ error: 'VehicleId, rating, and comment are required' });
  }

  const db = JsonStore.load();
  const newReview = {
    id: `rev-${Date.now()}`,
    vehicleId,
    customerId: req.user.id,
    customerName: req.user.name,
    customerAvatar: req.user.avatar,
    rating: Number(rating),
    comment,
    createdAt: new Date().toISOString()
  };

  db.reviews.unshift(newReview);

  // Recalculate car rating
  const vehicleIdx = db.vehicles.findIndex(v => v.id === vehicleId);
  if (vehicleIdx !== -1) {
    const vehicleReviews = db.reviews.filter(r => r.vehicleId === vehicleId);
    const avgRating = vehicleReviews.reduce((sum, r) => sum + r.rating, 0) / vehicleReviews.length;
    db.vehicles[vehicleIdx].rating = Number(avgRating.toFixed(1));
    db.vehicles[vehicleIdx].reviewsCount = vehicleReviews.length;
  }

  JsonStore.save(db);
  res.status(201).json(newReview);
});

// ----------------------------------------------------
// PROMOTIONS ENDPOINTS
// ----------------------------------------------------
app.get('/api/promotions', (req, res) => {
  const db = JsonStore.load();
  res.json(db.promotions);
});

app.post('/api/promotions', authenticate, (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'provider') {
    return res.status(403).json({ error: 'Unauthorized to add promotions' });
  }
  const { code, discountPercent, validUntil, description } = req.body;
  const db = JsonStore.load();

  const newPromo = {
    id: `p-${Date.now()}`,
    code: code.toUpperCase(),
    discountPercent: Number(discountPercent),
    validUntil,
    description,
    active: true
  };

  db.promotions.push(newPromo);
  JsonStore.save(db);
  res.status(201).json(newPromo);
});

app.post('/api/promotions/validate', (req, res) => {
  const { code } = req.body;
  const db = JsonStore.load();
  const promo = db.promotions.find(p => p.code === code?.toUpperCase() && p.active);
  if (!promo) {
    return res.status(404).json({ error: 'Mã khuyến mãi không hợp lệ hoặc đã hết hạn' });
  }
  res.json(promo);
});

// ----------------------------------------------------
// SUPPORT TICKETS ENDPOINTS
// ----------------------------------------------------
app.get('/api/support', authenticate, (req, res) => {
  const db = JsonStore.load();
  let list = db.supportTickets;
  if (req.user.role === 'customer') {
    list = list.filter(t => t.userId === req.user.id);
  }
  res.json(list);
});

app.post('/api/support', authenticate, (req, res) => {
  const { subject, message } = req.body;
  const db = JsonStore.load();
  const newTicket = {
    id: `sup-${Date.now()}`,
    userId: req.user.id,
    userName: req.user.name,
    userEmail: req.user.email,
    subject,
    message,
    status: 'open',
    reply: '',
    createdAt: new Date().toISOString()
  };

  db.supportTickets.unshift(newTicket);
  JsonStore.save(db);
  res.status(201).json(newTicket);
});

app.patch('/api/support/:id/reply', authenticate, (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'provider') {
    return res.status(403).json({ error: 'Unauthorized to reply to support tickets' });
  }

  const { reply, status = 'resolved' } = req.body;
  const db = JsonStore.load();
  const idx = db.supportTickets.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Ticket not found' });

  db.supportTickets[idx].reply = reply;
  db.supportTickets[idx].status = status;
  JsonStore.save(db);
  res.json(db.supportTickets[idx]);
});

// ----------------------------------------------------
// ADMIN & PROVIDER REPORT OVERVIEW
// ----------------------------------------------------
app.get('/api/reports/overview', authenticate, (req, res) => {
  const db = JsonStore.load();

  const totalVehicles = db.vehicles.length;
  const pendingVehicles = db.vehicles.filter(v => v.status === 'pending').length;
  const totalOrders = db.orders.length;
  const totalRevenue = db.orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const totalCustomers = db.users.filter(u => u.role === 'customer').length;
  const totalProviders = db.users.filter(u => u.role === 'provider').length;

  res.json({
    totalVehicles,
    pendingVehicles,
    totalOrders,
    totalRevenue,
    totalCustomers,
    totalProviders,
    recentOrders: db.orders.slice(0, 5)
  });
});

export default app;
