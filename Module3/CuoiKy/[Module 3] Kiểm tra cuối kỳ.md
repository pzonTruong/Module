# **zDashstack system**

1. **Mục tiêu**

Dashstack là một hệ thống quản lý bảng điều khiển, cho phép người dùng tạo, tùy chỉnh và quản lý các bảng điều khiển để theo dõi dữ liệu và hiệu suất. Hệ thống cung cấp các công cụ để tích hợp dữ liệu từ nhiều nguồn khác nhau, hiển thị thông tin qua các biểu đồ và báo cáo, và giúp người dùng đưa ra các quyết định dựa trên dữ liệu một cách hiệu quả.

2. **Phạm vi**

Dashstack bao gồm các tính năng quản lý bảng điều khiển, tích hợp dữ liệu, phân tích và báo cáo. Hệ thống cho phép người dùng tạo và tùy chỉnh các bảng điều khiển, thêm và chỉnh sửa các widget (tiện ích), tích hợp với các nguồn dữ liệu bên ngoài và xem các báo cáo phân tích chi tiết. Hệ thống có thể được sử dụng bởi các nhà quản lý, nhà phân tích dữ liệu và các nhóm làm việc để theo dõi hiệu suất và đưa ra quyết định dựa trên dữ liệu.h

3. **Đối tượng**  
   

| STT | Role | Description |
| :---- | :---- | :---- |
| 1 | Admin (Quản trị viên) | Quản lý và kiểm soát toàn bộ hệ thống, bao gồm người dùng và cấu hình hệ thống. |
| 2 | User (Người dùng) | Tạo và quản lý các bảng điều khiển cá nhân hoặc nhóm, tích hợp dữ liệu và xem báo cáo. |

4. **Chức năng chính**  
   

| Tác nhân | Leader |  |  |
| :---- | :---- | :---- | :---- |
| **Mã** | **Chức năng**	 | **Mô tả**	 | **Điều kiện** |
| AD-ADM01 | Quản lý người dùng | Xem, thêm, chỉnh sửa và xóa thông tin người dùng | Admin đã đăng nhập hệ thống |
| AD-ADM02 | Quản lý quyền truy cập | Thiết lập và quản lý quyền truy cập cho người dùng và nhóm | Admin đã đăng nhập hệ thống |
| AD-ADM03 | Quản lý tích hợp dữ liệu | Quản lý và cấu hình các nguồn dữ liệu được tích hợp | Admin đã đăng nhập hệ thống |
| AD-ADM04 | Quản lý bảng điều khiển | Xem và quản lý các bảng điều khiển hệ thống | Admin đã đăng nhập hệ thống |
| AD-ADM05 | Quản lý thông báo | Gửi thông báo đến người dùng | Admin đã đăng nhập hệ thống |
| AD-ADM06 | Quản lý hỗ trợ | Quản lý và cung cấp hỗ trợ kỹ thuật cho người dùng | Admin đã đăng nhập hệ thống |
| AD-ADM07 | Quản lý báo cáo | Xem và xuất các báo cáo về hoạt động của hệ thống | Admin đã đăng nhập hệ thống |
| AD-ADM08 | Quản lý bảo mật | Quản lý và thiết lập các biện pháp bảo mật cho hệ thống | Admin đã đăng nhập hệ thống |
| AD-ADM09 | Quản lý API | Quản lý và cung cấp các API cho nhà phát triển | Admin đã đăng nhập hệ thống |
| AD-ADM10 | Quản lý nhật ký hệ thống | Theo dõi và quản lý nhật ký hoạt động của hệ thống | Admin đã đăng nhập hệ thống |
| AD-ADM11 | Quản lý tài khoản thanh toán | Quản lý và cấu hình các tài khoản thanh toán | Admin đã đăng nhập hệ thống |
| AD-ADM12 | Quản lý gói dịch vụ | Thiết lập và quản lý các gói dịch vụ cho người dùng | Admin đã đăng nhập hệ thống |
| AD-ADM13 | Quản lý đăng nhập | Giám sát và quản lý các phiên đăng nhập của người dùng | Admin đã đăng nhập hệ thống |
| AD-ADM14 | Quản lý log sự kiện | Theo dõi và ghi lại các sự kiện quan trọng trên hệ thống | Admin đã đăng nhập hệ thống |
| AD-ADM15 | Quản lý backup dữ liệu | Thiết lập và quản lý các bản sao lưu dữ liệu | Admin đã đăng nhập hệ thống |

   

