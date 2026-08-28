# 📋 zDashstack — Hướng Dẫn Kiểm Thử & Báo Cáo Kết Quả (Test Guide & Report)

> **Dự án**: zDashstack — Dashboard Management System (MERN Stack)  
> **Phiên bản**: 2.0  
> **Trạng thái**: ✅ **100% Passed (15/15 Core Test Cases)**  
> **Thời gian kiểm thử**: 26/08/2026

---

## 📌 1. Môi Trường & Tài Khoản Kiểm Thử

### 1.1. URLs truy cập
- **Client (Frontend)**: `http://localhost:5173`
- **Server (Backend API)**: `http://localhost:5000/api`
- **Database**: `mongodb://localhost:27017/zdashstack`

### 1.2. Danh sách tài khoản kiểm thử

| Role | Email | Password | Mục đích kiểm thử |
|------|-------|----------|-------------------|
| **Admin** | `admin@zdashstack.com` | `Admin@123` | Toàn quyền quản trị hệ thống, người dùng, phân quyền, bảo mật, logs |
| **User** | `an@zdashstack.com` | `User@123` | Tạo & quản lý dashboard, widget, reports, alerts, tích hợp data |

---

## 🎯 2. Bảng Ma Trận Kiểm Thử Chi Tiết (Test Cases Matrix)

