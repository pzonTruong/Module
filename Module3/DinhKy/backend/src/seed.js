const connectDB = require('./config/db');
const User = require('./models/User');
const TeacherPosition = require('./models/TeacherPosition');
const Teacher = require('./models/Teacher');

const seedData = async () => {
  try {
    await connectDB();

    console.log('Checking existing data...');
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log('Database already has data. Skipping seed.');
      return;
    }

    console.log('Seeding initial data...');

    // Seed Positions
    const pos1 = await TeacherPosition.create({
      name: 'Giảng viên chính',
      code: 'POS_GV_CHINH',
      des: 'Giảng viên giảng dạy chính các lớp Fullstack',
      isActive: true
    });

    const pos2 = await TeacherPosition.create({
      name: 'Trợ giảng',
      code: 'POS_TRO_GIANG',
      des: 'Hỗ trợ giải đáp thắc mắc và chấm bài cho học viên',
      isActive: true
    });

    const pos3 = await TeacherPosition.create({
      name: 'Trưởng bộ môn Web',
      code: 'POS_TRUONG_BM',
      des: 'Quản lý chương trình đào tạo và chất lượng giảng dạy',
      isActive: true
    });

    // Seed Users & Teachers
    const sampleTeachers = [
      {
        name: 'Trần Văn Khoa',
        email: 'khoa.tran@example.com',
        phoneNumber: '0912345678',
        address: 'Hà Nội',
        identity: '001095012345',
        dob: new Date('1992-05-15'),
        code: '1029384756',
        startDate: new Date('2021-01-10'),
        endDate: new Date('2026-12-31'),
        positions: [pos1._id, pos3._id],
        degrees: [
          { type: 'Thạc sĩ', school: 'Đại học Bách Khoa Hà Nội', major: 'Khoa học Máy tính', year: 2017, isGraduated: true }
        ]
      },
      {
        name: 'Nguyễn Thị Minh',
        email: 'minh.nguyen@example.com',
        phoneNumber: '0987654321',
        address: 'TP. Hồ Chí Minh',
        identity: '079194098765',
        dob: new Date('1995-08-20'),
        code: '5647382910',
        startDate: new Date('2022-03-01'),
        positions: [pos1._id],
        degrees: [
          { type: 'Cử nhân', school: 'Đại học Công nghệ thông tin - ĐHQG HCM', major: 'Kỹ thuật Phần mềm', year: 2018, isGraduated: true }
        ]
      },
      {
        name: 'Lê Hoàng Nam',
        email: 'nam.le@example.com',
        phoneNumber: '0933221100',
        address: 'Đà Nẵng',
        identity: '048096112233',
        dob: new Date('1998-11-04'),
        code: '9876543210',
        startDate: new Date('2023-06-15'),
        positions: [pos2._id],
        degrees: [
          { type: 'Cử nhân', school: 'Đại học Sư phạm Kỹ thuật', major: 'Hệ thống thông tin', year: 2021, isGraduated: true }
        ]
      }
    ];

    for (const t of sampleTeachers) {
      const u = await User.create({
        name: t.name,
        email: t.email,
        phoneNumber: t.phoneNumber,
        address: t.address,
        identity: t.identity,
        dob: t.dob,
        role: 'TEACHER'
      });

      await Teacher.create({
        userId: u._id,
        code: t.code,
        isActive: true,
        startDate: t.startDate,
        endDate: t.endDate,
        teacherPositions: t.positions,
        degrees: t.degrees
      });
    }

    console.log('Seed completed successfully!');
  } catch (err) {
    console.error('Error during seed:', err);
  }
};

if (require.main === module) {
  seedData().then(() => process.exit(0));
} else {
  module.exports = seedData;
}
