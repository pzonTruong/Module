const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Crypto = require('../models/Crypto');
const PriceAlert = require('../models/PriceAlert');
const SupportTicket = require('../models/SupportTicket');
const Wallet = require('../models/Wallet');
const Order = require('../models/Order');
const PaymentTransaction = require('../models/PaymentTransaction');
const Promotion = require('../models/Promotion');
const SystemConfig = require('../models/SystemConfig');
const SystemNotification = require('../models/SystemNotification');
const ApiKey = require('../models/ApiKey');
const AuditLog = require('../models/AuditLog');

dotenv.config({ path: __dirname + '/../.env' });

const seedCryptos = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    icon: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
    currentPrice: 96450.0,
    change24h: 3.45,
    high24h: 97800.0,
    low24h: 93200.0,
    volume24h: 42890000000,
    marketCap: 1895000000000,
    circulatingSupply: '19.78M BTC',
    rank: 1,
    category: 'Layer 1',
    description: 'Bitcoin là tiền mã hóa phi tập trung đầu tiên trên thế giới, hoạt động trên mạng lưới Blockchain.',
    sparkline: [93200, 93800, 94500, 94100, 95200, 95900, 96450],
    orderBook: {
      bids: [
        { price: 96440, amount: 1.25, total: 120550 },
        { price: 96420, amount: 2.8, total: 269976 },
        { price: 96400, amount: 5.15, total: 496460 },
        { price: 96350, amount: 8.4, total: 809340 },
        { price: 96300, amount: 12.0, total: 1155600 },
      ],
      asks: [
        { price: 96460, amount: 1.1, total: 106106 },
        { price: 96480, amount: 3.4, total: 328032 },
        { price: 96500, amount: 6.2, total: 598300 },
        { price: 96550, amount: 9.8, total: 946190 },
        { price: 96600, amount: 14.5, total: 1400700 },
      ],
    },
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    icon: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
    currentPrice: 2840.5,
    change24h: 4.12,
    high24h: 2890.0,
    low24h: 2710.0,
    volume24h: 21540000000,
    marketCap: 341000000000,
    circulatingSupply: '120.4M ETH',
    rank: 2,
    category: 'Layer 1',
    description: 'Ethereum là nền tảng hợp đồng thông minh hàng đầu phục vụ hệ sinh thái Web3 và DeFi.',
    sparkline: [2710, 2735, 2760, 2790, 2810, 2825, 2840.5],
    orderBook: {
      bids: [
        { price: 2839.5, amount: 12.5, total: 35493.75 },
        { price: 2838.0, amount: 25.0, total: 70950.0 },
        { price: 2835.0, amount: 45.2, total: 128142.0 },
        { price: 2830.0, amount: 80.0, total: 226400.0 },
      ],
      asks: [
        { price: 2841.5, amount: 14.0, total: 39781.0 },
        { price: 2843.0, amount: 30.2, total: 85858.6 },
        { price: 2845.0, amount: 55.0, total: 156475.0 },
        { price: 2850.0, amount: 95.0, total: 270750.0 },
      ],
    },
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    icon: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
    currentPrice: 194.8,
    change24h: 6.85,
    high24h: 198.5,
    low24h: 181.2,
    volume24h: 7650000000,
    marketCap: 91500000000,
    circulatingSupply: '469.8M SOL',
    rank: 3,
    category: 'Layer 1',
    description: 'Blockchain hiệu năng cao với tốc độ xử lý hàng chục nghìn giao dịch mỗi giây và chi phí cực thấp.',
    sparkline: [181.2, 184.0, 187.5, 189.2, 192.0, 193.5, 194.8],
    orderBook: {
      bids: [
        { price: 194.5, amount: 120, total: 23340 },
        { price: 194.0, amount: 350, total: 67900 },
        { price: 193.5, amount: 620, total: 119970 },
      ],
      asks: [
        { price: 195.0, amount: 150, total: 29250 },
        { price: 195.5, amount: 410, total: 80155 },
        { price: 196.0, amount: 780, total: 152880 },
      ],
    },
  },
  {
    symbol: 'BNB',
    name: 'BNB',
    icon: 'https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png',
    currentPrice: 652.3,
    change24h: -1.15,
    high24h: 668.0,
    low24h: 645.0,
    volume24h: 1890000000,
    marketCap: 95400000000,
    circulatingSupply: '146.2M BNB',
    rank: 4,
    category: 'Infrastructure',
    description: 'Đồng coin nền tảng của hệ sinh thái BNB Chain và sàn giao dịch Binance.',
    sparkline: [665, 662, 658, 655, 650, 648, 652.3],
    orderBook: {
      bids: [
        { price: 651.8, amount: 35, total: 22813 },
        { price: 651.0, amount: 80, total: 52080 },
      ],
      asks: [
        { price: 652.8, amount: 40, total: 26112 },
        { price: 653.5, amount: 95, total: 62082.5 },
      ],
    },
  },
  {
    symbol: 'XRP',
    name: 'XRP',
    icon: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png',
    currentPrice: 2.38,
    change24h: 12.4,
    high24h: 2.52,
    low24h: 2.08,
    volume24h: 9800000000,
    marketCap: 135000000000,
    circulatingSupply: '56.9B XRP',
    rank: 5,
    category: 'Infrastructure',
    description: 'Giải pháp thanh toán tài chính xuyên biên giới tốc độ cao dành cho các tổ chức ngân hàng.',
    sparkline: [2.08, 2.15, 2.22, 2.31, 2.28, 2.35, 2.38],
    orderBook: {
      bids: [
        { price: 2.375, amount: 15000, total: 35625 },
        { price: 2.37, amount: 42000, total: 99540 },
      ],
      asks: [
        { price: 2.385, amount: 18000, total: 42930 },
        { price: 2.39, amount: 50000, total: 119500 },
      ],
    },
  },
  {
    symbol: 'ADA',
    name: 'Cardano',
    icon: 'https://assets.coingecko.com/coins/images/975/large/cardano.png',
    currentPrice: 0.82,
    change24h: 2.65,
    high24h: 0.85,
    low24h: 0.79,
    volume24h: 1250000000,
    marketCap: 29500000000,
    circulatingSupply: '35.7B ADA',
    rank: 6,
    category: 'Layer 1',
    description: 'Nền tảng blockchain bằng chứng cổ phần (Proof-of-Stake) dựa trên nghiên cứu khoa học phản biện.',
    sparkline: [0.79, 0.8, 0.81, 0.805, 0.815, 0.818, 0.82],
    orderBook: {
      bids: [
        { price: 0.818, amount: 25000, total: 20450 },
        { price: 0.815, amount: 60000, total: 48900 },
      ],
      asks: [
        { price: 0.822, amount: 30000, total: 24660 },
        { price: 0.825, amount: 75000, total: 61875 },
      ],
    },
  },
  {
    symbol: 'AVAX',
    name: 'Avalanche',
    icon: 'https://assets.coingecko.com/coins/images/12559/large/Avalanche_Circle_RedWhite_Trans.png',
    currentPrice: 32.75,
    change24h: -2.3,
    high24h: 34.2,
    low24h: 32.1,
    volume24h: 680000000,
    marketCap: 13400000000,
    circulatingSupply: '409M AVAX',
    rank: 7,
    category: 'Layer 1',
    description: 'Nền tảng hợp đồng thông minh có thể mở rộng vô hạn với kiến trúc Subnet độc đáo.',
    sparkline: [34.1, 33.8, 33.5, 33.0, 32.6, 32.4, 32.75],
    orderBook: {
      bids: [
        { price: 32.7, amount: 850, total: 27795 },
        { price: 32.65, amount: 2100, total: 68565 },
      ],
      asks: [
        { price: 32.8, amount: 920, total: 30176 },
        { price: 32.85, amount: 2400, total: 78840 },
      ],
    },
  },
  {
    symbol: 'LINK',
    name: 'Chainlink',
    icon: 'https://assets.coingecko.com/coins/images/877/large/chainlink-new-logo.png',
    currentPrice: 18.9,
    change24h: 5.4,
    high24h: 19.3,
    low24h: 17.8,
    volume24h: 720000000,
    marketCap: 11500000000,
    circulatingSupply: '608M LINK',
    rank: 8,
    category: 'Infrastructure',
    description: 'Mạng lưới Oracle phi tập trung kết nối dữ liệu thế giới thực với các hợp đồng thông minh blockchain.',
    sparkline: [17.8, 18.0, 18.25, 18.5, 18.7, 18.6, 18.9],
    orderBook: {
      bids: [{ price: 18.85, amount: 1500, total: 28275 }],
      asks: [{ price: 18.95, amount: 1800, total: 34110 }],
    },
  },
  {
    symbol: 'UNI',
    name: 'Uniswap',
    icon: 'https://assets.coingecko.com/coins/images/12504/large/uniswap-uni.png',
    currentPrice: 9.85,
    change24h: 1.75,
    high24h: 10.2,
    low24h: 9.6,
    volume24h: 380000000,
    marketCap: 5900000000,
    circulatingSupply: '600M UNI',
    rank: 9,
    category: 'DeFi',
    description: 'Giao thức tạo lập thị trường tự động (AMM) và sàn giao dịch phi tập trung (DEX) phổ biến nhất.',
    sparkline: [9.6, 9.68, 9.75, 9.8, 9.78, 9.82, 9.85],
    orderBook: {
      bids: [{ price: 9.82, amount: 2800, total: 27496 }],
      asks: [{ price: 9.88, amount: 3100, total: 30628 }],
    },
  },
  {
    symbol: 'NEAR',
    name: 'NEAR Protocol',
    icon: 'https://assets.coingecko.com/coins/images/10365/large/near.png',
    currentPrice: 5.65,
    change24h: 8.9,
    high24h: 5.85,
    low24h: 5.15,
    volume24h: 620000000,
    marketCap: 6800000000,
    circulatingSupply: '1.2B NEAR',
    rank: 10,
    category: 'AI & Big Data',
    description: 'Nền tảng blockchain User-friendly tập trung vào trải nghiệm người dùng và hệ sinh thái Trí tuệ Nhân tạo (AI).',
    sparkline: [5.15, 5.25, 5.4, 5.52, 5.48, 5.6, 5.65],
    orderBook: {
      bids: [{ price: 5.62, amount: 5000, total: 28100 }],
      asks: [{ price: 5.68, amount: 5500, total: 31240 }],
    },
  },
  {
    symbol: 'DOGE',
    name: 'Dogecoin',
    icon: 'https://assets.coingecko.com/coins/images/5/large/dogecoin.png',
    currentPrice: 0.265,
    change24h: -3.8,
    high24h: 0.282,
    low24h: 0.258,
    volume24h: 3100000000,
    marketCap: 38800000000,
    circulatingSupply: '146.8B DOGE',
    rank: 11,
    category: 'Meme',
    description: 'Đồng tiền meme phổ biến nhất thế giới được yêu thích bởi cộng đồng tiền điện tử toàn cầu.',
    sparkline: [0.28, 0.276, 0.272, 0.268, 0.262, 0.264, 0.265],
    orderBook: {
      bids: [{ price: 0.264, amount: 85000, total: 22440 }],
      asks: [{ price: 0.266, amount: 92000, total: 24472 }],
    },
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/crypto_planet');
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany();
    await Crypto.deleteMany();
    await PriceAlert.deleteMany();
    await SupportTicket.deleteMany();
    await Wallet.deleteMany();
    await Order.deleteMany();
    await PaymentTransaction.deleteMany();
    await Promotion.deleteMany();
    await SystemConfig.deleteMany();
    await SystemNotification.deleteMany();
    await ApiKey.deleteMany();
    await AuditLog.deleteMany();
    console.log('Cleared existing database collections.');

    // Seed Users
    const users = await User.create([
      {
        fullname: 'Nguyễn Văn Viewer',
        email: 'viewer@cryptoplanet.com',
        password: 'password123',
        role: 'Viewer',
        phone: '0901234567',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      },
      {
        fullname: 'Trần Thị Trader',
        email: 'trader@cryptoplanet.com',
        password: 'password123',
        role: 'Trader',
        phone: '0912345678',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
        twoFactorEnabled: true,
      },
      {
        fullname: 'Quản Trị Viên Admin',
        email: 'admin@cryptoplanet.com',
        password: 'adminpassword',
        role: 'Admin',
        phone: '0988888888',
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
      },
    ]);
    console.log(`✅ Seeded ${users.length} Users (Viewer, Trader, Admin)`);

    const viewerUser = users[0];
    const traderUser = users[1];

    // Seed Cryptos
    const cryptos = await Crypto.insertMany(seedCryptos);
    console.log(`✅ Seeded ${cryptos.length} Cryptocurrencies`);

    // Seed Wallets
    await Wallet.create([
      {
        user: traderUser._id,
        usdtBalance: 65420.5,
        assets: [
          { symbol: 'BTC', name: 'Bitcoin', amount: 0.85, averageBuyPrice: 91500 },
          { symbol: 'ETH', name: 'Ethereum', amount: 5.5, averageBuyPrice: 2600 },
          { symbol: 'SOL', name: 'Solana', amount: 42, averageBuyPrice: 172 },
          { symbol: 'LINK', name: 'Chainlink', amount: 150, averageBuyPrice: 16.5 },
        ],
      },
      {
        user: viewerUser._id,
        usdtBalance: 10000,
        assets: [],
      },
    ]);
    console.log('✅ Seeded Wallets for Trader and Viewer');

    // Seed Orders for Trader
    await Order.create([
      {
        orderCode: 'ORD-892101',
        user: traderUser._id,
        type: 'BUY',
        orderType: 'MARKET',
        pair: 'BTC/USDT',
        amount: 0.35,
        price: 94200,
        total: 32970,
        fee: 32.97,
        status: 'COMPLETED',
      },
      {
        orderCode: 'ORD-892102',
        user: traderUser._id,
        type: 'BUY',
        orderType: 'MARKET',
        pair: 'ETH/USDT',
        amount: 3.0,
        price: 2750,
        total: 8250,
        fee: 8.25,
        status: 'COMPLETED',
      },
      {
        orderCode: 'ORD-892103',
        user: traderUser._id,
        type: 'SELL',
        orderType: 'MARKET',
        pair: 'SOL/USDT',
        amount: 15,
        price: 192.5,
        total: 2887.5,
        fee: 2.88,
        status: 'COMPLETED',
      },
      {
        orderCode: 'SWP-410291',
        user: traderUser._id,
        type: 'SWAP',
        orderType: 'MARKET',
        pair: 'SOL/ETH',
        fromSymbol: 'SOL',
        toSymbol: 'ETH',
        amount: 10,
        price: 194.8 / 2840.5,
        total: 1948,
        fee: 0.97,
        status: 'COMPLETED',
      },
      {
        orderCode: 'ORD-892104',
        user: traderUser._id,
        type: 'BUY',
        orderType: 'LIMIT',
        pair: 'BTC/USDT',
        amount: 0.5,
        price: 91000,
        total: 45500,
        fee: 45.5,
        status: 'PENDING',
      },
    ]);
    console.log('✅ Seeded Orders for Trader');

    // Seed Payment Transactions for Trader
    await PaymentTransaction.create([
      {
        txCode: 'DEP-781920',
        user: traderUser._id,
        type: 'DEPOSIT',
        method: 'BANK_TRANSFER',
        amount: 50000,
        fee: 0,
        netAmount: 50000,
        bankName: 'Vietcombank',
        accountNumber: '0071001234567',
        status: 'SUCCESS',
      },
      {
        txCode: 'DEP-781921',
        user: traderUser._id,
        type: 'DEPOSIT',
        method: 'CRYPTO_TRANSFER',
        amount: 25000,
        fee: 0,
        netAmount: 25000,
        cryptoAddress: 'TXnP9...q8k2K (TRC20)',
        network: 'TRC20',
        status: 'SUCCESS',
      },
      {
        txCode: 'WTH-331092',
        user: traderUser._id,
        type: 'WITHDRAW',
        method: 'BANK_TRANSFER',
        amount: 8000,
        fee: 0.5,
        netAmount: 7999.5,
        bankName: 'Techcombank',
        accountNumber: '1903456789012',
        accountHolder: 'TRAN THI TRADER',
        status: 'SUCCESS',
      },
    ]);
    console.log('✅ Seeded Payment Transactions for Trader');

    // Seed Promotions
    await Promotion.create([
      {
        title: 'Mã Giảm 50% Phí Giao Dịch Spot',
        description: 'Áp dụng giảm 50% phí giao dịch cho tất cả các cặp tiền điện tử trong 30 ngày.',
        code: 'FEE50VIP',
        category: 'FEE_DISCOUNT',
        discountPercent: 50,
        rewardAmount: 0,
        expiryDate: new Date(Date.now() + 30 * 24 * 3600 * 1000),
      },
      {
        title: 'Thưởng Chào Mừng Trader Mới 100 USDT',
        description: 'Tặng ngay 100 USDT vào ví giao dịch khi hoàn tất xác minh tài khoản.',
        code: 'WELCOME100',
        category: 'DEPOSIT_BONUS',
        rewardAmount: 100,
        rewardSymbol: 'USDT',
        expiryDate: new Date(Date.now() + 60 * 24 * 3600 * 1000),
      },
      {
        title: 'Airdrop Tri Ân 0.1 SOL Miễn Phí',
        description: 'Nhận airdrop 0.1 SOL dành cho tài khoản thực hiện giao dịch đầu tiên.',
        code: 'AIRDROP2026',
        category: 'AIRDROP',
        rewardAmount: 0.1,
        rewardSymbol: 'SOL',
        expiryDate: new Date(Date.now() + 45 * 24 * 3600 * 1000),
      },
      {
        title: 'Vòng Quay May Mắn Mỗi Ngày (Lucky Wheel)',
        description: 'Mỗi ngày nhận 1 lượt quay miễn phí trúng thưởng lên tới 100 USDT hoặc 0.001 BTC.',
        code: 'DAILYSPIN',
        category: 'LUCKY_SPIN',
        rewardAmount: 0,
        expiryDate: new Date(Date.now() + 365 * 24 * 3600 * 1000),
      },
    ]);
    console.log('✅ Seeded Promotions');

    // Seed Price Alerts for Viewer
    await PriceAlert.create([
      {
        user: viewerUser._id,
        cryptoSymbol: 'BTC',
        cryptoName: 'Bitcoin',
        targetPrice: 100000,
        condition: 'ABOVE',
        note: 'Cảnh báo khi Bitcoin vượt mốc 100,000 USD lịch sử',
        status: 'ACTIVE',
      },
      {
        user: viewerUser._id,
        cryptoSymbol: 'ETH',
        cryptoName: 'Ethereum',
        targetPrice: 3000,
        condition: 'ABOVE',
        note: 'Cảnh báo mua lướt sóng ETH khi vượt 3,000 USD',
        status: 'ACTIVE',
      },
      {
        user: viewerUser._id,
        cryptoSymbol: 'SOL',
        cryptoName: 'Solana',
        targetPrice: 180,
        condition: 'BELOW',
        note: 'Cảnh báo bắt đáy SOL nếu rớt xuống dưới 180 USD',
        status: 'ACTIVE',
      },
    ]);
    console.log('✅ Seeded Price Alerts for Viewer');

    // Seed Support Tickets
    await SupportTicket.create([
      {
        ticketCode: 'TK-2026-1089',
        user: viewerUser._id,
        userName: viewerUser.fullname,
        userEmail: viewerUser.email,
        subject: 'Thắc mắc về chỉ số RSI trên biểu đồ phân tích kỹ thuật',
        category: 'DATA_ANALYSIS',
        priority: 'MEDIUM',
        description: 'Tôi muốn tìm hiểu thêm về cách tính chỉ số RSI trên trang biểu đồ và chu kỳ nến áp dụng hiện tại là bao nhiêu?',
        status: 'RESOLVED',
        responses: [
          {
            sender: 'Hệ thống Crypto Planet',
            senderRole: 'Support',
            message: 'Yêu cầu của bạn đã được tiếp nhận. Đội ngũ chuyên viên kỹ thuật sẽ phản hồi trong vòng 2-4 giờ làm việc.',
            createdAt: new Date(Date.now() - 24 * 3600 * 1000),
          },
          {
            sender: 'Chuyên viên Hỗ trợ Phân tích',
            senderRole: 'Support',
            message: 'Chào bạn, chỉ số RSI (Relative Strength Index) trên hệ thống được tính dựa trên chu kỳ 14 nến mặc định của khung thời gian bạn đang chọn.',
            createdAt: new Date(Date.now() - 20 * 3600 * 1000),
          },
        ],
      },
      {
        ticketCode: 'TK-2026-8832',
        user: traderUser._id,
        userName: traderUser.fullname,
        userEmail: traderUser.email,
        subject: 'Hỗ trợ nâng hạn mức rút tiền hàng ngày qua ngân hàng',
        category: 'ACCOUNT',
        priority: 'HIGH',
        description: 'Tôi muốn nâng hạn mức rút tiền từ 50,000 USDT lên 200,000 USDT mỗi ngày để phục vụ khối lượng giao dịch lớn.',
        status: 'PROCESSING',
        responses: [
          {
            sender: 'Hệ thống Crypto Planet',
            senderRole: 'Support',
            message: 'Yêu cầu nâng hạn mức của Trader VIP đã được chuyển đến bộ phận Kiểm soát Rủi ro & Thanh toán.',
            createdAt: new Date(Date.now() - 3 * 3600 * 1000),
          },
        ],
      },
    ]);
    console.log('✅ Seeded Support Tickets');

    // Seed System Config
    await SystemConfig.create({
      spotMakerFee: 0.001,
      spotTakerFee: 0.001,
      swapFee: 0.0005,
      withdrawFeeUsdt: 0.5,
      maintenanceMode: false,
      maintenanceMessage: 'Hệ thống Crypto Planet đang bảo trì nâng cấp định kỳ.',
      allowRegistration: true,
      require2FAForWithdraw: true,
      hotWalletReserveRatio: 85,
    });
    console.log('✅ Seeded System Configuration');

    // Seed System Notifications
    await SystemNotification.create([
      {
        title: '🌟 Chào mừng ra mắt phiên bản Sàn Giao Dịch Crypto Planet 2026',
        message: 'Trải nghiệm giao dịch Spot không độ trễ, hoàn tiền 50% phí giao dịch cho tất cả người dùng trong tuần đầu tiên.',
        type: 'INFO',
        targetRole: 'ALL',
        createdBy: 'Ban Quản Trị Hệ Thống',
      },
      {
        title: '⚠️ Lịch bảo trì định kỳ nâng cấp máy chủ khớp lệnh',
        message: 'Hệ thống sẽ tiến hành bảo trì tối ưu hóa cơ sở dữ liệu vào lúc 02:00 AM - 02:30 AM Chủ Nhật tuần này.',
        type: 'MAINTENANCE',
        targetRole: 'ALL',
        createdBy: 'Admin Hệ Thống',
      },
    ]);
    console.log('✅ Seeded System Notifications');

    // Seed API Keys
    await ApiKey.create([
      {
        keyName: 'TradingBot_Alpha_VIP',
        publicKey: 'cp_live_bot98721389472198',
        secretKey: 'cp_sec_98721389472198_bot_secret_xyz',
        permissions: ['READ', 'TRADE'],
        rateLimitPerMin: 1200,
        status: 'ACTIVE',
      },
      {
        keyName: 'Portfolio_Analytics_Connector',
        publicKey: 'cp_live_analytics_3948291',
        secretKey: 'cp_sec_analytics_3948291_secret_abc',
        permissions: ['READ'],
        rateLimitPerMin: 600,
        status: 'ACTIVE',
      },
    ]);
    console.log('✅ Seeded API Keys');

    // Seed Audit Logs
    await AuditLog.create([
      {
        action: 'UPDATE_SYSTEM_CONFIG',
        adminEmail: 'admin@cryptoplanet.com',
        target: 'Biểu phí giao dịch',
        details: 'Cập nhật phí Swap về 0.05%',
        ipAddress: '127.0.0.1',
      },
      {
        action: 'APPROVE_PAYMENT',
        adminEmail: 'admin@cryptoplanet.com',
        target: 'DEP-781920',
        details: 'Phê duyệt nạp 50,000 USDT qua Vietcombank',
        ipAddress: '127.0.0.1',
      },
    ]);
    console.log('✅ Seeded Audit Logs');

    console.log('🎉 Seed Data completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedDB();
