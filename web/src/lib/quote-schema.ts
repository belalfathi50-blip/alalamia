import { z } from "zod";
import { quoteServiceOptions } from "@/data/services";
import { normalizePhone } from "./utils";

// بدون توليد كود وقت التشغيل، ليعمل Zod مع سياسة CSP التي تمنع eval
z.config({ jitless: true });

const serviceValues = quoteServiceOptions.map((o) => o.value);

/** نفس القواعد في المتصفح والسيرفر */
export const quoteSchema = z.object({
  name: z.string().trim().min(2, "اكتب اسمك من حرفين على الأقل").max(80, "الاسم طويل جداً"),
  phone: z
    .string()
    .transform(normalizePhone)
    .pipe(z.string().regex(/^(?:01[0125]\d{8}|(?:\+|00)[1-9]\d{7,14})$/, "اكتب رقماً صحيحاً مثل 01012345678")),
  email: z.union([z.literal(""), z.email("البريد الإلكتروني غير صحيح").max(120)]),
  service: z.string().refine((v) => serviceValues.includes(v), "اختر نوع الخدمة"),
  details: z.string().trim().min(10, "اكتب سطراً على الأقل عن مشروعك").max(2000, "التفاصيل أطول من 2000 حرف"),
});

export type QuoteInput = z.input<typeof quoteSchema>;
export type Quote = z.output<typeof quoteSchema>;

/** ما يصل إلى السيرفر: بيانات الطلب وحقول كشف الرسائل الآلية */
export const quoteRequestSchema = quoteSchema.extend({
  company_website: z.string().max(200).optional(),
  elapsed: z.number().nonnegative(),
});

export type QuoteResponse =
  | { ok: true; ref: string }
  | { ok: false; code: "invalid" | "spam" | "rate_limited" | "not_configured" | "delivery_failed"; fields?: Record<string, string> };

export const serviceLabel = (value: string) => quoteServiceOptions.find((o) => o.value === value)?.label ?? value;
