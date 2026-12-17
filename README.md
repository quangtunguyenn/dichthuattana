# TanA – Landing page visa Hàn Quốc, Trung Quốc

Landing page thu lead cho Dịch thuật Tân Á. Một trang duy nhất, nút **VI / EN** trên header đổi ngôn ngữ tại chỗ (nhớ lựa chọn bằng localStorage; mở thẳng tiếng Anh bằng `/?lang=en`).
Viết hoàn toàn bằng Next.js (App Router, TypeScript, Tailwind CSS v4), frontend và backend chung một dự án.

## Chạy dự án

```bash
npm install
cp .env.example .env.local   # nếu cần biến môi trường
npm run dev                  # http://localhost:3000
```

Các lệnh khác: `npm run build`, `npm start`, `npm run lint`.

## Cấu trúc

```
src/
  app/
    layout.tsx, page.tsx           # Trang duy nhất "/"
    api/leads/route.ts             # POST /api/leads: nhận form tư vấn
    api/health/route.ts            # GET /api/health
  content/
    site.ts                        # Hotline, Zalo, địa chỉ 3 văn phòng (dùng chung)
    vi.ts, en.ts                   # Toàn bộ nội dung chữ của trang; sửa nội dung ở đây
    types.ts                       # Kiểu dữ liệu chung, bảo đảm 2 ngôn ngữ đủ trường
  components/landing/              # Các section, LeadForm, LangToggle + useLocale (chuyển ngôn ngữ)
  server/                          # Backend (server-only): env, http helper, services/leads.ts
  lib/                             # api-client (client gọi /api), root-layout (font, metadata)
public/img/                        # Ảnh đã tối ưu dùng trên trang (webp, logo nền trong suốt)
```

## Form tư vấn (lead)

- Form gửi tới `POST /api/leads`. Server kiểm tra dữ liệu bằng zod (tên, SĐT Việt Nam, dịch vụ, văn phòng) và có honeypot chống spam.
- Đặt `LEAD_WEBHOOK_URL` trong `.env.local` để chuyển lead sang Google Sheets (Apps Script), Make, Zapier, n8n… Khi chưa đặt, lead chỉ được ghi vào log server (`[lead] {...}`).
- Nút "Tư vấn visa Hàn/Trung" chọn sẵn dịch vụ tương ứng trong form rồi cuộn xuống phần liên hệ.

## Quy ước

- Nghiệp vụ viết trong `src/server/services`, không viết trực tiếp trong `route.ts`.
- Server Component gọi thẳng service; Client Component gọi qua `/api` bằng `apiFetch`.
- Route Handler bọc bằng `handle()` để lỗi trả về JSON thống nhất `{ error }`, kết quả là `{ data }`.
- File trong `src/server` có `import "server-only"`, nên lỡ import vào client sẽ báo lỗi khi build.
