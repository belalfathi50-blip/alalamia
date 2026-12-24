import { Plus } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema } from "@/lib/schema";
import type { QA } from "@/types";

/** details أصلي: يعمل بلوحة المفاتيح وبدون JavaScript، ومحتواه مقروء لمحركات البحث */
export function Faq({ items, title = "الأسئلة الشائعة", name = "faq" }: { items: QA[]; title?: string; name?: string }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-white">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <h2 id="faq-title" className="text-title lg:sticky lg:top-32 lg:self-start">{title}</h2>
        <div className="border-b border-line">
          {items.map((q, i) => (
            <details key={q.question} name={name} open={i === 0} className="faq-item group border-t border-line">
              <summary className="flex list-none items-center justify-between gap-6 py-5 text-lg font-semibold">
                <h3 className="font-semibold">{q.question}</h3>
                <Plus className="size-6 shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="max-w-2xl pb-7 text-muted">{q.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqSchema(items)} />
    </section>
  );
}
