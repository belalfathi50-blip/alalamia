import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { cn } from "@/lib/utils";
import type { BannerTone } from "@/types";

const tones: Record<BannerTone, string> = {
  sun: "bg-sun text-ink",
  white: "bg-paper text-ink",
  cobalt: "on-dark bg-cobalt text-white",
};

interface Props {
  tone?: BannerTone;
  title: string;
  /** يظهر فوق العنوان داخل h1 نفسه */
  label?: string;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
  aside?: ReactNode;
}

export function PageHero({ tone = "white", title, label, crumbs, children, aside }: Props) {
  return (
    <section className={cn("relative overflow-hidden", tones[tone])}>
      <div className={cn("wrap pt-6", aside ? "grid lg:grid-cols-[1.25fr_1fr] lg:gap-14" : "pb-14 lg:pb-20")}>
        <div className={cn("min-w-0", Boolean(aside) && "pb-12 lg:pb-28")}>
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-8 text-[clamp(2.2rem,1.4rem+3.6vw,4.4rem)] leading-[1.25] font-bold lg:mt-14">
            {label && <span className="mb-3 block text-xl leading-normal font-medium sm:text-2xl">{label}</span>}
            {title}
          </h1>
          {children}
        </div>
        {aside && <div className="min-w-0 self-end">{aside}</div>}
      </div>
    </section>
  );
}
