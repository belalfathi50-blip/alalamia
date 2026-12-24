import Image, { type StaticImageData } from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Pole } from "@/components/ui/pole";
import carpet from "@/assets/works/poster-carpet.webp";
import sea from "@/assets/works/poster-sea.webp";
import wanted from "@/assets/works/poster-wanted.webp";
import { site } from "@/data/site";

const banners: { src: StaticImageData; alt: string }[] = [
  { src: carpet, alt: "بوستر برجر لمطعم عمو لطفي من تصميم العالمية" },
  { src: sea, alt: "بوستر أسماك لمطعم ملوك البحر من تصميم العالمية" },
  { src: wanted, alt: "بوستر مطلوب للعدالة لمطعم عمو لطفي من تصميم العالمية" },
];

function Van() {
  return (
    <svg viewBox="0 0 150 88" className="van absolute right-[5%] bottom-[47px] hidden w-[132px] lg:block" aria-hidden="true">
      <path d="M16 6h108c12 0 18 7 20 19l4 27v14c0 5-3 8-8 8H10c-5 0-8-3-8-8V20C2 11 7 6 16 6Z" fill="#fff" />
      <path d="M2 54h146v12c0 5-3 8-8 8H10c-5 0-8-3-8-8Z" fill="#f9c038" />
      <path d="M14 18h26v22H14zM46 18h26v22H46zM78 18h26v22H78zM110 18h16c5 0 7 3 8 7l3 15h-27z" fill="#394eaa" />
      <g><circle cx="34" cy="74" r="13" fill="#3b3e47" /><circle cx="34" cy="74" r="5.5" fill="#dcdfe5" /><circle cx="114" cy="74" r="13" fill="#3b3e47" /><circle cx="114" cy="74" r="5.5" fill="#dcdfe5" /></g>
    </svg>
  );
}

/** شارع الشعار نفسه: الأعمدة تحمل أعمالاً حقيقية، والشريط الأسود هو الطريق */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="wrap grid items-end lg:min-h-[min(calc(100svh-76px),800px)] lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="relative z-10 pt-10 pb-10 sm:pt-16 lg:self-center lg:pt-6 lg:pb-52">
          <h1 className="text-display font-bold"><span className="lg:block">اسمك في الشارع،</span> <span className="lg:block">وعلى كل شاشة</span></h1>
          <p className="mt-5 max-w-[34rem] text-lead text-muted">
            {site.name}، شركة دعاية وإعلان في مصر. نصمم لافتتك، وصفحاتك على السوشيال ميديا، وموقعك الإلكتروني بهوية واحدة يعرفها عميلك.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">اطلب عرض سعر</ButtonLink>
            <ButtonLink href="/portfolio" variant="outline">شاهد أعمالنا</ButtonLink>
          </div>
        </div>
        <div className="relative z-10 h-[372px] sm:h-[470px] lg:h-[600px]">
          <div className="street-row [--banner:142px] sm:[--banner:176px] lg:[--banner:clamp(116px,11.4vw,162px)] absolute right-0 bottom-[46px] flex items-end gap-10 sm:gap-14 lg:right-auto lg:left-0 lg:gap-9 xl:gap-12">
            {banners.map((b, i) => (
              <Pole key={b.alt} width="var(--banner)" height={["clamp(312px, 37vw, 520px)", "clamp(326px, 40vw, 552px)", "clamp(312px, 37vw, 520px)"][i]!} ratio="4/5">
                <Image src={b.src} alt={b.alt} fill preload={i === 0} loading={i === 0 ? undefined : "eager"} sizes="(min-width: 1024px) 180px, 145px" quality={75} className="object-cover" />
              </Pole>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[104px] bg-ink lg:h-[150px]" aria-hidden="true">
        <div className="absolute inset-x-0 bottom-[38px] h-[9px] bg-white" />
        <Van />
      </div>
    </section>
  );
}
