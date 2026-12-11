# ShortLink 24h — Next.js 15

Yêu cầu Node.js 20+.

```sh
npm install
npm run dev
```
Mở http://localhost:3000. Production: `npm run build` rồi `npm start`.
Đặt APP_URL trong .env thành domain thật khi triển khai.

- URL được giữ trong Map trong RAM, không có database, file lưu dữ liệu, cookie, localStorage hay thống kê.
- Hết hạn sau 24 giờ kể từ khi tạo; truy cập sau hạn bị từ chối ngay. Bộ dọn RAM chạy mỗi phút.
- Khởi động lại tiến trình làm mất mọi liên kết. Chỉ triển khai trên một tiến trình Node.js chạy liên tục; không phù hợp Vercel serverless, nhiều worker hoặc nhiều replica.
- Tối đa 10.000 liên kết đang hoạt động. Chưa có rate limiting/chống spam; cần bổ sung trước khi mở công khai. Proxy/hosting có thể ghi access log riêng; cấu hình tắt nếu cần.
- Không chạy migration. Nếu nâng cấp bản cũ, database và localStorage cũ không tự bị xóa; hãy xóa riêng nếu không còn cần.

Kiểm tra thủ công: tạo URL https://example.com, mở link trả về, kiểm tra redirect 302 và đồng hồ đếm ngược. Khởi động lại server rồi mở lại link: trả 404.
