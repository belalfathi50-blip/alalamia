import { AboutIntro } from "@/components/sections/about-intro";
import { Clients } from "@/components/sections/clients";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { ServicePanels } from "@/components/sections/service-panels";
import { Stats } from "@/components/sections/stats";
import { WhyUs } from "@/components/sections/why-us";
import { faq, pages } from "@/data/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(pages.home, { absoluteTitle: true });

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <section aria-labelledby="services-title">
        <h2 id="services-title" className="sr-only">خدمات العالمية للدعاية والإعلان</h2>
        <ServicePanels />
      </section>
      <WhyUs />
      <FeaturedWork />
      <Process />
      <Clients />
      <Stats />
      <Faq items={faq} />
      <Cta />
    </>
  );
}
