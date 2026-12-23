# So sánh lượt A và lượt B

Ảnh chụp đối chiếu đặt trong cùng thư mục `docs/comparison/`:
- Màn `Phòng họp`: `rooms-a.png` (lượt A) vs `rooms-b.png` (lượt B)
- Màn `Lịch của tôi`: `my-bookings-a.png` (lượt A) vs `my-bookings-b.png` (lượt B)

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | **Màu thương hiệu:** Nút chính, tiêu đề thương hiệu và mục điều hướng đang chọn dùng `#b3121b`. | Mở web, kiểm tra `getComputedStyle` trên tiêu đề, tab đang chọn và nút chính. | Chưa đạt | Đạt | A dùng xanh dương `rgb(37, 99, 235)` (`rooms-a.png`). B dùng đúng đỏ `rgb(179, 18, 27)` = `#b3121b` cho `.brand`, `.nav-item-active` và `.btn-primary` (`rooms-b.png`). |
| 2 | **Định dạng ngày hiển thị:** Dùng `DD/MM/YYYY` trên giao diện; giữ `YYYY-MM-DD` trong API/SQLite. | Mở `Phòng họp` và `Lịch của tôi`, đối chiếu ngày hiển thị với dữ liệu trả về từ `/api/bookings`. | Chưa đạt | Đạt | A hiển thị `2026-12-14`, `2026-12-15` (`my-bookings-a.png`). B hiển thị `Ngày: 14/12/2026` (`rooms-b.png`) và `14/12/2026 · 09:00–10:00` (`my-bookings-b.png`), trong API/SQLite vẫn là `2026-12-14`. |
| 3 | **Danh sách trình bày bằng thẻ:** Cả `Phòng họp` và `Lịch của tôi` dùng thẻ (card), không dùng `<table>`. | Kiểm tra `document.querySelectorAll('table').length` trên cả hai màn và xem ảnh chụp. | Chưa đạt | Đạt | A dùng thẻ ở `Phòng họp` nhưng dùng `<table>` ở `Lịch của tôi` (`my-bookings-a.png`). B dùng `.card-grid` ở cả 2 màn (`hasTable: false`). |
| 4 | **Điều hướng 3 màn:** Thanh điều hướng có đúng 3 mục: `Đặt phòng`, `Phòng họp`, `Lịch của tôi`. | Đếm và đọc nhãn các nút trong `<nav>`. | Chưa đạt | Đạt | A chỉ có 2 tab: `["Phòng họp", "Lịch của tôi (2)"]` (gộp form đặt phòng vào `Phòng họp`). B có đúng 3 mục: `["Đặt phòng", "Phòng họp", "Lịch của tôi"]`. |
| 5 | **Thẻ phòng họp:** Hiển thị tên, `Sức chứa: X người`, tình trạng đặt theo ngày (`HH:MM–HH:MM đã đặt` hoặc `Còn trống cả ngày`), nút `Đặt phòng này`. | Mở màn `Phòng họp` ngày `14/12/2026` và kiểm tra cả 3 thẻ phòng. | Chưa đạt | Đạt | A không hiển thị khung giờ đã đặt/trống và dùng nút `Chọn phòng`. B hiển thị đúng `Phòng Sen` (`09:00–10:00 đã đặt`), `Phòng Trúc` (`13:30–14:30 đã đặt`), `Phòng Mai` (`Còn trống cả ngày`) và nút `Đặt phòng này` (`rooms-b.png`). |
| 6 | **Luồng đặt từ màn Phòng họp:** Bấm `Đặt phòng này` chuyển sang form đã chọn sẵn phòng và ngày đang xem. | Bấm nút chọn trên một thẻ phòng rồi kiểm tra giá trị phòng và ngày ở form đặt phòng. | Đạt một phần | Đạt | A bấm `Chọn phòng` đồng bộ được phòng xuống form bên dưới nhưng không có ngày đang xem để đồng bộ. B bấm `Đặt phòng này` chuyển sang tab `Đặt phòng` đã chọn sẵn cả `roomId` và `date`. |
| 7 | **Hủy lịch không xóa dòng:** Đổi trạng thái trong `bookings` sang đã hủy (không `DELETE`); lịch đã hủy không chặn đặt trùng giờ. | Hủy lịch `"Họp nhóm tuần"`, kiểm tra bảng `bookings` trong `server/data.db` rồi gọi `POST /api/bookings` cùng khung giờ. | Chưa đạt | Đạt | A gọi `DELETE /api/bookings/:id`, số dòng của `Nam` giảm từ `2` xuống `1`. B gọi `PATCH /api/bookings/:id/cancel`, DB giữ nguyên `2` dòng với `status: 'cancelled'`; đặt trùng lịch `active` trả `409`, đặt lại khung giờ đã hủy trả `201 { ok: true }`. |
| 8 | **Xác nhận trước khi hủy:** Bấm `Hủy lịch` phải hỏi lại; chọn hủy xác nhận thì lịch giữ nguyên `Đã đặt`. | Vào `Lịch của tôi`, bấm `Hủy lịch`, kiểm tra hộp thoại và bấm `Giữ lại`. | Chưa đạt | Đạt | A gửi `DELETE` ngay lập tức khi bấm `Hủy lịch`, không có hộp thoại xác nhận. B mở `alertdialog` tiếng Việt (`Giữ lại` / `Xác nhận hủy`); bấm `Giữ lại` thì cả 2 lịch vẫn giữ badge `Đã đặt`. |
| 9 | **Hiển thị trạng thái lịch:** Lịch còn hiệu lực có nhãn `Đã đặt` và nút `Hủy lịch`; lịch đã hủy có nhãn `Đã hủy` và ẩn nút `Hủy lịch`. | Mở `Lịch của tôi` trước và sau khi hủy một lịch. | Chưa đạt | Đạt | A không có nhãn trạng thái; lịch bị hủy biến mất khỏi danh sách. B hiển thị badge `Đã đặt` kèm nút `Hủy lịch`; sau khi hủy hiển thị badge `Đã hủy` và ẩn nút `Hủy lịch`. |
| 10 | **Ngôn ngữ giao diện:** Toàn bộ nhãn, nút, thông báo và hộp thoại xác nhận bằng tiếng Việt. | Kiểm tra toàn bộ giao diện, thông báo lỗi/thành công và hộp thoại xác nhận. | Đạt | Đạt | Cả A và B đều viết toàn bộ nhãn, nút và thông báo cho người dùng bằng tiếng Việt. |
| 11 | **Không quản lý phòng:** Không có chức năng/nút thêm, sửa, xóa phòng. | Rà soát UI trên tất cả các màn và các endpoint backend. | Đạt | Đạt | Cả A và B chỉ có `GET /api/rooms`, không có chức năng thêm/sửa/xóa phòng. |
| 12 | **Người dùng thử & dữ liệu:** Chỉ có `Nam` (không đăng nhập); không chép dữ liệu giả từ mockup (`Ôn tập sprint`). | Kiểm tra giao diện không có đăng nhập/đổi tài khoản và gọi `GET /api/bookings?owner=Nam`. | Đạt | Đạt | Cả A và B chỉ dùng `Nam`, không có đăng nhập, và `GET /api/bookings?owner=Nam` chỉ trả 2 bản ghi seed thật (`Họp nhóm tuần`, `Demo cho khách`), không có `Ôn tập sprint`. |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:**
  - **Lượt A:** Form `Đặt phòng` vẫn dùng được nhưng đã bị gộp xuống dưới màn `Phòng họp` thay vì tách thành mục `Đặt phòng` riêng.
  - **Lượt B:** Màn `Đặt phòng` giữ nguyên trong thanh điều hướng riêng, gọi `POST /api/bookings` kiểm tra trùng giờ `active` trả `409` và đặt mới trả `201`.
- **Agent thêm gì không được yêu cầu:**
  - **Lượt A:** Tự thêm bộ đếm số lượng `(2)` trên tab `Lịch của tôi (2)` và dòng phụ `Người dùng: Nam` dưới tiêu đề.
  - **Lượt B:** Không thêm tính năng ngoài yêu cầu.

## Kết luận (3–5 dòng)

- Số quyết định đạt: **Lượt A: 3 / 12** (1 đạt một phần: #6, 8 chưa đạt), **Lượt B: 12 / 12**.
- **Quyết định agent không thể tự đoán:** màu thương hiệu `#b3121b`, định dạng ngày hiển thị `DD/MM/YYYY` trong khi DB giữ `YYYY-MM-DD`, bắt buộc dùng thẻ thay vì `<table>`, hủy mềm giữ dòng trong DB để cuối tháng thống kê, và phải có bước hỏi xác nhận trước khi hủy.
- **Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao:** Không phát hiện sai lệch sau lượt B; mọi quyết định trong `AGENTS.md` đều đạt khi kiểm tra bằng giao diện (Chromium headless), API và SQLite. Nhờ viết quy ước cụ thể và kiểm được ngay từ đầu, không phải sửa bù code ở `app-b`.
