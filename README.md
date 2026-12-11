# ShortLink — Next.js 15
Ứng dụng rút gọn URL tiếng Việt, giao diện sáng, responsive. Prisma 6 + SQLite, Tailwind CSS 4, TypeScript. Không cần tài khoản.

## Chạy local
Yêu cầu Node.js 20 trở lên (khuyến nghị 22) và npm.
1. Giải nén, mở terminal trong thư mục `shortlink`.
2. File `.env` đã có cấu hình local; nếu thiếu, sao chép `.env.example` thành `.env`.
3. Chạy:
```bash
npm install
npm run db:setup
npm run dev
```
4. Mở http://localhost:3000. Tạo link từ một URL HTTPS, mở link mới và nhấn cập nhật lượt xem.

## Lệnh khác
- `npm run typecheck`: kiểm tra TypeScript.
- `npm run build` và `npm start`: build và chạy production (cần database đã khởi tạo).
- `npx prisma studio`: xem database.

## API
- POST `/api/shorten` với JSON `{"url":"https://example.com"}`.
- GET `/<slug>`: redirect 302, tăng bộ đếm.
- GET `/api/stats/<slug>`: trả số lượt truy cập.

Lịch sử tối đa 100 link lưu trong localStorage. Xóa lịch sử không xóa database. Lượt truy cập là số yêu cầu GET chuyển hướng, có thể gồm bot. Link không hết hạn. Không có đăng nhập, quản trị hoặc rate limiting. Không dùng trực tiếp cho dịch vụ công cộng trước khi thêm chống spam/phishing, giới hạn request và cập nhật bản vá bảo mật. SQLite cần ổ đĩa ghi được và lưu bền vững; với Vercel nên chuyển PostgreSQL, tạo migration tương ứng. Đặt APP_URL thành domain thật trước khi triển khai. Không cần tải font bên ngoài.
