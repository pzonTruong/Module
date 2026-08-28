# 🌌 Crypto Planet - Sàn Giao Dịch & Phân Tích Tiền Điện Tử (MERN Stack)

Dự án xây dựng nền tảng sàn giao dịch tiền điện tử trực tuyến **Crypto Planet** phục vụ đầy đủ các nghiệp vụ cho **Viewer (Người xem)**, **Trader (Người giao dịch)** và **Admin (Quản trị hệ thống)** theo kiến trúc **MERN Stack (MongoDB, Express, React 19, Node.js)**.

---

## 🌟 Chức Năng Của Cả 3 Phân Hệ (Roles)

### 1. Phân Hệ Admin (Quản Trị Hệ Thống - 12 Chức Năng)
- `AD-ADM01`: **Quản lý người dùng** (Xem, thêm mới, sửa vai trò, xóa tài khoản).
- `AD-ADM02`: **Quản lý giao dịch & Kiểm duyệt** (Kiểm duyệt, phê duyệt hoặc từ chối các lệnh nạp rút).
- `AD-ADM03`: **Quản lý tài sản sàn** (Kiểm soát tổng quỹ dự trữ Hot Wallet và lượng coin lưu thông).
- `AD-ADM04`: **Quản lý cặp giao dịch** (Niêm yết cặp coin mới, cập nhật giá, hủy niêm yết).
- `AD-ADM05`: **Báo cáo & Thống kê** (Báo cáo tổng hợp, xuất file JSON/CSV).
- `AD-ADM06`: **Quản lý thông báo** (Phát thông báo Broadcast toàn hệ thống).
- `AD-ADM07`: **Quản lý hỗ trợ** (Xem và trả lời phiếu hỗ trợ khách hàng, giải quyết khiếu nại).
- `AD-ADM08`: **Quản lý bảo mật** (Bật/tắt chế độ bảo trì, xem nhật ký kiểm toán Audit Logs).
- `AD-ADM09`: **Quản lý API** (Cấp phát và thu hồi API Keys cho nhà phát triển/Trading Bot).
- `AD-ADM10`: **Quản lý tài chính** (Thống kê doanh thu phí sàn, dòng tiền nạp rút và lợi nhuận ròng).
- `AD-ADM11`: **Quản lý phí giao dịch** (Cấu hình mức phí Spot Maker/Taker, Swap, Phí Rút tiền).
- `AD-ADM12`: **Quản lý khuyến mãi** (Tạo mới, sửa và xóa mã voucher/ưu đãi VIP).

---

### 2. Phân Hệ Trader (Người Giao Dịch - 14 Chức Năng)
- `TRD-REG01` & `TRD-LOG01`: Đăng ký, đăng nhập tài khoản Trader, cấp ví khởi tạo $50,000 USDT.
- `TRD-TRD01` & `TRD-TRD02`: Đặt lệnh Mua (Buy) / Bán (Sell) theo giá Thị trường (Market) hoặc Giới hạn (Limit).
- `TRD-TRD03`: Hoán đổi tiền điện tử (Swap Coins) với phí ưu đãi 0.05%.
- `TRD-TRD04`: Hủy lệnh chờ khớp (Cancel pending limit orders) tức thì.
- `TRD-TRD05`: Trang nhật ký lịch sử giao dịch và bộ lọc nâng cao.
- `TRD-ASST01`: Trang quản lý tài sản cá nhân (Net worth, biểu đồ phân bổ danh mục, lãi lỗ PnL).
- `TRD-FIN01`: Nạp tiền và Rút tiền qua Ngân hàng, Thẻ quốc tế Visa/Master, Ví Crypto.
- `TRD-ACC01`: Quản lý hồ sơ cá nhân, đổi mật khẩu và Bật/Tắt xác thực 2 lớp (2FA).
- `TRD-PRM01`: Nhận voucher giảm 50% phí (`FEE50VIP`) và chơi **Vòng Quay May Mắn (Lucky Wheel)** nhận coin vào ví mỗi ngày.

---

### 3. Phân Hệ Viewer (Người Xem)
- `VWR-REG01` & `VWR-LOG01`: Đăng ký, đăng nhập tài khoản Viewer.
- `VWR-VEW01`: Trang tổng quan thị trường tiền điện tử (Tìm kiếm, lọc theo Layer 1/DeFi/AI/Meme, biểu đồ Sparkline).
- `VWR-CHRT01`: Biểu đồ phân tích kỹ thuật chuyên sâu (RSI 14, MA 20/50, Order Book sổ lệnh).
- `VWR-ALRT01`: Cài đặt và quản lý cảnh báo giá mục tiêu (vượt lên trên / giảm xuống dưới).
- `VWR-SPT01`: Gửi phiếu hỗ trợ và trao đổi 2 chiều với ban quản trị.

---

## 🔑 Tài Khoản Thử Nghiệm Mẫu

Tại trang Đăng nhập (`/login`) có sẵn 3 nút đăng nhập mẫu nhanh:
1. **Quản Trị Viên (Admin)**: `admin@cryptoplanet.com` / `adminpassword`
2. **Người Giao Dịch (Trader)**: `trader@cryptoplanet.com` / `password123` *(Ví $65,420+ USDT)*
3. **Người Xem (Viewer)**: `viewer@cryptoplanet.com` / `password123`

---

## 🚀 Khởi Động Dự Án

### 1. Khởi Động Server Backend (`server/`)
```bash
cd server
npm install
npm run seed      # Nạp toàn bộ dữ liệu mẫu
npm run dev       # Chạy tại http://localhost:5000
```

### 2. Khởi Động Client Frontend (`client/`)
```bash
cd client
npm install
npm run dev       # Chạy tại http://localhost:5173
```
