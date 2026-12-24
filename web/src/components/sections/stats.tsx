import { stats } from "@/data/portfolio";

export function Stats() {
  return (
    <section aria-labelledby="stats-title" className="bg-paper py-16 lg:py-24">
      <div className="wrap">
        <h2 id="stats-title" className="text-title">أرقام تستطيع التأكد منها هنا</h2>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="max-w-[13rem] text-muted">{s.label}</dt>
              <dd className="text-[clamp(3.5rem,2rem+6vw,7rem)] leading-[1.15] font-bold tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
