import { reasons } from "@/data/content";

export function WhyUs({ title = "لماذا تختار العالمية؟" }: { title?: string }) {
  return (
    <section aria-labelledby="why-title" className="section bg-white">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <h2 id="why-title" className="text-title lg:sticky lg:top-32 lg:self-start">{title}</h2>
        <dl>
          {reasons.map((r) => (
            <div key={r.title} className="reveal grid gap-2 border-t-2 border-ink py-7 sm:grid-cols-2 sm:gap-10 lg:py-9">
              <dt className="text-xl font-semibold sm:text-2xl sm:leading-relaxed">{r.title}</dt>
              <dd className="text-lead text-muted">{r.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
