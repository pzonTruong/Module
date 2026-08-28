# EduPress — Hệ thống Website Học Online (Đồ Án Cuối Kỳ)

Hệ thống Website học trực tuyến EduPress kết nối Học viên (Customer), Nhà cung cấp khoá học (Course Provider) và Quản trị viên (Admin).

---

## 🛠 Tech Stack

- **Frontend**: React 18, Vite, Ant Design v5, React Router v6, Axios, Recharts, Socket.IO Client
- **Backend**: Node.js, Express.js, MongoDB + Mongoose, JWT Auth, bcryptjs, Socket.IO
- **Database**: MongoDB (Local `mongodb://localhost:27017/edupress`)

---

## Hướng Dẫn Chạy Dự Án

### 1. Khởi động Backend (Server)

```bash
cd Module1/CuoiKy/server
npm install
node src/utils/seed.js   # (Tùy chọn) Khởi tạo dữ liệu mẫu
npm run dev              # Chạy server tại http://localhost:5000
```

### 2. Khởi động Frontend (Client)

```bash
cd Module1/CuoiKy/client
npm install
npm run dev              # Chạy client tại http://localhost:5173
```

---

## Tài Khoản Thử Nghiệm (Seed Data)

| Role | Email | Mật khẩu |
|---|---|---|
| **Admin** | `admin@edupress.com` | `admin123` |
| **Provider (NCC)** | `provider1@edupress.com` | `provider123` |
| **Provider (NCC)** | `provider2@edupress.com` | `provider234` |
| **Customer (Học viên)** | `customer1@edupress.com` | `customer123` |
| **Customer (Học viên)** | `customer2@edupress.com` | `customer123` |

---

## Các Tính Năng Đã Triển Khai

### 1. Phân quyền & Xác thực (Auth)
- Đăng ký, Đăng nhập JWT, Quên mật khẩu, Đổi mật khẩu.
- Phân quyền 3 vai trò (Admin, Provider, Customer) bằng Protected Routes.

### 2. Khách hàng (Customer)
- **Trang chủ & Danh sách khoá học**: Tìm kiếm, lọc theo danh mục, sắp xếp giá/rating/phổ biến, phân trang.
- **Chi tiết khoá học**: Mục tiêu bài học, giảng viên, xem đánh giá.
- **Đăng ký khoá học**: Nhập mã giảm giá, tính tiền tự động, mock thanh toán.
- **Khoá học của tôi & Bài học**: Xem danh sách khoá đã mua, tiến độ học, xem video bài giảng (link YouTube/Vimeo embed), tải tài liệu.
- **Đánh giá khoá học**: Rating 1-5 sao và nhận xét.
- **Gameshow quay số**: Vòng quay may mắn nhận voucher giảm giá & quà tặng.
- **Đăng ký làm NCC & Yêu cầu xóa tài khoản**.

### 3. Nhà cung cấp khoá học (Course Provider)
- **Quản lý khoá học**: CRUD khoá học, xem trạng thái phê duyệt từ Admin.
- **Quản lý bài giảng**: CRUD bài giảng, gắn video URL và tài liệu.
- **Quản lý ưu đãi & quà tặng**: CRUD Mã giảm giá, Chương trình ưu đãi, Quà tặng đính kèm.
- **Báo cáo doanh thu**: Biểu đồ doanh thu theo tháng (Recharts), thống kê đơn hàng, doanh thu chi tiết từng khoá.

### 4. Quản trị hệ thống (Admin)
- **Dashboard tổng quan**: Thống kê tổng người dùng, NCC, khoá học, doanh thu, biểu đồ 6 tháng.
- **Duyệt NCC & Khoá học**: Phê duyệt hoặc từ chối kèm ghi chú thông báo.
- **Quản lý người dùng**: Vô hiệu hoá / Kích hoạt tài khoản Customer và Provider.
- **Quản lý thanh toán & tài chính**: Xem lịch sử giao dịch toàn hệ thống.
- **Gửi thông báo hệ thống**: Gửi thông báo đến tất cả hoặc theo role.
- **Quản lý phân quyền**: Thay đổi role trực tiếp của người dùng.

Cre: Phạm Trường Sơn - phamtruongsoncva@gmail.com - 0941240336