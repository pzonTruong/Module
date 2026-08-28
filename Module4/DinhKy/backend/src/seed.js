const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const TeacherPosition = require('./models/TeacherPosition');
const Teacher = require('./models/Teacher');

const seedData = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await User.deleteMany({});
    await TeacherPosition.deleteMany({});
    await Teacher.deleteMany({});

    console.log('Seeding positions...');
    const positions = await TeacherPosition.create([
      { name: 'Giảng viên chính', code: 'POS01', des: 'Giảng dạy các môn học chuyên ngành', isActive: true },
      { name: 'Trưởng bộ môn', code: 'POS02', des: 'Quản lý chuyên môn bộ môn', isActive: true },
      { name: 'Trợ giảng', code: 'POS03', des: 'Hỗ trợ công tác giảng dạy và thực hành', isActive: true },
      { name: 'Giáo viên chủ nhiệm', code: 'POS04', des: 'Quản lý theo dõi lớp học', isActive: true },
    ]);

    console.log('Seeding users and teachers...');
    const sampleTeachersData = [
      {
        name: 'Nguyễn Văn An',
        email: 'an.nguyen@edu.vn',
        phoneNumber: '0987654321',
        address: '123 Nguyễn Trãi, Hà Nội',
        identity: '001095012345',
        dob: new Date('1988-05-15'),
        code: '1849204812',
        startDate: new Date('2020-09-01'),
        positions: [positions[0]._id, positions[1]._id],
        degrees: [
          { type: 'Cử nhân', school: 'Đại học Bách Khoa', major: 'Công nghệ thông tin', year: 2010, isGraduated: true },
          { type: 'Thạc sĩ', school: 'Đại học Quốc gia', major: 'Khoa học máy tính', year: 2014, isGraduated: true },
        ],
      },
      {
        name: 'Trần Thị Bình',
        email: 'binh.tran@edu.vn',
        phoneNumber: '0912345678',
        address: '456 Lê Lợi, TP. Hồ Chí Minh',
        identity: '079192087654',
        dob: new Date('1992-11-20'),
        code: '9284710392',
        startDate: new Date('2021-03-15'),
        positions: [positions[2]._id],
        degrees: [
          { type: 'Cử nhân', school: 'Đại học Sư Phạm', major: 'Sư phạm Tin học', year: 2014, isGraduated: true },
        ],
      },
      {
        name: 'Lê Hoàng Cường',
        email: 'cuong.le@edu.vn',
        phoneNumber: '0905123123',
        address: '789 Trần Hưng Đạo, Đà Nẵng',
        identity: '048090001122',
        dob: new Date('1985-02-10'),
        code: '5829104839',
        startDate: new Date('2018-08-01'),
        positions: [positions[0]._id, positions[3]._id],
        degrees: [
          { type: 'Cử nhân', school: 'Đại học Khoa học Tự nhiên', major: 'Toán tin', year: 2007, isGraduated: true },
          { type: 'Tiến sĩ', school: 'Đại học Tổng hợp Tokyo', major: 'Trí tuệ nhân tạo', year: 2013, isGraduated: true },
        ],
      },
    ];

    for (const data of sampleTeachersData) {
      const user = await User.create({
        name: data.name,
        email: data.email,
        phoneNumber: data.phoneNumber,
        address: data.address,
        identity: data.identity,
        dob: data.dob,
        role: 'TEACHER',
      });

      await Teacher.create({
        userId: user._id,
        code: data.code,
        isActive: true,
        startDate: data.startDate,
        teacherPositions: data.positions,
        degrees: data.degrees,
      });
    }

    console.log('Seed data successfully created!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
