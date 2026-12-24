"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { buttonBase, ButtonLink, buttonVariants } from "@/components/ui/button-link";
import { WhatsAppIcon } from "@/components/ui/icons";
import { quoteServiceOptions } from "@/data/services";
import { whatsappUrl } from "@/data/site";
import { quoteSchema, serviceLabel, type Quote, type QuoteInput, type QuoteResponse } from "@/lib/quote-schema";
import { cn } from "@/lib/utils";

type State = { status: "idle" } | { status: "error"; message: string; data: Quote } | { status: "sent"; ref: string; name: string };

const errorMessages: Record<string, string> = {
  rate_limited: "وصلنا منك أكثر من طلب خلال وقت قصير. انتظر عشر دقائق، أو أرسل طلبك الآن على واتساب.",
  spam: "لم نتمكن من التحقق من الطلب. انتظر لحظات ثم أعد الإرسال، أو أرسله على واتساب.",
  invalid: "بعض البيانات تحتاج إلى مراجعة. صححها ثم أعد الإرسال.",
};
const defaultError = "لم يصلنا طلبك بسبب مشكلة في الإرسال، وبياناتك ما زالت في النموذج. أعد المحاولة، أو أرسل الطلب نفسه على واتساب.";

const toMessage = (d: Quote) =>
  ["السلام عليكم، أريد عرض سعر.", `الاسم: ${d.name}`, `الهاتف: ${d.phone}`, ...(d.email ? [`البريد: ${d.email}`] : []), `الخدمة: ${serviceLabel(d.service)}`, `التفاصيل: ${d.details}`].join("\n");

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label}{optional && <span className="font-normal text-muted"> (اختياري)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm font-medium text-danger"><CircleAlert className="size-4 shrink-0" aria-hidden="true" />{error}</p>}
    </div>
  );
}

export function QuoteForm({ defaultService = "" }: { defaultService?: string }) {
  const [state, setState] = useState<State>({ status: "idle" });
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const { register, handleSubmit, setError, reset, formState: { errors, isSubmitting } } = useForm<QuoteInput, unknown, Quote>({
    resolver: zodResolver(quoteSchema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", email: "", service: defaultService, details: "" },
  });

  useEffect(() => { startedAt.current = performance.now(); }, []);
  useEffect(() => { if (state.status !== "idle") resultRef.current?.focus(); }, [state]);

  const onSubmit = async (data: Quote) => {
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, company_website: honeypot.current?.value ?? "", elapsed: performance.now() - startedAt.current }),
      });
      const body = (await res.json()) as QuoteResponse;
      if (body.ok) {
        window.gtag?.("event", "generate_lead", { service: data.service });
        setState({ status: "sent", ref: body.ref, name: data.name });
        return;
      }
      for (const [field, message] of Object.entries(body.fields ?? {})) {
        if (field in data) setError(field as FieldPath<QuoteInput>, { message });
      }
      setState({ status: "error", message: errorMessages[body.code] ?? defaultError, data });
    } catch {
      setState({ status: "error", message: defaultError, data });
    }
  };

  if (state.status === "sent") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="border-t-[9px] border-sun bg-paper p-7 outline-none sm:p-10">
        <CircleCheck className="size-12" aria-hidden="true" />
        <h2 className="mt-5 text-title">وصلنا طلبك، شكراً {state.name}</h2>
        <p className="mt-3 text-lead text-muted">سنراجع التفاصيل ونتواصل معك على الرقم الذي كتبته.</p>
        <p className="mt-6">رقم طلبك: <b dir="ltr" className="text-xl tabular-nums">{state.ref}</b></p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={whatsappUrl(`السلام عليكم، أرسلت طلب عرض سعر من الموقع برقم ${state.ref}.`)}><WhatsAppIcon className="size-5" />أرسل صوراً على واتساب</ButtonLink>
          <button type="button" className={cn(buttonBase, buttonVariants.outline)} onClick={() => { reset(); startedAt.current = performance.now(); setState({ status: "idle" }); }}>طلب جديد</button>
        </div>
      </div>
    );
  }

  const aria = (name: keyof QuoteInput) => ({ "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `${name}-error` : undefined });

  return (
    <form method="post" onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate className="grid gap-6" aria-label="طلب عرض سعر">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="الاسم" error={errors.name?.message}>
          <input id="name" autoComplete="name" className="field" {...aria("name")} {...register("name")} />
        </Field>
        <Field id="phone" label="رقم الهاتف" error={errors.phone?.message}>
          <input id="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className="field text-right" placeholder="01xxxxxxxxx" {...aria("phone")} {...register("phone")} />
        </Field>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="email" label="البريد الإلكتروني" optional error={errors.email?.message}>
          <input id="email" type="email" autoComplete="email" dir="ltr" className="field text-right" {...aria("email")} {...register("email")} />
        </Field>
        <Field id="service" label="نوع الخدمة المطلوبة" error={errors.service?.message}>
          <select id="service" className="field" {...aria("service")} {...register("service")}>
            <option value="">اختر الخدمة</option>
            {quoteServiceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </Field>
      </div>
      <Field id="details" label="تفاصيل المشروع" error={errors.details?.message}>
        <textarea id="details" rows={6} className="field resize-y" placeholder="ما نشاطك؟ وماذا تحتاج؟ وهل لديك مقاس أو موعد أو ميزانية محددة؟" {...aria("details")} {...register("details")} />
      </Field>
      <div aria-hidden="true" className="absolute size-px overflow-hidden [clip-path:inset(50%)]">
        <label htmlFor="company_website">اترك هذا الحقل فارغاً</label>
        <input ref={honeypot} id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.status === "error" && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="border-s-[6px] border-danger bg-[#fdf1f0] p-5 outline-none">
          <p className="font-medium">{state.message}</p>
          <a href={whatsappUrl(toMessage(state.data))} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4"><WhatsAppIcon className="size-5" />إرسال الطلب على واتساب</a>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={isSubmitting} className={cn(buttonBase, buttonVariants.ink, "w-full disabled:opacity-70 sm:w-auto sm:min-w-52")}>
          {isSubmitting ? <><LoaderCircle className="size-5 animate-spin" aria-hidden="true" />جارٍ الإرسال</> : <><Send className="size-5 -scale-x-100" aria-hidden="true" />أرسل الطلب</>}
        </button>
        <p className="text-sm text-muted">نستخدم بياناتك للرد على طلبك فقط.</p>
      </div>
    </form>
  );
}

/** يختار الخدمة تلقائياً من الرابط: /contact?service=web-design */
export function QuoteFormFromUrl() {
  const service = useSearchParams().get("service") ?? "";
  return <QuoteForm defaultService={quoteServiceOptions.some((o) => o.value === service) ? service : ""} />;
}
