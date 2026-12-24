import { ButtonLink } from "@/components/ui/button-link";
import { WhatsAppIcon } from "@/components/ui/icons";
import { whatsappUrl } from "@/data/site";

interface Props {
  title?: string;
  text?: string;
  href?: string;
  message?: string;
}

export function Cta({
  title = "المشروع القادم على هذا البنر مشروعك",
  text = "أرسل لنا فكرتك أو صورة المكان، ونرد عليك بخطة وعرض سعر.",
  href = "/contact",
  message,
}: Props) {
  return (
    <section aria-labelledby="cta-title" className="bg-sun">
      <div className="wrap grid items-end gap-9 py-20 lg:grid-cols-[1.5fr_1fr] lg:py-28">
        <div>
          <h2 id="cta-title" className="text-[clamp(2.1rem,1.3rem+3.6vw,4.25rem)] leading-[1.3]">{title}</h2>
          <p className="mt-5 max-w-xl text-lead">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <ButtonLink href={href}>اطلب عرض سعر</ButtonLink>
          <ButtonLink href={whatsappUrl(message)} variant="outline"><WhatsAppIcon className="size-5" />راسلنا على واتساب</ButtonLink>
        </div>
      </div>
    </section>
  );
}
