# HBOT Robotics Lab — Landing Page (Astro + Tailwind v4 + VietQR + Discord & Google Drive)

Landing page bán hàng & thu lead cho hệ sinh thái khóa học **HBOT AMR** (Online Core/Pro + Founding Cohort K1 tối Thứ 5).

## 1. Cấu trúc gọn nhẹ (Sửa 1 file là chạy)
- `src/config/site.ts` — **File cấu hình trung tâm**: thương hiệu, học phí, lịch Cohort K1, link Discord/Google Drive, link YouTube demo, thông tin tài khoản VietQR.
- `src/components/` — Hero (Split-screen Sim↔Real), Pain/Deliverables, Curriculum (lọc theo Core/Pro), Pricing (4 tầng giá mềm), Instructor, FAQ, CheckoutModal (tạo mã VietQR động + link Discord/Google Drive Free).
- `src/pages/blog/` — Blog kỹ thuật chuẩn SEO để kéo traffic organic về Lead Magnet.

## 2. Chạy thử local
```bash
npm install
npm run dev
# Mở trình duyệt tại http://localhost:4321
```

## 3. Checklist trước khi Deploy (Cloudflare Pages / Vercel — Miễn phí)
1. Mở `src/config/site.ts` cập nhật:
   - `discordInviteUrl`: link mời server Discord của bạn (`#quickstart-15p`, kênh Core/Pro/K1).
   - `freeMiniLabDriveUrl`: link thư mục Google Drive Mini-lab miễn phí (tùy chọn, có thể để trống nếu phát link qua Discord).
   - `orderWebhookUrl`: URL Web App Google Apps Script để tự động lưu đơn đăng ký vào Google Sheets (hướng dẫn trong `scripts/google_apps_script.gs`).
   - `vietqr`: mã ngân hàng (`bankId`), số tài khoản (`accountNo`), tên chủ tài khoản (`accountName`) và số Zalo hỗ trợ.
   - `heroVideoEmbedUrl`: dán link YouTube embed video 30s split-screen Gazebo ↔ HBOT thật.
2. Đưa ảnh chân dung cạnh robot HBOT vào `public/images/instructor.jpg` và gắn vào `src/components/Instructor.astro`.
3. Push thư mục này lên GitHub repo riêng (VD: `HbotVN/hbot-landing`) → kết nối **Cloudflare Pages** hoặc **Vercel**:
   - Build command: `npm run build`
   - Output directory: `dist`
4. **Tự động báo giao dịch VietQR (0đ phí giao dịch):**
   - Đăng ký tài khoản **SePay** (hoặc **Casso**) liên kết với tài khoản nhận học phí.
   - Bật Webhook SePay trỏ về URL Apps Script (tự đối soát mã đơn 8 ký tự ngẫu nhiên trong Google Sheets) và/hoặc bật thông báo Telegram Bot.
   - Khi có thông báo chuyển khoản (hoặc nối Webhook SePay thẳng vào chính URL Apps Script để tự chuyển `Chờ CK → Đã thanh toán`), cấp quyền xem thư mục video trên Google Drive, gán role học viên trên Discord và mời vào Private GitHub repo `hbot-edu` rồi tích 3 ô checkbox trong Sheet.
