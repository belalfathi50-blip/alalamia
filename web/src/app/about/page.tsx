import { Cta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { Process } from "@/components/sections/process";
import { WhyUs } from "@/components/sections/why-us";
import { LogoBanner } from "@/components/ui/logo-banner";
import { pages, values } from "@/data/content";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(pages.about);

export default function AboutPage() {
  return (
    <>
      <PageHero title="نبدأ من الشارع، ونصل إلى الشاشة" label="من نحن؟" crumbs={[{ name: "من نحن", path: "/about" }]} />
      <LogoBanner preload />
      <section aria-labelledby="who-title" className="section bg-white">
        <div className="wrap grid gap-6 md:grid-cols-[1fr_1.7fr] md:gap-16 lg:gap-20">
          <h2 id="who-title" className="text-title">شعارنا يحكي ما نفعله</h2>
          <div className="space-y-5 text-lead text-muted">
            <p>{site.name} شركة دعاية وإعلان من {site.area}، بإدارة {site.founder}. نصمم اللافتات الإعلانية وتصميمات السوشيال ميديا والهوية البصرية والمواقع الإلكترونية للمحلات والمطاعم والشركات.</p>
            <p>في الشعار شارع عليه أعمدة ولافتات، وفي نهايته طاولة مستديرة عليها التصميمات والموقع والمنيو. هذه طريقتنا فعلاً: كل ما يراه عميلك عنك يخرج من طاولة واحدة، فيظهر متناسقاً أينما كان.</p>
          </div>
        </div>
      </section>
      <section aria-label="الرؤية والرسالة" className="grid lg:grid-cols-2">
        <div className="bg-sun px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
          <h2 className="text-title">رؤيتنا</h2>
          <p className="mt-5 max-w-xl text-lead">أن يحصل كل نشاط، مهما كان حجمه، على صورة احترافية تجعله معروفاً في منطقته وعلى الإنترنت.</p>
        </div>
        <div className="bg-cobalt px-5 py-16 text-white sm:px-10 lg:px-16 lg:py-24">
          <h2 className="text-title">رسالتنا</h2>
          <p className="mt-5 max-w-xl text-lead">أن نحوّل ما يميز نشاطك إلى رسالة بسيطة، ثم ننفذها بإتقان على اللافتة والبوست والموقع، حتى يصل العميل إلى زر الطلب.</p>
        </div>
      </section>
      <section aria-labelledby="values-title" className="section bg-white">
        <div className="wrap">
          <h2 id="values-title" className="text-title">قيمنا</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => <li key={v.title} className="border-t-2 border-ink pt-5"><h3 className="text-xl font-semibold">{v.title}</h3><p className="mt-2 text-muted">{v.text}</p></li>)}
          </ul>
        </div>
      </section>
      <Process title="أسلوبنا في تنفيذ المشاريع" />
      <WhyUs title="لماذا العالمية؟" />
      <Cta title="عرّفنا على نشاطك أيضاً" />
    </>
  );
}
