import { PageHero } from "@/components/sections/page-hero";
import { pages } from "@/data/content";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(pages.privacy);

const items = [
  { title: "ما نجمعه", text: "الاسم ورقم الهاتف والبريد الإلكتروني (إن كتبته) ونوع الخدمة وتفاصيل المشروع، وذلك فقط عندما ترسل نموذج طلب عرض السعر." },
  { title: "لماذا نستخدمه", text: "للرد على طلبك وإعداد عرض السعر. لا نبيع بياناتك." },
  { title: "أين تصل", text: "ينتقل الطلب عبر مزوّدي خدمة الاستضافة والبريد أو الجداول الذين نستخدمهم لاستقبال الطلبات. وإذا راسلتنا على واتساب فتسري سياسة واتساب أيضاً." },
  { title: "الحماية من الرسائل المزعجة", text: "نستخدم عنوان IP بصورة مشفّرة ولمدة قصيرة لتحديد عدد الطلبات المتكررة." },
  { title: "القياس", text: "قد نستخدم Google Analytics لمعرفة عدد الزيارات والصفحات الأكثر قراءة، وهو يستخدم ملفات تعريف الارتباط عند تفعيله." },
  { title: "طلب حذف بياناتك", text: `أرسل لنا على واتساب أو اتصل على ${site.phone} واطلب حذف بيانات طلبك.` },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="سياسة الخصوصية" crumbs={[{ name: "سياسة الخصوصية", path: "/privacy" }]} />
      <div className="wrap max-w-3xl! py-14 lg:py-20">
        {items.map((i) => <section key={i.title} className="mb-9"><h2 className="text-2xl">{i.title}</h2><p className="mt-2 text-lead text-muted">{i.text}</p></section>)}
      </div>
    </>
  );
}
