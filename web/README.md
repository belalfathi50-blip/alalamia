# موقع العالمية للدعاية والإعلان

Next.js (App Router)، React، TypeScript Strict، Tailwind CSS، Motion، React Hook Form و Zod.

## التشغيل

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm run build
```

## النشر على Vercel

1. من vercel.com اختر **Add New → Project** واستورد مستودع `alalamia`.
2. اضبط **Root Directory** على `web`. الإطار يُكتشف تلقائياً (Next.js).
3. أضف متغيرات البيئة من `.env.example`، وأهمها قناة استقبال الطلبات.
4. اضغط **Deploy**.
5. لربط دومين: **Settings → Domains**، ثم ضع الرابط النهائي في `NEXT_PUBLIC_SITE_URL` وأعد النشر.
6. أضف الدومين في Google Search Console، وضع رمز التحقق في `GOOGLE_SITE_VERIFICATION`، ثم أرسل `/sitemap.xml`.

## استقبال طلبات عرض السعر

النموذج لا يعرض رسالة نجاح إلا بعد تأكيد قناة واحدة على الأقل. بدون أي قناة يظهر للزائر تنبيه وزر يرسل الطلب نفسه على واتساب.

- **Google Sheets (مجاني):** اتبع الخطوات داخل `docs/google-sheet-webhook.gs`.
- **بريد إلكتروني:** `RESEND_API_KEY` و `LEAD_TO_EMAIL`.

الحماية: تحقق من البيانات على السيرفر، وفحص المصدر، وحقل مخفي، وحد أدنى لوقت الكتابة، و5 طلبات كل 10 دقائق. لمشاركة العدّاد بين نسخ السيرفر أضف Upstash Redis.

## تعديل المحتوى

| ماذا | أين |
| --- | --- |
| الهاتف والروابط | `src/data/site.ts` |
| الخدمات ونصوصها | `src/data/services.ts` |
| الأعمال | `src/data/portfolio.ts` والصور في `src/assets/works` |
| الأسئلة، والقيم، وآراء العملاء، وعناوين SEO | `src/data/content.ts` |

الإحصائيات تُحسب من الأعمال، وقسم آراء العملاء يظهر عند إضافة أول رأي حقيقي.

## البنية

```
src/app         الصفحات و API و sitemap و robots
src/components  ui | layout | sections | portfolio | forms | seo
src/data        المحتوى
src/lib         SEO و Schema والتحقق والإرسال والحماية
src/hooks, src/types
```
