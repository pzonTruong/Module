import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'data.json');

const initialData = {
  users: [
    {
      id: 'u-admin-1',
      name: 'System Admin',
      email: 'admin@morent.com',
      password: 'password123',
      role: 'admin',
      phone: '0901234567',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      createdAt: new Date().toISOString()
    },
    {
      id: 'u-provider-1',
      name: 'Car Rental Pro (Provider)',
      email: 'provider@morent.com',
      password: 'password123',
      role: 'provider',
      phone: '0907654321',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      createdAt: new Date().toISOString()
    },
    {
      id: 'u-customer-1',
      name: 'Alex Johnson (Customer)',
      email: 'customer@morent.com',
      password: 'password123',
      role: 'customer',
      phone: '0988776655',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      createdAt: new Date().toISOString()
    }
  ],
  vehicles: [
    {
      id: 'v-1',
      name: 'Koenigsegg Gemera',
      type: 'Sport',
      capacity: '2 People',
      transmission: 'Manual',
      fuel: '90L',
      pricePerDay: 99.00,
      oldPrice: 120.00,
      image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=600&q=80',
      description: 'High performance sports car with cutting-edge technology and ultimate speed.',
      location: 'TP. Hồ Chí Minh',
      providerId: 'u-provider-1',
      providerName: 'Car Rental Pro',
      status: 'approved', // 'pending', 'approved', 'rejected'
      isAvailable: true,
      rating: 4.9,
      reviewsCount: 12,
      createdAt: new Date().toISOString()
    },
    {
      id: 'v-2',
      name: 'Nissan GT - R',
      type: 'Sport',
      capacity: '2 People',
      transmission: 'Manual',
      fuel: '80L',
      pricePerDay: 80.00,
      oldPrice: 100.00,
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80',
      description: 'Iconic sports car featuring twin-turbo V6 engine and legendary all-wheel drive.',
      location: 'Hà Nội',
      providerId: 'u-provider-1',
      providerName: 'Car Rental Pro',
      status: 'approved',
      isAvailable: true,
      rating: 4.8,
      reviewsCount: 24,
      createdAt: new Date().toISOString()
    },
    {
      id: 'v-3',
      name: 'Rolls - Royce Cullinan',
      type: 'Sedan',
      capacity: '4 People',
      transmission: 'Automatic',
      fuel: '70L',
      pricePerDay: 96.00,
      oldPrice: 110.00,
      image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80',
      description: 'Ultra-luxurious sedan offering effortless power and unmatched comfort.',
      location: 'Đà Nẵng',
      providerId: 'u-provider-1',
      providerName: 'Car Rental Pro',
      status: 'approved',
      isAvailable: true,
      rating: 5.0,
      reviewsCount: 8,
      createdAt: new Date().toISOString()
    },
    {
      id: 'v-4',
      name: 'All New Rush',
      type: 'SUV',
      capacity: '6 People',
      transmission: 'Manual',
      fuel: '70L',
      pricePerDay: 72.00,
      oldPrice: 85.00,
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
      description: 'Versatile SUV perfect for family road trips with spacious interior and safety features.',
      location: 'TP. Hồ Chí Minh',
      providerId: 'u-provider-1',
      providerName: 'Car Rental Pro',
      status: 'approved',
      isAvailable: true,
      rating: 4.6,
      reviewsCount: 15,
      createdAt: new Date().toISOString()
    },
    {
      id: 'v-5',
      name: 'CR - V Hybrid',
      type: 'SUV',
      capacity: '6 People',
      transmission: 'Automatic',
      fuel: '80L',
      pricePerDay: 80.00,
      oldPrice: 95.00,
      image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80',
      description: 'Fuel-efficient hybrid SUV combining eco-friendly drive with modern smart technology.',
      location: 'Cần Thơ',
      providerId: 'u-provider-1',
      providerName: 'Car Rental Pro',
      status: 'approved',
      isAvailable: true,
      rating: 4.7,
      reviewsCount: 19,
      createdAt: new Date().toISOString()
    },
    {
      id: 'v-6',
      name: 'All New Terios',
      type: 'SUV',
      capacity: '6 People',
      transmission: 'Manual',
      fuel: '90L',
      pricePerDay: 74.00,
      oldPrice: 90.00,
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
      description: 'Robust design built for all terrains with great ground clearance and cabin comfort.',
      location: 'Hải Phòng',
      providerId: 'u-provider-1',
      providerName: 'Car Rental Pro',
      status: 'approved',
      isAvailable: true,
      rating: 4.5,
      reviewsCount: 9,
      createdAt: new Date().toISOString()
    }
  ],
  orders: [
    {
      id: 'ord-101',
      vehicleId: 'v-1',
      vehicleName: 'Koenigsegg Gemera',
      vehicleImage: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=600&q=80',
      customerId: 'u-customer-1',
      customerName: 'Alex Johnson (Customer)',
      customerEmail: 'customer@morent.com',
      providerId: 'u-provider-1',
      pickupLocation: 'TP. Hồ Chí Minh',
      pickupDate: '2026-09-01',
      dropoffLocation: 'TP. Hồ Chí Minh',
      dropoffDate: '2026-09-03',
      totalDays: 2,
      pricePerDay: 99.00,
      totalAmount: 198.00,
      status: 'confirmed', // 'pending', 'confirmed', 'completed', 'cancelled'
      paymentStatus: 'paid',
      paymentMethod: 'Credit Card',
      createdAt: new Date().toISOString()
    }
  ],
  reviews: [
    {
      id: 'rev-1',
      vehicleId: 'v-1',
      customerId: 'u-customer-1',
      customerName: 'Alex Johnson',
      customerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      comment: 'Xe cực kỳ êm và mượt, thủ tục nhận xe nhanh chóng! Sẽ ủng hộ lần sau.',
      createdAt: new Date().toISOString()
    }
  ],
  promotions: [
    {
      id: 'p-1',
      code: 'MORENT20',
      discountPercent: 20,
      validUntil: '2026-12-31',
      description: 'Giảm 20% cho tất cả các đơn đặt xe lần đầu tiên.',
      active: true
    },
    {
      id: 'p-2',
      code: 'SUMMER15',
      discountPercent: 15,
      validUntil: '2026-10-30',
      description: 'Khuyến mãi mùa hè giảm 15% cho dòng xe SUV.',
      active: true
    }
  ],
  supportTickets: [
    {
      id: 'sup-1',
      userId: 'u-customer-1',
      userName: 'Alex Johnson',
      userEmail: 'customer@morent.com',
      subject: 'Hướng dẫn hủy chuyến và hoàn tiền',
      message: 'Tôi muốn hỏi chính sách hoàn tiền khi hủy đơn đặt trước 24h.',
      status: 'open', // 'open', 'resolved'
      reply: '',
      createdAt: new Date().toISOString()
    }
  ]
};

export class JsonStore {
  static load() {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
      return initialData;
    }
    try {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw);
    } catch (e) {
      console.error('Error reading JSON store file, using initial data:', e);
      return initialData;
    }
  }

  static save(data) {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Error saving JSON store file:', e);
    }
  }

  static reset() {
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
    return initialData;
  }
}