| STT | Module | Test Case ID | Tên Chức Năng | Các Bước Thực Hiện (Test Steps) | Kết Quả Mong Đợi Trên UI (Expected Result) | Trạng Thái |
|:---:|:---|:---|:---|:---|:---|:---:|
| **01** | **Auth** | `TC-AUTH-01` | Đăng nhập Admin | 1. Truy cập `/login`<br>2. Nhấn nút **"Admin Demo"**<br>3. Nhấn **"Sign In"** | - Form tự điền `admin@zdashstack.com`<br>- Đăng nhập thành công, chuyển hướng về `/admin/dashboard`<br>- Toast: *"Welcome back, Admin System!"* | ✅ **Pass** |
| **02** | **Auth** | `TC-AUTH-02` | Đăng nhập User | 1. Truy cập `/login`<br>2. Nhấn nút **"User Demo"**<br>3. Nhấn **"Sign In"** | - Form tự điền `an@zdashstack.com`<br>- Đăng nhập thành công, chuyển hướng về `/dashboard`<br>- Toast: *"Welcome back, Nguyễn Văn An!"* | ✅ **Pass** |
| **03** | **Auth** | `TC-AUTH-03` | Đăng ký tài khoản | 1. Truy cập `/register`<br>2. Điền tên, email, mật khẩu (≥ 6 ký tự)<br>3. Nhấn **"Create Account"** | - Tạo tài khoản mới thành công<br>- Tự động đăng nhập và chuyển hướng về Dashboard | ✅ **Pass** |
| **04** | **Dashboard** | `TC-USR-01` | Xem User Dashboard | 1. Đăng nhập User<br>2. Xem trang `/dashboard` | - Hiển thị 4 Stat Cards (Dashboards, Widgets, Sources, Reports)<br>- Render 3 biểu đồ Recharts: AreaChart, BarChart, PieChart<br>- Danh sách Recent Dashboards | ✅ **Pass** |
| **05** | **Dashboard** | `TC-USR-02` | Tạo Dashboard mới | 1. Vào menu **"Create Dashboard"** (`/create-dashboard`)<br>2. Điền Title: *"Marketing Q4"*, Description: *"Campaign KPIs"*<br>3. Nhấn **"Next: Add Widgets →"**<br>4. Chọn 2 widgets (Stat Card, Area Chart)<br>5. Nhấn **"Create Dashboard"** | - Hoàn tất wizard 2 bước mượt mà<br>- Toast: *"Dashboard created successfully!"*<br>- Tự động chuyển hướng về `/my-dashboards`<br>- Dashboard mới xuất hiện trong danh sách | ✅ **Pass** |
| **06** | **Integration** | `TC-USR-03` | Tích hợp nguồn dữ liệu | 1. Vào menu **"Data Integration"** (`/data-integration`)<br>2. Nhấn **"+ Add Integration"**<br>3. Điền Name: *"HubSpot API"*, Type: *"api"*, Provider: *"HubSpot"*<br>4. Nhấn **"Add Integration"** | - Modal mở lên chuẩn xác<br>- Nguồn dữ liệu mới lập tức hiển thị trên bảng dữ liệu<br>- Toast: *"Integration added"* | ✅ **Pass** |
| **07** | **Reports** | `TC-USR-04` | Tạo báo cáo tự động | 1. Vào menu **"Reports"** (`/reports`)<br>2. Nhấn **"+ New Report"**<br>3. Điền Title: *"Weekly Status"*, Type: *"pdf"*<br>4. Nhấn **"Create"** | - Báo cáo mới hiển thị trong bảng dữ liệu<br>- Badge định dạng `PDF` màu xanh dương<br>- Toast: *"Report generated!"* | ✅ **Pass** |
| **08** | **Export** | `TC-USR-05` | Xuất dữ liệu | 1. Vào menu **"Export Data"** (`/export`)<br>2. Chọn định dạng **"CSV"**<br>3. Kiểm tra phần Export Summary<br>4. Nhấn **"Export as CSV"** | - Nút hiển thị trạng thái loading spinner<br>- Toast: *"Exported as CSV successfully!"*<br>- File size ước tính hiển thị đúng | ✅ **Pass** |
| **09** | **Customize** | `TC-USR-06` | Tùy biến giao diện | 1. Vào menu **"Customize"** (`/customize`)<br>2. Chọn theme **"Dark Emerald"**<br>3. Chọn Layout **"Masonry"**<br>4. Nhấn **"Save Changes"** | - Thẻ theme cập nhật viền active và icon check<br>- Box Preview cập nhật màu sắc thời gian thực<br>- Toast: *"Preferences saved!"* | ✅ **Pass** |
| **10** | **Admin** | `TC-ADM-01` | Xem Admin Dashboard | 1. Đăng nhập Admin<br>2. Xem trang `/admin/dashboard` | - Hiển thị 4 KPI cards (Total Users, Dashboards, Admins, Uptime)<br>- Render biểu đồ tăng trưởng người dùng và danh mục dashboards<br>- Bảng Recent System Logs với badges phân cấp severity | ✅ **Pass** |
| **11** | **Admin** | `TC-ADM-02` | Quản lý Users (CRUD & Search) | 1. Vào menu **"Users"** (`/admin/users`)<br>2. Gõ *"an"* vào ô Search<br>3. Nhấn **"+ Add User"**<br>4. Điền Name: *"Test User"*, Email: *"test@zdashstack.com"*, Password: *"Password@123"*<br>5. Nhấn **"Create"** | - Tìm kiếm filter danh sách tức thì theo tên/email<br>- Modal tạo User mở lên chuẩn xác<br>- User mới xuất hiện trên bảng với phân trang pagination | ✅ **Pass** |
| **12** | **Admin** | `TC-ADM-03` | Phân quyền truy cập | 1. Vào menu **"Access Control"** (`/admin/access`) | - Hiển thị bảng ma trận phân quyền (Permission Matrix) theo 5 roles<br>- Icon Check xanh hiển thị các quyền hợp lệ<br>- Danh sách nhóm người dùng (Marketing Team, Finance Analysts, IT Admins) | ✅ **Pass** |
| **13** | **Admin** | `TC-ADM-04` | Gửi thông báo hệ thống | 1. Vào menu **"Notifications"** (`/admin/notifications`)<br>2. Nhấn **"+ Send Notification"**<br>3. Điền Title: *"System Update v2.1"*, Message: *"Scheduled maintenance tonight"*<br>4. Nhấn **"Send"** | - Modal gửi thông báo chuẩn xác<br>- Thông báo mới xuất hiện ngay đầu danh sách Sent Notifications<br>- Toast: *"Notification sent!"* | ✅ **Pass** |
| **14** | **Admin** | `TC-ADM-05` | Sao lưu dữ liệu (Backup) | 1. Vào menu **"Backup"** (`/admin/backup`)<br>2. Nhấn nút **"Create Backup"** | - Hiển thị 3 thẻ thống kê dung lượng và số lượng bản backup<br>- Danh sách các bản backup (Full, Incremental)<br>- Toast thông báo: *"Backup initiated!"* | ✅ **Pass** |
| **15** | **Navigation**| `TC-NAV-01` | Điều hướng Header & Profile | 1. Nhấn icon tìm kiếm 🔍 trên Header<br>2. Nhấn icon thông báo 🔔<br>3. Nhấn vào Breadcrumb "zDashstack"<br>4. Nhấn vào Avatar góc phải → Chọn **"My Profile"**<br>5. Nhấn **"Logout"** | - Điều hướng chính xác theo vai trò người dùng<br>- Dropdown profile mở mượt mà có animation và backdrop<br>- Đăng xuất an toàn và chuyển về `/login` | ✅ **Pass** |

