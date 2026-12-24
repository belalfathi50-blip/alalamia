import { Cta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { Process } from "@/components/sections/process";
import { ServicePanels } from "@/components/sections/service-panels";
import { WhyUs } from "@/components/sections/why-us";
import { pages } from "@/data/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(pages.services);

export default function ServicesPage() {
  return (
    <>
      <PageHero title="ثلاث خدمات، وصورة واحدة عن نشاطك" label="خدمات التسويق والإعلان" crumbs={[{ name: "خدماتنا", path: "/services" }]}>
        <p className="mt-6 max-w-2xl text-lead text-muted">العميل يمر أمام لافتتك، ثم يبحث عنك على السوشيال ميديا، ثم يفتح موقعك. نصمم المحطات الثلاث معاً حتى يعرف أنه في المكان نفسه.</p>
      </PageHero>
      <ServicePanels heading="h2" />
      <WhyUs title="ما الذي يجمع الخدمات الثلاث؟" />
      <Process />
      <Cta title="لا تعرف من أين تبدأ؟" text="أخبرنا بنوع نشاطك، ونقترح عليك الخدمة التي تستحق أن تبدأ بها." />
    </>
  );
}
