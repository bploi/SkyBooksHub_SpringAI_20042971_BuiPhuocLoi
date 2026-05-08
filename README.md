# Library Management - Spring Boot + React Vite (MariaDB)

## 1. Kiến trúc project
- `backend/`: Spring Boot REST API + Spring Data JPA + Validation + MariaDB driver.
- `frontend/`: React JS (Vite) gọi API bằng `fetch`.
- `database/librarydb.sql`: script tạo database + bảng `books` + dữ liệu mẫu.

## 2. Chức năng đã làm
### Backend (REST API)
- `GET /api/books`: Lấy toàn bộ sách.
- `GET /api/books/{id}`: Lấy chi tiết theo id.
- `POST /api/books`: Thêm sách.
- `PUT /api/books/{id}`: Cập nhật sách.
- `DELETE /api/books/{id}`: Xóa sách.
- `GET /api/books/search?keyword=...`: Tìm theo title/author/category.

Validate dữ liệu:
- `title` không rỗng.
- `author` không rỗng.
- `quantity >= 0`.
- `published_year` hợp lệ.

### Frontend (React Vite)
- Trang danh sách sách.
- Trang thêm mới sách.
- Trang cập nhật sách.
- Xóa sách (có xác nhận).
- Trang chi tiết sách.
- Ô tìm kiếm sách.
- Hiển thị ảnh sách từ `image_url`.
- Thông báo thành công/thất bại khi thao tác CRUD.

## 3. Cách chạy chương trình
## Yêu cầu môi trường
- Java 17+
- Node.js 20+
- MariaDB 10+

### Bước 1: Tạo database
```sql
SOURCE /absolute/path/to/database/librarydb.sql;
```
Hoặc copy nội dung file `database/librarydb.sql` vào MariaDB client để chạy.

### Bước 2: Chạy backend
File cấu hình: `backend/src/main/resources/application.properties`
```properties
spring.datasource.url=jdbc:mariadb://localhost:3306/librarydb
spring.datasource.username=root
spring.datasource.password=root
```
Đổi lại `username/password` theo máy bạn.

Chạy backend:
```bash
cd backend
./mvnw spring-boot:run
```
Backend chạy tại: `http://localhost:8080`

### Bước 3: Chạy frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend chạy tại: `http://localhost:5173`

## 4. API test nhanh (ví dụ)
```bash
curl http://localhost:8080/api/books
curl "http://localhost:8080/api/books/search?keyword=spring"
```

## 5. Gợi ý nội dung báo cáo nộp
- Mô tả kiến trúc 2 tầng: React gọi REST API Spring Boot.
- Liệt kê các API đã làm.
- Ảnh màn hình:
  - Danh sách sách
  - Thêm mới
  - Cập nhật
  - Chi tiết
  - Tìm kiếm
- Hướng dẫn chạy như mục 3.
