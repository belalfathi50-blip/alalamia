import Link from "next/link";
import { LogoBanner } from "@/components/ui/logo-banner";
import { site } from "@/data/site";

export function AboutIntro() {
  return (
    <section aria-labelledby="about-title" className="bg-paper">
      <LogoBanner />
      <div className="wrap grid gap-6 pt-6 pb-20 md:grid-cols-[1fr_1.25fr] md:gap-16 lg:pt-4 lg:pb-28">
        <h2 id="about-title" className="text-title">طاولة واحدة يجتمع حولها كل شغلك</h2>
        <div className="text-lead text-muted">
          <p>
            {site.shortName} شركة دعاية وإعلان من {site.area}، بإدارة {site.founder}. نرى أن اللافتة والبوست والموقع يجب أن تقول الشيء نفسه، لذلك نصممها معاً حتى يعرفك العميل أينما رآك.
          </p>
          <Link href="/about" className="mt-5 inline-block py-2 font-semibold text-ink underline decoration-sun decoration-4 underline-offset-8 hover:decoration-ink">تعرّف علينا أكثر</Link>
        </div>
      </div>
    </section>
  );
}
