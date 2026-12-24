"use client";
import { ChevronDown, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { navLinks } from "@/data/content";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";
import type { BannerTone } from "@/types";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

export interface ServiceNavItem {
  href: string;
  name: string;
  short: string;
  tone: BannerTone;
}

export const toneSwatch: Record<BannerTone, string> = {
  sun: "bg-sun",
  white: "bg-white border-2 border-ink",
  cobalt: "bg-cobalt",
};

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

export function Header({ services }: { services: ServiceNavItem[] }) {
  const pathname = usePathname();
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const hover = (next: boolean) => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(next), next ? 60 : 180);
  };

  return (
    // المساحة محجوزة بارتفاع ثابت، فلا يتحرك المحتوى عند تغيّر شكل الشريط
    <header className="h-[76px]">
      <div className={cn("fixed inset-x-0 top-0 z-50 transition-[padding] duration-300 ease-out-soft", scrolled ? "px-3 pt-2.5 sm:px-5" : "")}>
        <div
          className={cn(
            "mx-auto border transition-[max-width,border-color,background-color,border-radius] duration-300 ease-out-soft",
            scrolled ? "max-w-[1180px] rounded-md border-line bg-white/92 backdrop-blur-md" : "max-w-[2600px] border-transparent bg-white",
          )}
        >
          <div className={cn("mx-auto flex max-w-[1240px] items-center justify-between gap-4 transition-[height,padding] duration-300", scrolled ? "h-[66px] px-3" : "h-[76px] px-5")}>
            <Logo />

            <nav aria-label="التنقل الرئيسي" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {navLinks.map((link) => {
                  const active = isActive(pathname, link.href);
                  const linkClass = cn(
                    "relative flex h-12 items-center px-3.5 text-[15px] font-medium after:absolute after:inset-x-3.5 after:bottom-1.5 after:h-[3px] after:origin-right after:bg-ink after:transition-transform after:duration-300",
                    active ? "font-bold after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                  );
                  if (link.href !== "/services") {
                    return (
                      <li key={link.href}>
                        <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={linkClass}>{link.label}</Link>
                      </li>
                    );
                  }
                  return (
                    <li
                      key={link.href}
                      className="relative flex items-center"
                      onPointerEnter={(e) => e.pointerType === "mouse" && hover(true)}
                      onPointerLeave={(e) => e.pointerType === "mouse" && hover(false)}
                      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
                      onKeyDown={(e) => {
                        if (e.key === "Escape" && open) {
                          setOpen(false);
                          triggerRef.current?.focus();
                        }
                      }}
                    >
                      <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={cn(linkClass, "pe-1 after:end-1")} onClick={() => setOpen(false)}>{link.label}</Link>
                      <button
                        ref={triggerRef}
                        type="button"
                        aria-expanded={open}
                        aria-controls="services-menu"
                        aria-label="عرض قائمة الخدمات"
                        onClick={() => { clearTimeout(closeTimer.current); setOpen((v) => !v); }}
                        className="grid h-11 w-8 place-items-center"
                      >
                        <ChevronDown className={cn("size-4 transition-transform duration-200", open && "rotate-180")} aria-hidden="true" />
                      </button>
                      <div
                        id="services-menu"
                        className={cn(
                          "absolute top-full right-0 w-[390px] pt-3 transition-[opacity,transform,visibility] duration-200 ease-out-soft",
                          open ? "visible opacity-100" : "invisible -translate-y-1.5 opacity-0",
                        )}
                      >
                        <ul className="rounded-md border border-line bg-white p-2 shadow-[0_18px_40px_-24px_rgb(22_23_28/0.45)]">
                          {services.map((s) => (
                            <li key={s.href}>
                              <Link
                                href={s.href}
                                onClick={() => setOpen(false)}
                                aria-current={pathname === s.href ? "page" : undefined}
                                className="flex gap-4 rounded-sign p-3 transition-colors hover:bg-paper"
                              >
                                <span aria-hidden="true" className={cn("mt-1 h-11 w-6 shrink-0", toneSwatch[s.tone])} />
                                <span>
                                  <span className="block font-semibold">{s.name}</span>
                                  <span className="block text-sm leading-relaxed text-muted">{s.short}</span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <ButtonLink href="/contact" variant="sun" className="min-h-11! px-3.5! text-sm! whitespace-nowrap max-[359px]:hidden sm:px-5! sm:text-[15px]!">اطلب عرض سعر</ButtonLink>
              <button
                type="button"
                aria-label="فتح القائمة"
                aria-haspopup="dialog"
                onClick={() => menuRef.current?.showModal()}
                className="grid size-11 place-items-center rounded-sign transition-colors hover:bg-paper lg:hidden"
              >
                <Menu className="size-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <MobileMenu ref={menuRef} services={services} pathname={pathname} />
    </header>
  );
}
