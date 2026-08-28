require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');

const User = require('../models/User');
const Course = require('../models/Course');
const Lesson = require('../models/Lesson');
const Enrollment = require('../models/Enrollment');
const Review = require('../models/Review');
const Discount = require('../models/Discount');
const Promotion = require('../models/Promotion');
const Gift = require('../models/Gift');
const Order = require('../models/Order');
const Notification = require('../models/Notification');

const seed = async () => {
  try {
    await connectDB();
    
    // Clear all collections
    await Promise.all([
      User.deleteMany({}),
      Course.deleteMany({}),
      Lesson.deleteMany({}),
      Enrollment.deleteMany({}),
      Review.deleteMany({}),
      Discount.deleteMany({}),
      Promotion.deleteMany({}),
      Gift.deleteMany({}),
      Order.deleteMany({}),
      Notification.deleteMany({}),
    ]);
    console.log('Cleared all collections');

    // Create users
    const admin = await User.create({
      name: 'Admin Edupress',
      email: 'admin@edupress.com',
      password: 'admin123',
      role: 'admin',
      phone: '0900000001',
    });

    const provider1 = await User.create({
      name: 'Nguyễn Văn A',
      email: 'provider1@edupress.com',
      password: 'provider123',
      role: 'provider',
      phone: '0900000002',
    });

    const provider2 = await User.create({
      name: 'Trần Thị B',
      email: 'provider2@edupress.com',
      password: 'provider123',
      role: 'provider',
      phone: '0900000003',
    });

    const customer1 = await User.create({
      name: 'Lê Văn C',
      email: 'customer1@edupress.com',
      password: 'customer123',
      role: 'customer',
      phone: '0900000004',
    });

    const customer2 = await User.create({
      name: 'Phạm Thị D',
      email: 'customer2@edupress.com',
      password: 'customer123',
      role: 'customer',
      phone: '0900000005',
    });

    const customer3 = await User.create({
      name: 'Hoàng Văn E',
      email: 'customer3@edupress.com',
      password: 'customer123',
      role: 'customer',
    });

    console.log('Created users');

    // Create courses
    const courses = await Course.create([
      {
        title: 'React.js Từ Zero Đến Hero',
        description: 'Khoá học React.js toàn diện từ cơ bản đến nâng cao. Bạn sẽ học hooks, context, routing, state management và xây dựng dự án thực tế.',
        objectives: ['Hiểu React fundamentals', 'Sử dụng Hooks thành thạo', 'Xây dựng SPA hoàn chỉnh', 'State management với Context/Redux'],
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
        price: 599000,
        category: 'Lập trình Web',
        provider: provider1._id,
        status: 'approved',
        totalStudents: 156,
        averageRating: 4.7,
        totalReviews: 42,
      },
      {
        title: 'Node.js & Express Backend Mastery',
        description: 'Xây dựng RESTful API chuyên nghiệp với Node.js, Express, và MongoDB. Authentication, authorization, file upload, và deployment.',
        objectives: ['Xây dựng REST API', 'Authentication với JWT', 'Database design với MongoDB', 'Deploy lên production'],
        thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800',
        price: 699000,
        category: 'Lập trình Web',
        provider: provider1._id,
        status: 'approved',
        totalStudents: 98,
        averageRating: 4.5,
        totalReviews: 28,
      },
      {
        title: 'Python Cho Người Mới Bắt Đầu',
        description: 'Học Python từ con số 0. Khoá học phù hợp cho người chưa biết gì về lập trình, bao gồm các bài tập thực hành.',
        objectives: ['Hiểu cú pháp Python', 'Lập trình hướng đối tượng', 'Xử lý file và dữ liệu', 'Xây dựng mini projects'],
        thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800',
        price: 0,
        category: 'Lập trình',
        provider: provider2._id,
        status: 'approved',
        totalStudents: 320,
        averageRating: 4.8,
        totalReviews: 89,
      },
      {
        title: 'UI/UX Design với Figma',
        description: 'Thiết kế giao diện người dùng chuyên nghiệp với Figma. Từ wireframe đến prototype hoàn chỉnh.',
        objectives: ['Sử dụng Figma thành thạo', 'Design System', 'Prototyping', 'User Research basics'],
        thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
        price: 449000,
        category: 'Thiết kế',
        provider: provider2._id,
        status: 'approved',
        totalStudents: 87,
        averageRating: 4.6,
        totalReviews: 23,
      },
      {
        title: 'Data Science với Python',
        description: 'Phân tích dữ liệu, Machine Learning cơ bản với Python, Pandas, NumPy, Matplotlib và Scikit-learn.',
        objectives: ['Phân tích dữ liệu với Pandas', 'Trực quan hóa dữ liệu', 'Machine Learning cơ bản', 'Xây dựng ML models'],
        thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
        price: 899000,
        category: 'Data Science',
        provider: provider1._id,
        status: 'approved',
        totalStudents: 65,
        averageRating: 4.4,
        totalReviews: 18,
      },
      {
        title: 'Flutter Mobile App Development',
        description: 'Xây dựng ứng dụng mobile cross-platform với Flutter và Dart. Tạo app chạy trên cả iOS và Android.',
        objectives: ['Dart programming', 'Flutter widgets', 'State management', 'Firebase integration'],
        thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
        price: 799000,
        category: 'Mobile',
        provider: provider2._id,
        status: 'approved',
        totalStudents: 43,
        averageRating: 4.3,
        totalReviews: 12,
      },
      {
        title: 'DevOps & CI/CD Pipeline',
        description: 'Docker, Kubernetes, GitHub Actions, AWS. Tự động hóa quy trình phát triển và triển khai phần mềm.',
        objectives: ['Docker containerization', 'Kubernetes orchestration', 'CI/CD với GitHub Actions', 'AWS basics'],
        thumbnail: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800',
        price: 999000,
        category: 'DevOps',
        provider: provider1._id,
        status: 'pending',
        totalStudents: 0,
      },
      {
        title: 'English for IT Professionals',
        description: 'Tiếng Anh chuyên ngành IT. Giao tiếp, viết email, đọc tài liệu kỹ thuật bằng tiếng Anh.',
        objectives: ['Technical vocabulary', 'Email writing', 'Meeting communication', 'Documentation reading'],
        thumbnail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800',
        price: 299000,
        category: 'Ngoại ngữ',
        provider: provider2._id,
        status: 'approved',
        totalStudents: 210,
        averageRating: 4.2,
        totalReviews: 56,
      },
    ]);
    console.log('Created courses');

    // Create comprehensive lessons and documents for ALL courses
    const lessonData = [];
    const courseLessonsMap = {
      // Course 0: React.js
      0: [
        { title: 'Giới thiệu về React.js & Virtual DOM', videoUrl: 'https://www.youtube.com/embed/SqcY0GlETPk', duration: 15, docName: 'React_Slide_Intro.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'JSX & Component Trong React', videoUrl: 'https://www.youtube.com/embed/bMknfKXIFA8', duration: 25, docName: 'JSX_Cheatsheet.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'State & Props trong Functional Component', videoUrl: 'https://www.youtube.com/embed/35lXWvCuM8o', duration: 30, docName: 'State_Props_Guide.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'React Hooks: useState & useEffect sâu rộng', videoUrl: 'https://www.youtube.com/embed/00lxm_do68k', duration: 40, docName: 'Hooks_Reference.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Xây dựng Dự án TodoApp Thực tế', videoUrl: 'https://www.youtube.com/embed/Rh3tobg7hEo', duration: 45, docName: 'Project_SourceCode.zip', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      ],
      // Course 1: Node.js & Express
      1: [
        { title: 'Tổng quan Node.js Architecture & Event Loop', videoUrl: 'https://www.youtube.com/embed/TlB_eWDSMt4', duration: 20, docName: 'NodeJS_EventLoop_Diagram.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Khởi tạo Express Server & Middleware', videoUrl: 'https://www.youtube.com/embed/L72fhGm1tfE', duration: 35, docName: 'Express_Middleware_Guide.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Kết nối MongoDB & Thao tác với Mongoose', videoUrl: 'https://www.youtube.com/embed/_7UQPve9970', duration: 40, docName: 'Mongoose_Schema_Design.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Xác thực Người dùng với JWT & bcrypt', videoUrl: 'https://www.youtube.com/embed/mbsmsi7l3r4', duration: 45, docName: 'JWT_Security_BestPractices.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Deploy Backend Server lên Vercel/Render', videoUrl: 'https://www.youtube.com/embed/l134cBAJCuc', duration: 30, docName: 'Deployment_Steps.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      ],
      // Course 2: Python Cho Người Mới Bắt Đầu
      2: [
        { title: 'Cài đặt Python & PyCharm/VS Code', videoUrl: 'https://www.youtube.com/embed/kqtD5dpn9C8', duration: 15, docName: 'Python_Setup_Instruction.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Biến, Kiểu Dữ Liệu & Toán Tử Trong Python', videoUrl: 'https://www.youtube.com/embed/vLqTf2b6GZw', duration: 25, docName: 'Python_DataTypes.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Cấu trúc Đọc/Ghi File & Hàm (Functions)', videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw', duration: 30, docName: 'Python_Functions.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Lập Trình Hướng Đối Tượng (OOP) Cơ Bản', videoUrl: 'https://www.youtube.com/embed/JeznW_7DlB0', duration: 40, docName: 'Python_OOP_Guide.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      ],
      // Course 3: UI/UX Design với Figma
      3: [
        { title: 'Giới thiệu Giao diện & Tools trong Figma', videoUrl: 'https://www.youtube.com/embed/c9Wg6Cb_YlU', duration: 20, docName: 'Figma_Shortcuts.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Nguyên lý Màu sắc & Typography trong UI', videoUrl: 'https://www.youtube.com/embed/3Q37Xv-xOtw', duration: 30, docName: 'Design_System_Principles.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Auto Layout & Component trong Figma', videoUrl: 'https://www.youtube.com/embed/Tya9M73dMVo', duration: 35, docName: 'AutoLayout_Mastery.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Tạo Interactive Prototype & Hoạt Ảnh', videoUrl: 'https://www.youtube.com/embed/4y8-W0e4q6M', duration: 40, docName: 'Prototype_Guide.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      ],
      // Course 4: Data Science với Python
      4: [
        { title: 'Tổng quan Data Science & Cài Jupyter Notebook', videoUrl: 'https://www.youtube.com/embed/ua-CiDNNj3U', duration: 20, docName: 'Jupyter_Guide.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Xử lý Dữ liệu Mảng đa chiều với NumPy', videoUrl: 'https://www.youtube.com/embed/QUT1VHiLmmI', duration: 30, docName: 'NumPy_Cheatsheet.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Phân tích & Làm sạch Dữ liệu với Pandas', videoUrl: 'https://www.youtube.com/embed/vmEHCJofslg', duration: 40, docName: 'Pandas_DataFrame_Handbook.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Trực quan hóa Dữ liệu bằng Matplotlib & Seaborn', videoUrl: 'https://www.youtube.com/embed/a9UrKTVEeZA', duration: 35, docName: 'Data_Visualization_Chart_Guide.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      ],
      // Course 5: Flutter Mobile App
      5: [
        { title: 'Cài đặt Flutter SDK & Khởi tạo App Đầu Tiên', videoUrl: 'https://www.youtube.com/embed/1gDhl4leEzA', duration: 25, docName: 'Flutter_Installation_Guide.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Thành thạo StatelessWidget & StatefulWidget', videoUrl: 'https://www.youtube.com/embed/pTJJ-a65kM0', duration: 30, docName: 'Flutter_Widgets_Catalog.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Xây dựng Giao diện App E-Commerce', videoUrl: 'https://www.youtube.com/embed/VPvVD8t02U8', duration: 45, docName: 'UI_Layout_Code.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      ],
      // Course 6: DevOps & CI/CD Pipeline
      6: [
        { title: 'Tổng quan DevOps & Kiến trúc Docker', videoUrl: 'https://www.youtube.com/embed/3c-iBn73dDE', duration: 25, docName: 'Docker_Fundamentals.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Viết Dockerfile & Docker Compose', videoUrl: 'https://www.youtube.com/embed/HG6yLv16b-4', duration: 35, docName: 'Docker_Compose_Guide.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Xây dựng CI/CD Pipeline với GitHub Actions', videoUrl: 'https://www.youtube.com/embed/R8_veQiYBjU', duration: 40, docName: 'Github_Actions_Workflow.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      ],
      // Course 7: English for IT Professionals
      7: [
        { title: 'Từ vựng Tiếng Anh Chuyên ngành Phần Mềm', videoUrl: 'https://www.youtube.com/embed/e_04ZrNkyTo', duration: 20, docName: 'IT_Vocab_List.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Kỹ năng Viết Email & Báo cáo Tiến độ', videoUrl: 'https://www.youtube.com/embed/4Z9MRd6n0qE', duration: 30, docName: 'Email_Templates_for_Devs.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
        { title: 'Giao tiếp Tiếng Anh trong Buổi Daily Standup', videoUrl: 'https://www.youtube.com/embed/g8fH8_s4Nq4', duration: 25, docName: 'Agile_Meeting_Phrases.pdf', docUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      ]
    };

    courses.forEach((c, index) => {
      const lessonsForCourse = courseLessonsMap[index] || [];
      lessonsForCourse.forEach((l, j) => {
        lessonData.push({
          course: c._id,
          title: `Bài ${j + 1}: ${l.title}`,
          description: `Bài học chi tiết về ${l.title}. Cung cấp kiến thức lý thuyết chuyên sâu cùng tài liệu thực hành đính kèm.`,
          videoUrl: l.videoUrl,
          order: j + 1,
          duration: l.duration,
          documents: [
            { name: l.docName, url: l.docUrl }
          ]
        });
      });
    });

    await Lesson.create(lessonData);
    console.log('Created lessons & documents for all courses');

    // Create enrollments
    const enrollments = await Enrollment.create([
      { user: customer1._id, course: courses[0]._id, progress: 60 },
      { user: customer1._id, course: courses[2]._id, progress: 100, status: 'completed' },
      { user: customer2._id, course: courses[0]._id, progress: 30 },
      { user: customer2._id, course: courses[1]._id, progress: 10 },
      { user: customer2._id, course: courses[3]._id, progress: 0 },
      { user: customer3._id, course: courses[2]._id, progress: 45 },
    ]);
    console.log('Created enrollments');

    // Create orders
    await Order.create([
      { user: customer1._id, course: courses[0]._id, originalPrice: 599000, finalPrice: 599000, paymentStatus: 'completed' },
      { user: customer1._id, course: courses[2]._id, originalPrice: 0, finalPrice: 0, paymentStatus: 'completed' },
      { user: customer2._id, course: courses[0]._id, originalPrice: 599000, finalPrice: 479200, discountCode: 'SALE20', paymentStatus: 'completed' },
      { user: customer2._id, course: courses[1]._id, originalPrice: 699000, finalPrice: 699000, paymentStatus: 'completed' },
      { user: customer2._id, course: courses[3]._id, originalPrice: 449000, finalPrice: 449000, paymentStatus: 'completed' },
      { user: customer3._id, course: courses[2]._id, originalPrice: 0, finalPrice: 0, paymentStatus: 'completed' },
    ]);
    console.log('Created orders');

    // Create reviews
    await Review.create([
      { user: customer1._id, course: courses[0]._id, rating: 5, comment: 'Khoá học rất hay, giảng viên nhiệt tình!' },
      { user: customer1._id, course: courses[2]._id, rating: 5, comment: 'Miễn phí mà chất lượng tuyệt vời!' },
      { user: customer2._id, course: courses[0]._id, rating: 4, comment: 'Nội dung tốt, cần thêm bài tập thực hành.' },
      { user: customer2._id, course: courses[1]._id, rating: 5, comment: 'Backend mastery thực sự, rất đáng tiền.' },
      { user: customer3._id, course: courses[2]._id, rating: 4, comment: 'Phù hợp cho người mới, dễ hiểu.' },
    ]);
    console.log('Created reviews');

    // Create discounts
    await Discount.create([
      { code: 'SALE20', provider: provider1._id, type: 'percentage', value: 20, maxUses: 50, usedCount: 1, expiresAt: new Date('2027-12-31') },
      { code: 'NEWUSER', provider: provider1._id, type: 'fixed', value: 100000, maxUses: 100, expiresAt: new Date('2027-06-30') },
      { code: 'FIGMA50', provider: provider2._id, course: courses[3]._id, type: 'percentage', value: 50, maxUses: 20, expiresAt: new Date('2027-03-31') },
    ]);
    console.log('Created discounts');

    // Create promotions
    await Promotion.create([
      {
        title: 'Khuyến mãi mùa hè 2027',
        description: 'Giảm 30% tất cả khoá học lập trình web trong tháng 6-8',
        provider: provider1._id,
        type: 'time_based',
        discountPercentage: 30,
        startDate: new Date('2027-06-01'),
        endDate: new Date('2027-08-31'),
        courses: [courses[0]._id, courses[1]._id],
      },
      {
        title: 'Ưu đãi 100 học viên đầu tiên',
        description: 'Giảm 25% cho 100 học viên đầu tiên đăng ký khoá Data Science',
        provider: provider1._id,
        type: 'enrollment_based',
        discountPercentage: 25,
        startDate: new Date('2026-01-01'),
        endDate: new Date('2027-12-31'),
        minEnrollments: 100,
        courses: [courses[4]._id],
      },
    ]);
    console.log('Created promotions');

    // Create gifts
    await Gift.create([
      { name: 'Ebook React Advanced Patterns', description: 'Sách điện tử React nâng cao', provider: provider1._id, course: courses[0]._id, quantity: 50, remaining: 48 },
      { name: 'Chứng chỉ hoàn thành', description: 'Chứng chỉ khi hoàn thành khoá học', provider: provider2._id, course: courses[2]._id, quantity: 1000, remaining: 995 },
    ]);
    console.log('Created gifts');

    // Create notifications
    await Notification.create([
      { recipient: customer1._id, title: 'Chào mừng!', message: 'Chào mừng bạn đến với Edupress. Khám phá hàng trăm khoá học chất lượng!', type: 'system' },
      { recipient: customer1._id, title: 'Khoá học mới', message: 'Khoá học DevOps & CI/CD Pipeline vừa được đăng tải.', type: 'course' },
      { recipient: customer2._id, title: 'Ưu đãi đặc biệt', message: 'Giảm 30% tất cả khoá học lập trình web!', type: 'promotion' },
    ]);
    console.log('Created notifications');

    console.log('\n✅ Seed completed successfully!');
    console.log('\n📋 Test accounts:');
    console.log('  Admin:    admin@edupress.com / admin123');
    console.log('  Provider: provider1@edupress.com / provider123');
    console.log('  Provider: provider2@edupress.com / provider123');
    console.log('  Customer: customer1@edupress.com / customer123');
    console.log('  Customer: customer2@edupress.com / customer123');
    console.log('  Customer: customer3@edupress.com / customer123');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seed();
