import { Suspense } from "react";
import { PortfolioBrowser, PortfolioGrid } from "@/components/portfolio/portfolio-browser";
import { Cta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { pages } from "@/data/content";
import { works } from "@/data/portfolio";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(pages.portfolio);

export default function PortfolioPage() {
  return (
    <>
      <PageHero title="أعمالنا تتكلم عنا" crumbs={[{ name: "أعمالنا", path: "/portfolio" }]}>
        <p className="mt-6 max-w-2xl text-lead text-muted">بوستات ولافتات ومواقع وهويات صممناها. اضغط على أي عمل لتراه بحجمه الكامل وتقرأ تفاصيله.</p>
      </PageHero>
      <section aria-label="معرض الأعمال" className="bg-white pt-12 pb-16 lg:pb-24">
        <h2 className="sr-only">معرض الأعمال</h2>
        <div className="wrap">
          <Suspense fallback={<PortfolioGrid items={works} active="all" />}><PortfolioBrowser items={works} /></Suspense>
        </div>
      </section>
      <Cta title="أعجبك عمل من هذه الأعمال؟" text="أخبرنا أيها أعجبك وما نشاطك، ونبدأ من هنا." />
    </>
  );
}
