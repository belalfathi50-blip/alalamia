import { processSteps } from "@/data/content";

/** الشريط الأسود والخط الأبيض من الشعار، والمحطات على شكل طاولته الدائرية */
export function Process({ title = "أربع محطات من الفكرة إلى التسليم" }: { title?: string }) {
  return (
    <section aria-labelledby="process-title" className="on-dark section overflow-hidden bg-ink text-white">
      <div className="wrap">
        <h2 id="process-title" className="max-w-2xl text-title">{title}</h2>
        <ol className="relative mt-12 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          <li aria-hidden="true" role="presentation" className="draw-line absolute top-[25px] -left-[50vw] right-0 hidden h-[9px] bg-white lg:block" />
          <li aria-hidden="true" role="presentation" className="absolute top-0 right-[25px] -bottom-[40vh] w-[9px] bg-white lg:hidden" />
          {processSteps.map((s, i) => (
            <li key={s.title} className="relative flex gap-6 lg:block">
              <span aria-hidden="true" className="relative z-10 grid size-[59px] shrink-0 place-items-center rounded-full border-[9px] border-white bg-ink text-lg font-bold">{i + 1}</span>
              <div className="lg:mt-7">
                <h3 className="text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 max-w-[18rem] text-white/80">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