| Tác nhân | User |  |  |
| :---- | :---- | :---- | :---- |
| **Mã** | **Chức năng**	 | **Mô tả**	 | **Điều kiện** |
| USR-REG01 | Đăng ký tài khoản | Đăng ký tài khoản mới để sử dụng hệ thống | Không |
| USR-LOG01 | Đăng nhập | Đăng nhập vào hệ thống | Tài khoản đã được đăng ký |
| USR-DBD01 | Tạo bảng điều khiển | Tạo mới các bảng điều khiển, bao gồm thêm các widget và cấu hình dữ liệu | Người dùng đã đăng nhập hệ thống |
| USR-DBD02 | Quản lý bảng điều khiển | Xem, chỉnh sửa và xóa các bảng điều khiển đã tạo | Người dùng đã đăng nhập hệ thống |
| USR-DBD03 | Tích hợp dữ liệu | Thêm và quản lý các nguồn dữ liệu được tích hợp vào bảng điều khiển | Người dùng đã đăng nhập hệ thống |
| USR-DBD04 | Xem báo cáo | Xem và phân tích các báo cáo từ bảng điều khiển | Người dùng đã đăng nhập hệ thống |
| USR-ALRT01 | Cài đặt cảnh báo | Cài đặt cảnh báo khi có sự thay đổi hoặc cập nhật dữ liệu trong bảng điều khiển | Người dùng đã đăng nhập hệ thống |
| USR-DBD05 | Chia sẻ bảng điều khiển | Chia sẻ bảng điều khiển với các người dùng khác hoặc nhóm | Người dùng đã đăng nhập hệ thống |
| USR-SPT01 | Yêu cầu hỗ trợ | Gửi yêu cầu hỗ trợ kỹ thuật hoặc thắc mắc | Người dùng đã đăng nhập hệ thống |
| USR-ACC01 | Quản lý tài khoản | Xem và chỉnh sửa thông tin tài khoản cá nhân | Người dùng đã đăng nhập hệ thống |
| USR-DBD06 | Quản lý widget | Thêm, chỉnh sửa và xóa các widget trên bảng điều khiển | Người dùng đã đăng nhập hệ thống |
| USR-DBD07 | Tùy chỉnh giao diện | Tùy chỉnh giao diện và bố cục của bảng điều khiển | Người dùng đã đăng nhập hệ thống |
| USR-DBD08 | Xem lịch sử thay đổi | Xem lịch sử thay đổi và cập nhật của bảng điều khiển | Người dùng đã đăng nhập hệ thống |
| USR-DBD09 | Xuất dữ liệu | Xuất dữ liệu từ bảng điều khiển ra các định dạng khác nhau | Người dùng đã đăng nhập hệ thống |
| USR-DBD10 | Tạo báo cáo tự động | Thiết lập và tạo các báo cáo tự động dựa trên lịch trình định trước | Người dùng đã đăng nhập hệ thống |
| USR-DBD11 | Tích hợp ứng dụng bên thứ ba | Tích hợp bảng điều khiển với các ứng dụng bên thứ ba | Người dùng đã đăng nhập hệ thống |
| USR-DBD12 | Xem biểu đồ nâng cao | Sử dụng các biểu đồ nâng cao để phân tích dữ liệu | Người dùng đã đăng nhập hệ thống |
| USR-DBD13 | Quản lý quyền truy cập | Thiết lập và quản lý quyền truy cập cho từng bảng điều khiển | Người dùng đã đăng nhập hệ thống |

5. **Giao diện**  
6. 

