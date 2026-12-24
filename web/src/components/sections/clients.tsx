import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { testimonials } from "@/data/content";
import { clients, projects } from "@/data/portfolio";

/** آراء العملاء تظهر عند توفر آراء حقيقية. وحتى ذلك الحين نعرض ما نفذناه لكل عميل. */
export function Clients() {
  const rows = clients.map((client) => ({ client, items: projects.filter((p) => p.client === client) }));
  return (
    <section aria-labelledby="clients-title" className="section bg-white">
      <div className="wrap">
        {testimonials.length > 0 ? (
          <>
            <h2 id="clients-title" className="text-title">ماذا يقول عملاؤنا؟</h2>
            <ul className="my-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <li key={t.name + t.quote}>
                  <figure className="border-t-[7px] border-sun pt-6">
                    <blockquote className="text-lead">{t.quote}</blockquote>
                    <figcaption className="mt-5"><b className="block">{t.name}</b><span className="text-muted">{t.role}</span></figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="mb-10 max-w-2xl">
            <h2 id="clients-title" className="text-title">عملاء وثقوا بنا، وشغلهم أمامك</h2>
            <p className="mt-4 text-lead text-muted">افتح ما نفذناه لكل عميل، وجرّب المواقع بنفسك قبل أن تطلب.</p>
          </div>
        )}
        <ul>
          {rows.map(({ client, items }) => (
            <li key={client} className="reveal grid items-baseline gap-x-10 gap-y-1 border-t border-line py-5 md:grid-cols-[1fr_1.4fr]">
              <h3 className="text-[clamp(1.4rem,1.1rem+1.4vw,2.25rem)] leading-normal">{client}</h3>
              <ul className="flex flex-wrap gap-x-7">
                {items.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/portfolio/${p.slug}`} className="group inline-flex min-h-11 items-center gap-1.5 font-medium text-muted transition-colors hover:text-ink">
                      {p.title}
                      <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
