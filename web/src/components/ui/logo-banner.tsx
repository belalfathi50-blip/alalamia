import Image from "next/image";
import logoFull from "@/assets/brand/logo-full.webp";
import { site } from "@/data/site";

/** الشعار الكامل كما هو، مع مدّ شريطه الأسود خلفه حتى حافة الشاشات العريضة */
export function LogoBanner({ preload = false }: { preload?: boolean }) {
  return (
    <div className="relative bg-paper">
      <div aria-hidden="true" className="absolute inset-x-0 top-[35.39%] h-[20.13%] bg-ink" />
      <Image src={logoFull} alt={`شعار ${site.name}: شارع وأعمدة إنارة وطاولة عمل مستديرة`} preload={preload} sizes="(min-width: 1640px) 1640px, 100vw" quality={88} className="relative mx-auto h-auto w-full max-w-[1640px]" />
    </div>
  );
}
