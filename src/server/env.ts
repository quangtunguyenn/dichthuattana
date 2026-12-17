import "server-only";
import { z } from "zod";

// Biến môi trường chỉ dùng phía server. Thêm biến mới vào schema này.
const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  // Nơi nhận lead (Google Apps Script, Make, Zapier, n8n…). Bỏ trống: lead chỉ được ghi log.
  LEAD_WEBHOOK_URL: z.url().optional().or(z.literal("").transform(() => undefined)),
});

export const env = schema.parse(process.env);
