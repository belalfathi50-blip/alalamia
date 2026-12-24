import { ArrowLeft } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import moloukDesktop from "@/assets/works/molouk-site-desktop.webp";
import homeCam from "@/assets/works/poster-home-cam.webp";
import signPoles from "@/assets/works/sign-poles.webp";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";
import type { BannerTone, ServiceSlug } from "@/types";

const panelTone: Record<BannerTone, string> = {
  sun: "bg-sun text-ink",
  white: "bg-white text-ink border-y-2 border-ink",
  cobalt: "on-dark bg-cobalt text-white",
};
const covers: Record<ServiceSlug, StaticImageData> = {
  "advertising-signs": signPoles,
  "social-media-design": homeCam,
  "web-design": moloukDesktop,
};

/** بنرات الشعار الثلاثة بحجم الشاشة، بنر لكل خدمة */
export function ServicePanels({ heading: Heading = "h3", exclude }: { heading?: "h2" | "h3"; exclude?: ServiceSlug }) {
  const list = services.filter((s) => s.slug !== exclude);
  return (
    <ul className="flex flex-col lg:flex-row">
      {list.map((s) => (
        <li key={s.slug} className="min-w-0 flex-1 transition-[flex-grow] duration-500 ease-out-soft lg:hover:grow-[1.18]">
          <Link href={s.seo.path} className={cn("group flex h-full flex-col focus-visible:-outline-offset-8", panelTone[s.tone])}>
            <span className="flex flex-1 flex-col px-5 pt-12 pb-9 sm:px-10 lg:px-9 lg:pt-16 2xl:px-14">
              <Heading className="text-[clamp(1.6rem,1.2rem+1.5vw,2.5rem)] leading-snug">{s.name}</Heading>
              <span className="mt-4 max-w-md text-lead">{s.short}</span>
              <span className="mt-6 flex flex-wrap gap-x-5 gap-y-1 font-medium">
                {s.highlights.map((h) => <span key={h}>{h}</span>)}
              </span>
              <span className="mt-auto flex items-center gap-3 pt-9 font-semibold">
                تفاصيل الخدمة
                <ArrowLeft className="size-5 transition-transform duration-300 group-hover:-translate-x-2" aria-hidden="true" />
              </span>
            </span>
            <span className="relative block aspect-[16/10] overflow-hidden">
              <Image src={covers[s.slug]} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" quality={70} className={cn("object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]", s.slug === "advertising-signs" ? "object-[50%_38%]" : "object-top")} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
