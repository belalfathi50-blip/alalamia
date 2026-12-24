import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/portfolio/gallery";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { ServicePanels } from "@/components/sections/service-panels";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Pole } from "@/components/ui/pole";
import { SectionHeading } from "@/components/ui/section-heading";
import { works, worksByCategory } from "@/data/portfolio";
import { getService, services } from "@/data/services";
import { whatsappUrl } from "@/data/site";
import { serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import type { ServiceSlug } from "@/types";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? buildMetadata(service.seo) : {};
}

const heroWork: Record<ServiceSlug, string[]> = {
  "advertising-signs": ["alalameya-pole-signs-0"],
  "social-media-design": ["amo-lotfy-social-media-2", "mandi-helwan-poster-0"],
  "web-design": ["amo-lotfy-website-1", "molouk-elbahr-website-1"],
};

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const related = worksByCategory(service.category).slice(0, 6);
  const hero = heroWork[service.slug].flatMap((id) => works.find((w) => w.id === id) ?? []);
  const single = hero.length === 1;
  const phone = service.slug === "web-design";
  const quoteHref = `/contact?service=${service.slug}`;
  const message = `السلام عليكم، أريد عرض سعر لخدمة ${service.name}.`;

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <PageHero
        tone={service.tone}
        label={service.name}
        title={service.headline}
        crumbs={[{ name: "خدماتنا", path: "/services" }, { name: service.name, path: service.seo.path }]}
        aside={
          <div className="flex items-end justify-center gap-8 min-[360px]:gap-12 sm:gap-16 lg:justify-end">
            {hero.map((w, i) => (
              <Pole key={w.id} width={single ? "clamp(230px, 30vw, 380px)" : "clamp(118px, 14.5vw, 196px)"} height={single ? "clamp(340px, 40vw, 520px)" : i ? "clamp(330px, 38vw, 500px)" : "clamp(350px, 41vw, 540px)"} ratio={single ? "1" : phone ? "390/800" : "4/5"}>
                <Image src={w.src} alt={w.alt} fill preload={i === 0} sizes={single ? "380px" : "200px"} quality={75} className="object-cover object-top" />
              </Pole>
            ))}
          </div>
        }
      >
        <p className="mt-6 max-w-2xl text-lead">{service.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={quoteHref} variant={service.tone === "cobalt" ? "sun" : "ink"}>اطلب هذه الخدمة</ButtonLink>
          <ButtonLink href={whatsappUrl(message)} variant={service.tone === "cobalt" ? "outlineLight" : "outline"}><WhatsAppIcon className="size-5" />اسأل على واتساب</ButtonLink>
        </div>
      </PageHero>

      <section aria-labelledby="includes-title" className="section bg-white">
        <div className="wrap">
          <SectionHeading id="includes-title" title="ماذا نقدم في هذه الخدمة؟" />
          <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {service.includes.map((item) => (
              <li key={item.title} className="border-t-2 border-ink pt-5 pb-10">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="on-dark section bg-ink text-white">
        <div className="wrap grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h2 id="approach-title" className="text-title">{service.approach.title}</h2>
            {service.approach.paragraphs.map((p) => <p key={p} className="mt-5 max-w-2xl text-lead text-white/85">{p}</p>)}
          </div>
          <ul className="self-end">
            {service.approach.points.map((p) => (
              <li key={p} className="flex items-start gap-3 border-t border-white/20 py-4 text-lg font-medium"><Check className="mt-1.5 size-5 shrink-0 text-sun" aria-hidden="true" />{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 1 && (
        <section aria-labelledby="related-title" className="section bg-paper">
          <div className="wrap">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <SectionHeading id="related-title" title="من أعمالنا في هذه الخدمة" />
              <ButtonLink href={`/portfolio?type=${service.category}`} variant="outline">معرض الأعمال</ButtonLink>
            </div>
            <Gallery items={related} />
          </div>
        </section>
      )}

      <Faq items={service.faq} title={`أسئلة عن ${service.name}`} />
      <section aria-labelledby="other-title">
        <h2 id="other-title" className="wrap pb-8 text-title">خدمات تكمّل هذه الخدمة</h2>
        <ServicePanels exclude={service.slug} />
      </section>
      <Cta href={quoteHref} message={message} title="جاهز لنبدأ؟" />
    </>
  );
}
