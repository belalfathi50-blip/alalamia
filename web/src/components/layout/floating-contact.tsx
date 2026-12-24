"use client";
import { Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/icons";
import { site, whatsappUrl } from "@/data/site";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";

/** موبايل: شريط سفلي يظهر بعد تجاوز الواجهة. كمبيوتر: زر واتساب عائم. */
export function FloatingContact() {
  const visible = useScrolled(520);
  const onContact = usePathname() === "/contact";

  return (
    <aside aria-label="تواصل سريع">
      {!onContact && (
        <div
          inert={!visible}
          className={cn(
            "on-dark fixed inset-x-0 bottom-0 z-40 flex border-t border-white/15 bg-ink pb-[env(safe-area-inset-bottom)] text-white transition-transform duration-300 ease-out-soft md:hidden",
            visible ? "" : "translate-y-full",
          )}
        >
          <a href={`tel:${site.phoneIntl}`} className="flex h-14 flex-1 items-center justify-center gap-2 text-sm font-medium"><Phone className="size-[18px]" aria-hidden="true" />اتصال</a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex h-14 flex-1 items-center justify-center gap-2 border-s border-white/15 text-sm font-medium"><WhatsAppIcon className="size-5" />واتساب</a>
          <Link href="/contact" className="flex h-14 flex-[1.35] items-center justify-center bg-sun text-sm font-bold text-ink">اطلب عرض سعر</Link>
        </div>
      )}
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا على واتساب"
        className="fixed bottom-6 left-6 z-40 hidden size-14 place-items-center rounded-full bg-[#25d366] text-ink transition-transform duration-200 hover:scale-105 md:grid"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </aside>
  );
}
