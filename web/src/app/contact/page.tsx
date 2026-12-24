import { Phone } from "lucide-react";
import { Suspense } from "react";
import { QuoteForm, QuoteFormFromUrl } from "@/components/forms/quote-form";
import { PageHero } from "@/components/sections/page-hero";
import { FacebookIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/icons";
import { pages } from "@/data/content";
import { site, whatsappUrl } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(pages.contact);

const channels = [
  { href: whatsappUrl(), label: "واتساب", value: site.phone, Icon: WhatsAppIcon },
  { href: `tel:${site.phoneIntl}`, label: "اتصال", value: site.phone, Icon: Phone },
  { href: site.social.facebook, label: "فيسبوك", value: "صفحة العالمية", Icon: FacebookIcon },
  { href: site.social.tiktok, label: "تيك توك", value: "@belalfathi30", Icon: TikTokIcon },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="اطلب عرض سعر" crumbs={[{ name: "تواصل معنا", path: "/contact" }]}>
        <p className="mt-6 max-w-2xl text-lead text-muted">خمسة حقول قصيرة تكفي لنفهم مشروعك. وإن كنت تفضل الكلام مباشرة، فالواتساب والهاتف أسرع.</p>
      </PageHero>
      <div className="wrap grid gap-16 py-14 lg:grid-cols-[1.7fr_1fr] lg:gap-20 lg:py-20">
        <section aria-label="نموذج طلب الخدمة">
          <Suspense fallback={<QuoteForm />}><QuoteFormFromUrl /></Suspense>
        </section>
        <aside aria-labelledby="direct-title" className="on-dark self-start bg-ink p-7 text-white sm:p-9">
          <h2 id="direct-title" className="text-2xl">تواصل مباشرة</h2>
          <ul className="mt-5">
            {channels.map(({ href, label, value, Icon }) => (
              <li key={label} className="border-t border-white/20">
                <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 py-4 transition-colors hover:text-sun">
                  <Icon className="size-6 shrink-0" aria-hidden="true" />
                  <span><span className="block text-sm text-white/80">{label}</span><span dir="auto" className="block text-lg font-semibold tabular-nums">{value}</span></span>
                </a>
              </li>
            ))}
          </ul>
          <dl className="mt-2 space-y-4 border-t border-white/20 pt-5">
            <div><dt className="text-sm text-white/80">الشركة</dt><dd className="font-semibold">{site.name}</dd></div>
            <div><dt className="text-sm text-white/80">المكان</dt><dd className="font-semibold">{site.area}، {site.city}</dd></div>
            <div><dt className="text-sm text-white/80">استقبال الرسائل</dt><dd className="font-semibold">24 ساعة</dd></div>
          </dl>
        </aside>
      </div>
    </>
  );
}
