import "server-only";
import { z } from "zod";
import { serviceKeys } from "@/content/types";
import { site } from "@/content/site";
import { env } from "@/server/env";
import { HttpError } from "@/server/http";

const officeKeys = site.offices.map((o) => o.key) as [string, ...string[]];

export const leadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  // Số Việt Nam: 0xxxxxxxxx hoặc +84xxxxxxxxx, cho phép dấu cách/chấm/gạch
  phone: z
    .string()
    .transform((v) => v.replace(/[\s.\-()]/g, ""))
    .pipe(z.string().regex(/^(\+?84|0)\d{9}$/)),
  service: z.enum(serviceKeys),
  office: z.enum(officeKeys).optional(),
  note: z.string().trim().max(1000).optional().default(""),
  locale: z.enum(["vi", "en"]).default("vi"),
  source: z.string().max(40).optional(),
  // Honeypot: người thật để trống
  website: z.string().max(0).optional(),
});

export type LeadInput = z.input<typeof leadSchema>;

export async function createLead(input: unknown) {
  const lead = leadSchema.parse(input);
  const data: Omit<typeof lead, "website"> = { ...lead };
  delete (data as Partial<typeof lead>).website;
  const record = { ...data, createdAt: new Date().toISOString() };

  console.info("[lead]", JSON.stringify(record));

  if (env.LEAD_WEBHOOK_URL) {
    const res = await fetch(env.LEAD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
    });
    if (!res.ok) {
      console.error("[lead] webhook failed", res.status, await res.text().catch(() => ""));
      throw new HttpError(502, "Không gửi được yêu cầu");
    }
  }

  return { received: true as const };
}
