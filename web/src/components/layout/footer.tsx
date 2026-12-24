import Link from "next/link";
import { FacebookIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/icons";
import { navLinks } from "@/data/content";
import { services } from "@/data/services";
import { site, whatsappUrl } from "@/data/site";
import { Logo } from "./logo";

const socials = [
  { href: site.social.facebook, label: "فيسبوك", Icon: FacebookIcon },
  { href: site.social.tiktok, label: "تيك توك", Icon: TikTokIcon },
  { href: whatsappUrl(), label: "واتساب", Icon: WhatsAppIcon },
];
const linkClass = "inline-block py-1.5 text-white/80 underline-offset-4 transition-colors hover:text-sun hover:underline";

export function Footer() {
  return (
    <footer className="on-dark bg-ink pb-24 text-white md:pb-10">
      <div className="wrap pt-16 sm:pt-20">
        <a href={`tel:${site.phoneIntl}`} className="group inline-block" aria-label={`اتصل على ${site.phone}`}>
          <span className="block text-white/80">اتصل أو أرسل رسالة في أي وقت</span>
          <span dir="ltr" className="mt-1 block text-[clamp(2.35rem,10vw,7.25rem)] leading-tight font-bold tracking-tight tabular-nums transition-colors group-hover:text-sun">{site.phone}</span>
        </a>
        <div className="mt-12 h-[7px] bg-white" aria-hidden="true" />
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-white/80">شركة دعاية وإعلان تصمم اللافتات وتصميمات السوشيال ميديا والمواقع الإلكترونية.</p>
            <p className="mt-3 text-white/80">{site.area}، {site.city}</p>
          </div>
          <nav aria-label="صفحات الموقع">
            <h2 className="mb-2 font-semibold">الموقع</h2>
            <ul>{navLinks.map((l) => <li key={l.href}><Link className={linkClass} href={l.href}>{l.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="الخدمات">
            <h2 className="mb-2 font-semibold">الخدمات</h2>
            <ul>{services.map((s) => <li key={s.slug}><Link className={linkClass} href={s.seo.path}>{s.name}</Link></li>)}</ul>
          </nav>
          <div>
            <h2 className="mb-2 font-semibold">تابعنا</h2>
            <ul>
              {socials.map(({ href, label, Icon }) => (
                <li key={label}><a className={`${linkClass} !inline-flex items-center gap-2.5`} href={href} target="_blank" rel="noopener noreferrer"><Icon className="size-[18px]" />{label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-6 text-sm text-white/80">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <Link href="/privacy" className="py-1.5 underline-offset-4 hover:underline">سياسة الخصوصية</Link>
        </div>
      </div>
    </footer>
  );
}
