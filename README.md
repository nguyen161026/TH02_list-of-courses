# TH02 — Ứng dụng danh sách khóa học sử dụng REST API (React Native)

Ứng dụng danh sách khóa học được xây dựng bằng **React Native (Expo)** nhằm thực hành đọc dữ liệu JSON từ REST API kiểm thử (`https://dummyjson.com/products?limit=20`, được ánh xạ và chuẩn hóa sang cấu trúc dữ liệu khóa học), quản lý vòng đời gọi dữ liệu với `useState` và `useEffect`, đồng thời xử lý đầy đủ các trạng thái **đang tải (`loading`)**, **thành công (`success`)** và **thất bại (`error`)**. Ứng dụng hỗ trợ tìm kiếm theo từ khóa, lọc theo chip danh mục động, kéo xuống để làm mới (`RefreshControl`) và tải lại thủ công khi xảy ra sự cố kết nối.

## Tài liệu tham khảo
- React Native Docs: https://snack.expo.dev/@nguyen2006/th02_list-of-courses
## Mục tiêu bài thực hành TH02
- Kết nối và phân tích cú pháp JSON từ REST API công khai, kiểm tra mã trạng thái HTTP (`response.ok`).
- Tổ chức dự án theo hướng mô-đun (không dùng thư mục `src/`), tách biệt tầng gọi API, component giao diện tái sử dụng và màn hình điều phối trạng thái.
- Tối ưu trải nghiệm người dùng trên thiết bị di động bằng `FlatList`, `useMemo` cho tìm kiếm/lọc và `AbortController` để chống treo request.
- Đảm bảo khả năng phục hồi sau lỗi mạng mà không làm văng ứng dụng (crash).

## Cấu trúc thư mục

```text
course-api-app/
├── api/
│   └── coursesApi.js          # Gọi REST API, timeout (AbortController), chuẩn hóa dữ liệu
├── components/
│   ├── CourseCard.js          # Component tái sử dụng hiển thị 1 khóa học
│   ├── StatusBanner.js        # Component hiển thị trạng thái loading / error + nút Tải lại
│   └── FilterBar.js           # Ô tìm kiếm + danh sách chip lọc danh mục
├── screens/
│   └── CourseListScreen.js    # Quản lý state/effect, tìm kiếm, lọc, retry, RefreshControl
├── App.js
└── README.md
