# Quy ước dự án — Đặt phòng họp

1. **Màu thương hiệu:** Nút hành động chính (ví dụ: `Đặt phòng`, `Đặt phòng này`), tiêu đề thương hiệu trên thanh điều hướng và trạng thái mục điều hướng đang chọn phải dùng màu đỏ `#b3121b`.
2. **Định dạng ngày hiển thị:** Mọi ngày hiển thị cho người dùng (nhãn ngày, thẻ lịch đã đặt, thông báo) dùng định dạng `DD/MM/YYYY` (ví dụ `14/12/2026`). Trong API và SQLite giữ nguyên `YYYY-MM-DD` (ví dụ `2026-12-14`).
3. **Danh sách trình bày bằng thẻ:** Danh sách trên màn `Phòng họp` và `Lịch của tôi` đều hiển thị dạng thẻ (card) tự xuống dòng trên màn hình hẹp; không dùng bảng (`<table>`).
4. **Điều hướng 3 màn:** Thanh điều hướng trên cùng có đúng 3 mục: `Đặt phòng` (giữ nguyên màn đặt phòng đã có), `Phòng họp`, và `Lịch của tôi`.
5. **Thẻ phòng họp:** Mỗi thẻ trên màn `Phòng họp` hiển thị tên phòng, sức chứa (`Sức chứa: X người`), tình trạng đặt phòng theo ngày đang chọn (`HH:MM–HH:MM đã đặt` hoặc `Còn trống cả ngày`), và nút `Đặt phòng này`.
6. **Luồng đặt từ màn Phòng họp:** Bấm `Đặt phòng này` trên một phòng phải cho phép đặt đúng phòng đó (chuyển sang form đã chọn sẵn phòng và ngày đang xem).
7. **Hủy lịch không xóa dòng:** Khi hủy lịch, cập nhật trạng thái bản ghi trong `bookings` thành đã hủy (không `DELETE`); lịch đã hủy vẫn hiện trong `Lịch của tôi` và không còn chặn đặt trùng khung giờ đó.
8. **Xác nhận trước khi hủy:** Bấm `Hủy lịch` phải hiện bước xác nhận lại trước khi hủy thật; chọn hủy xác nhận thì lịch giữ nguyên trạng thái `Đã đặt`.
9. **Hiển thị trạng thái lịch:** Trên màn `Lịch của tôi`, lịch còn hiệu lực có nhãn `Đã đặt` và nút `Hủy lịch`; lịch đã hủy có nhãn `Đã hủy` và không có nút `Hủy lịch`.
10. **Ngôn ngữ giao diện:** Toàn bộ nhãn, nút, thông báo thành công/lỗi và câu hỏi xác nhận hiển thị bằng tiếng Việt.
11. **Không quản lý phòng:** Phòng họp do hành chính quản lý; ứng dụng không có chức năng hay nút thêm, sửa, xóa phòng.
12. **Người dùng thử & dữ liệu:** Chỉ có một người dùng thử là `Nam` (không làm đăng nhập/đăng xuất hay chuyển tài khoản). Không chép dữ liệu giả chỉ xuất hiện trên ảnh mockup (ví dụ lịch `Ôn tập sprint`) vào code hoặc seed DB.