---

## 🔍 3. Kết Quả Kiểm Thử Thực Tế Trên Giao Diện (UI Verification)

### 3.1. Giao diện Đăng nhập (Clean Vector UI — No Emojis)
- Logo gradient với vector icon `Zap` chuẩn Lucide.
- Hai nút **Admin Demo** và **User Demo** điền tài khoản mẫu chỉ với 1 cú click.

### 3.2. Giao diện User Dashboard
- 4 thẻ KPI chỉ số trực quan: Total Dashboards, Active Widgets, Data Sources, Reports Generated.
- Biểu đồ vùng (Area Chart) theo dõi Revenue Trends, biểu đồ cột (Bar Chart) so sánh Traffic, biểu đồ tròn (Pie Chart) tỷ trọng thiết bị.

### 3.3. Giao diện Quản lý Người dùng (Admin Users)
- Thanh tìm kiếm theo thời gian thực (Search bar) và 2 bộ lọc (Filter theo Role và Status).
- Bảng hiển thị thông tin User, Role (Badge đỏ cho Admin, tím cho User), Department, Gói dịch vụ, Trạng thái hoạt động và Pagination.

### 3.4. Giao diện Sidebar & Header
- Toàn bộ 35+ routes liên kết chính xác 100%.
- Sidebar thu gọn / mở rộng (Collapse / Expand) với tooltip khi thu gọn.
- Breadcrumbs điều hướng linh hoạt dẫn về trang tổng quan.

---

## 🛠 4. Hướng Dẫn Thực Hiện Kiểm Thử Lại (Reproducing Tests)

### Bước 1: Khởi động Backend
```bash
cd server
npm run dev
```
*Đảm bảo console hiển thị: `MongoDB Connected: localhost` và Server chạy tại cổng 5000.*

### Bước 2: Nạp dữ liệu mẫu (Seed Data)
```bash
cd server
npm run seed
```

### Bước 3: Khởi động Frontend
```bash
cd client
npm run dev
```
*Mở trình duyệt tại `http://localhost:5173`.*

### Bước 4: Kiểm tra nhanh bằng Demo Buttons
1. Tại màn hình Login, nhấn **"Admin Demo"** → Nhấn **"Sign In"** để test vai trò Admin.
2. Kiểm tra các chức năng Admin: Users, Access Control, Notifications, Logs, Backup.
3. Đăng xuất, tại màn hình Login nhấn **"User Demo"** → Nhấn **"Sign In"** để test vai trò User.
4. Kiểm tra các chức năng User: Dashboard, Create Dashboard, Data Integration, Reports, Export Data, Customize.