**Figma (Tham khảo): [Link](https://www.figma.com/design/fQ1eLIOAiAQw6pvrKuXGJo/DashStack---Dashboard?node-id=0-11556&t=mpPQLjeH87saLUmt-1)**  
**Một số giao diện nên có:**

| Giao diện	 | Mô tả	 | Chức năng |
| ----- | :---- | :---- |
| **Admin** |  |  |
| Trang quản lý người dùng (User Management Page) | Hiển thị danh sách người dùng, với các nút thêm mới, chỉnh sửa và xóa thông tin người dùng. | AD-ADM01 |
| Trang quản lý quyền truy cập (Access Control Management Page) | Thiết lập và quản lý quyền truy cập cho người dùng và nhóm. | AD-ADM02 |
| Trang quản lý tích hợp dữ liệu (Data Integration Management Page) | Hiển thị danh sách các nguồn dữ liệu được tích hợp, cho phép quản lý và cấu hình các nguồn dữ liệu. | AD-ADM03 |
| Trang quản lý bảng điều khiển (Dashboard Management Page) | Hiển thị danh sách các bảng điều khiển trên hệ thống, cho phép xem chi tiết và quản lý bảng điều khiển. | AD-ADM04 |
| Trang quản lý thông báo (Notification Management Page) | Cho phép Admin tạo và gửi thông báo đến người dùng. | AD-ADM05 |
| Trang quản lý hỗ trợ (Support Management Page) | Quản lý và cung cấp hỗ trợ kỹ thuật cho người dùng. | AD-ADM06 |
| Trang báo cáo (Report Page) | Hiển thị các báo cáo về hoạt động của hệ thống, bao gồm số lượng bảng điều khiển, người dùng và tài nguyên. | AD-ADM07 |
| Trang quản lý bảo mật (Security Management Page) | Hiển thị các biện pháp bảo mật và cho phép thiết lập, chỉnh sửa bảo mật hệ thống. | AD-ADM08 |
| Trang quản lý API (API Management Page) | Quản lý và cung cấp các API cho nhà phát triển. | AD-ADM09 |
| Trang quản lý nhật ký hệ thống (System Log Management Page) | Theo dõi và quản lý nhật ký hoạt động của hệ thống. | AD-ADM10 |
| Trang quản lý tài khoản thanh toán (Payment Account Management Page) | Quản lý và cấu hình các tài khoản thanh toán. | AD-ADM11 |
| Trang quản lý gói dịch vụ (Service Package Management Page) | Thiết lập và quản lý các gói dịch vụ cho người dùng. | AD-ADM12 |
| Trang quản lý đăng nhập (Login Management Page) | Giám sát và quản lý các phiên đăng nhập của người dùng. | AD-ADM13 |
| Trang quản lý log sự kiện (Event Log Management Page) | Theo dõi và ghi lại các sự kiện quan trọng trên hệ thống. | AD-ADM14 |
| Trang quản lý backup dữ liệu (Data Backup Management Page) | Thiết lập và quản lý các bản sao lưu dữ liệu. | AD-ADM15 |
| **User** |  |  |
| Trang đăng ký tài khoản (Registration Page) | Form đăng ký tài khoản mới, bao gồm các trường thông tin cần thiết như tên, email, mật khẩu, và xác nhận mật khẩu. | USR-REG01 |
| Trang đăng nhập (Login Page) | Form đăng nhập vào hệ thống bằng email và mật khẩu. | USR-LOG01 |
| Trang tạo bảng điều khiển (Dashboard Creation Page) | Form tạo bảng điều khiển mới, bao gồm thêm các widget và cấu hình dữ liệu. | USR-DBD01 |
| Trang quản lý bảng điều khiển (Dashboard Management Page) | Hiển thị danh sách các bảng điều khiển đã tạo, cho phép xem chi tiết, chỉnh sửa và xóa bảng điều khiển. | USR-DBD02 |
| Trang tích hợp dữ liệu (Data Integration Page) | Hiển thị danh sách các nguồn dữ liệu tích hợp, cho phép thêm và quản lý các nguồn dữ liệu. | USR-DBD03 |
| Trang xem báo cáo (Report Viewing Page) | Hiển thị các báo cáo từ bảng điều khiển, cho phép phân tích và xuất dữ liệu. | USR-DBD04 |
| Trang cài đặt cảnh báo (Alert Settings Page) | Cho phép cài đặt và quản lý các cảnh báo khi có sự thay đổi hoặc cập nhật dữ liệu. | USR-ALRT01 |
| Trang chia sẻ bảng điều khiển (Dashboard Sharing Page) | Cho phép chia sẻ bảng điều khiển với các người dùng khác hoặc nhóm. | USR-DBD05 |
| Trang yêu cầu hỗ trợ (Support Request Page) | Cho phép gửi yêu cầu hỗ trợ kỹ thuật hoặc thắc mắc. | USR-SPT01 |
| Trang quản lý tài khoản (Account Management Page) | Hiển thị và cho phép chỉnh sửa thông tin tài khoản cá nhân. | USR-ACC01 |
| Trang quản lý widget (Widget Management Page) | Hiển thị danh sách các widget trên bảng điều khiển, cho phép thêm, chỉnh sửa và xóa widget. | USR-DBD06 |
| Trang tùy chỉnh giao diện (Interface Customization Page) | Cho phép tùy chỉnh giao diện và bố cục của bảng điều khiển. | USR-DBD07 |
| Trang xem lịch sử thay đổi (Change History Page) | Hiển thị lịch sử thay đổi và cập nhật của bảng điều khiển. | USR-DBD08 |
| Trang xuất dữ liệu (Data Export Page) | Cho phép xuất dữ liệu từ bảng điều khiển ra các định dạng khác nhau. | USR-DBD09 |
| Trang tạo báo cáo tự động (Automated Report Creation Page) | Thiết lập và tạo các báo cáo tự động dựa trên lịch trình định trước. | USR-DBD10 |
| Trang tích hợp ứng dụng bên thứ ba (Third-Party App Integration Page) | Cho phép tích hợp bảng điều khiển với các ứng dụng bên thứ ba. | USR-DBD11 |
| Trang xem biểu đồ nâng cao (Advanced Chart Viewing Page) | Hiển thị các biểu đồ nâng cao để phân tích dữ liệu. | USR-DBD12 |
| Trang quản lý quyền truy cập (Access Control Management Page) | Thiết lập và quản lý quyền truy cập cho từng bảng điều khiển. | USR-DBD13 |

