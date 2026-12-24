import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { works } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const layout = [
  { id: "molouk-elbahr-website-0", box: "sm:col-span-2 lg:col-span-8", ratio: "aspect-[16/10]" },
  { id: "koshary-elghobashy-new-year-0", box: "sm:col-span-2 lg:col-span-4 lg:order-3 lg:col-start-1", ratio: "aspect-[16/9] lg:aspect-[4/3]" },
  { id: "amo-lotfy-social-media-2", box: "lg:col-span-4", ratio: "aspect-[4/5] lg:aspect-auto lg:h-full" },
  { id: "security-camera-ads-0", box: "lg:col-span-4 lg:order-4", ratio: "aspect-[4/5] lg:aspect-[4/3]" },
  { id: "amo-lotfy-menu-0", box: "sm:col-span-2 lg:col-span-4 lg:order-5", ratio: "aspect-[4/3]" },
];

export function FeaturedWork() {
  return (
    <section aria-labelledby="work-title" className="section bg-paper">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="work-title" title="أعمال نفذناها، لا صور جاهزة">بوستات ومواقع ومنيوهات لعملاء حقيقيين.</SectionHeading>
          <ButtonLink href="/portfolio" variant="outline">كل الأعمال</ButtonLink>
        </div>
        <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8">
          {layout.map(({ id, box, ratio }) => {
            const item = works.find((w) => w.id === id);
            if (!item) return null;
            return (
              <li key={id} className={cn("reveal", box)}>
                <Link href={`/portfolio/${item.project.slug}`} className="group flex h-full flex-col">
                  <span className={cn("relative block flex-1 overflow-hidden bg-line", ratio)}>
                    <Image src={item.src} alt={item.alt} fill placeholder="blur" sizes={box.includes("col-span-8") ? "(min-width: 1024px) 820px, 92vw" : "(min-width: 1024px) 400px, 92vw"} quality={75} className="object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-[1.025]" />
                  </span>
                  <span className="mt-3 block font-semibold">{item.project.title}</span>
                  <span className="block text-sm text-muted">{item.project.type}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
