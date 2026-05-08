# BÁO CÁO BÀI TẬP LỚN
## Xây dựng ứng dụng quản lý thư viện đơn giản

Sinh viên: **Vũ Minh Thuận**  
MSSV: **21085461**  
Công nghệ: **Spring Boot + Spring Data JPA + ReactJS (Vite) + MariaDB**

## 1. Mục tiêu bài toán
Xây dựng ứng dụng quản lý thư viện để:
- Lưu trữ thông tin sách trong CSDL `librarydb`.
- Cung cấp REST API cho các thao tác quản lý sách.
- Xây dựng giao diện web để người dùng tra cứu và quản lý dữ liệu sách.

## 2. Kiến trúc hệ thống
Hệ thống gồm 3 phần:
- **Backend** (`backend/`): Spring Boot REST API, mô hình `Controller -> Service -> Repository`.
- **Frontend** (`frontend/`): ReactJS Vite, gọi API bằng `fetch`.
- **Database** (`MariaDB`): lưu dữ liệu bảng `books`.

Luồng xử lý:
1. Người dùng thao tác trên giao diện React.
2. Frontend gọi API `/api/books...`.
3. Backend xử lý nghiệp vụ, truy xuất MariaDB bằng JPA.
4. Kết quả trả JSON về frontend để hiển thị.

## 3. Thiết kế cơ sở dữ liệu
Database: `librarydb`  
Bảng chính: `books`

Cấu trúc bảng theo đề:
- `id` (BIGINT, PK, AUTO_INCREMENT)
- `title` (VARCHAR(255), NOT NULL)
- `author` (VARCHAR(150), NOT NULL)
- `category` (VARCHAR(100))
- `publisher` (VARCHAR(150))
- `published_year` (INT)
- `quantity` (INT, DEFAULT 0)
- `description` (TEXT)
- `image_url` (VARCHAR(255))
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

Script: `database/librarydb.sql`

## 4. Chức năng đã hoàn thành
### 4.1. Backend REST API
- `GET /api/books`: lấy danh sách sách.
- `GET /api/books/{id}`: lấy chi tiết sách theo mã.
- `POST /api/books`: thêm sách mới.
- `PUT /api/books/{id}`: cập nhật sách.
- `DELETE /api/books/{id}`: xóa sách.
- `GET /api/books/search?keyword=...`: tìm kiếm sách.

### 4.2. Frontend ReactJS
- Trang danh sách sách.
- Trang thêm mới sách.
- Trang cập nhật sách.
- Trang chi tiết sách.
- Chức năng xóa sách có xác nhận.
- Ô tìm kiếm theo từ khóa.
- Hiển thị ảnh sách từ `image_url`.
- Hiển thị thông báo lỗi/thành công khi gọi API.

## 5. Kỹ thuật triển khai
- Ánh xạ Entity `Book` đúng tên cột SQL (`published_year`, `image_url`, `created_at`, `updated_at`).
- Validate dữ liệu đầu vào:
- `title` bắt buộc.
- `author` bắt buộc.
- `quantity >= 0`.
- Xử lý lỗi tập trung bằng `GlobalExceptionHandler` trả JSON rõ ràng.
- CORS/proxy dev để frontend gọi backend localhost ổn định.

## 6. Hướng dẫn chạy chương trình
### Bước 1: Tạo database
Chạy script:
```sql
SOURCE /duong-dan-du-an/database/librarydb.sql;
```

### Bước 2: Chạy backend
```bash
cd backend
./mvnw spring-boot:run
```
Backend chạy tại:
- `http://localhost:8081` (mặc định hiện tại của project)

### Bước 3: Chạy frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend chạy tại:
- `http://localhost:5173`

## 7. Kết quả chạy và hình ảnh minh họa
Chèn ảnh màn hình thực tế theo các mục dưới đây.

### Hình 1 - Khởi động backend thành công
![Hình 1 - Backend run](./screenshots/01-backend-run.png)

### Hình 2 - Khởi động frontend thành công
![Hình 2 - Frontend run](./screenshots/02-frontend-run.png)

### Hình 3 - Giao diện danh sách sách
![Hình 3 - Danh sách sách](./screenshots/03-book-list.png)

### Hình 4 - Giao diện thêm sách
![Hình 4 - Thêm sách](./screenshots/04-book-create.png)

### Hình 5 - Giao diện cập nhật sách
![Hình 5 - Cập nhật sách](./screenshots/05-book-edit.png)

### Hình 6 - Giao diện chi tiết sách
![Hình 6 - Chi tiết sách](./screenshots/06-book-detail.png)

### Hình 7 - Chức năng tìm kiếm
![Hình 7 - Tìm kiếm sách](./screenshots/07-book-search.png)

### Hình 8 - Kiểm tra API bằng trình duyệt/Postman
![Hình 8 - API books](./screenshots/08-api-books.png)

## 8. Tự đánh giá
- Hoàn thành đầy đủ yêu cầu CRUD + tìm kiếm.
- Kiến trúc tách lớp rõ ràng, dễ mở rộng.
- Giao diện thân thiện, dễ sử dụng.
- Hệ thống chạy ổn định trên môi trường local với MariaDB.

## 9. Hướng phát triển
- Bổ sung đăng nhập, phân quyền quản trị.
- Thêm phân trang, sắp xếp, lọc nâng cao.
- Upload ảnh sách thay vì nhập URL thủ công.
- Đóng gói Docker cho backend/frontend/database.
