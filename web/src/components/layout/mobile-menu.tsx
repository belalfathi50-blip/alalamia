"use client";
import { Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, type RefObject } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { WhatsAppIcon } from "@/components/ui/icons";
import { navLinks } from "@/data/content";
import { site, whatsappUrl } from "@/data/site";
import { cn } from "@/lib/utils";
import { toneSwatch, type ServiceNavItem } from "./header";
import { Logo } from "./logo";

interface Props {
  ref: RefObject<HTMLDialogElement | null>;
  services: ServiceNavItem[];
  pathname: string;
}

/** عنصر dialog أصلي: يحبس التركيز، ويغلق بزر Escape، ويعيد التركيز لزر الفتح */
export function MobileMenu({ ref, services, pathname }: Props) {
  const close = () => ref.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && ref.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [ref]);

  return (
    <dialog ref={ref} aria-label="القائمة الرئيسية" className="menu-sheet m-0 h-dvh max-h-none w-full max-w-none bg-white text-ink lg:hidden">
      <div className="flex min-h-full flex-col">
        <div className="flex h-[76px] shrink-0 items-center justify-between px-5">
          <Logo onClick={close} />
          <button type="button" aria-label="إغلاق القائمة" onClick={close} className="grid size-11 place-items-center rounded-sign hover:bg-paper">
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="قائمة الموبايل" className="flex-1 px-5 pt-3">
          <ul>
            {navLinks.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href} className="border-b border-line">
                  <Link href={link.href} onClick={close} aria-current={pathname === link.href ? "page" : undefined} className="flex min-h-14 items-center justify-between py-2 text-2xl font-semibold">
                    {link.label}
                    {active && <span aria-hidden="true" className="h-[5px] w-9 bg-sun" />}
                  </Link>
                  {link.href === "/services" && (
                    <ul className="pb-3">
                      {services.map((s) => (
                        <li key={s.href}>
                          <Link href={s.href} onClick={close} aria-current={pathname === s.href ? "page" : undefined} className="flex min-h-12 items-center gap-3.5 aria-[current]:font-bold">
                            <span aria-hidden="true" className={cn("h-7 w-4", toneSwatch[s.tone])} />
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="grid grid-cols-2 gap-3 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <ButtonLink href={`tel:${site.phoneIntl}`} variant="outline" className="px-3"><Phone className="size-5" aria-hidden="true" />اتصل بنا</ButtonLink>
          <ButtonLink href={whatsappUrl()} className="px-3"><WhatsAppIcon className="size-5" />واتساب</ButtonLink>
        </div>
      </div>
    </dialog>
  );
}
