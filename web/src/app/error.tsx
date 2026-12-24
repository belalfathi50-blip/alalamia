"use client";
import { buttonBase, ButtonLink, buttonVariants } from "@/components/ui/button-link";
import { whatsappUrl } from "@/data/site";
import { cn } from "@/lib/utils";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="section bg-paper">
      <div className="wrap">
        <h1 className="text-title">تعذّر عرض هذه الصفحة</h1>
        <p className="mt-4 max-w-xl text-lead text-muted">حدث خطأ أثناء التحميل. أعد المحاولة، وإذا تكرر الأمر فراسلنا على واتساب.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className={cn(buttonBase, buttonVariants.ink)}>إعادة المحاولة</button>
          <ButtonLink href={whatsappUrl("السلام عليكم، ظهر لي خطأ في الموقع.")} variant="outline">واتساب</ButtonLink>
        </div>
      </div>
    </section>
  );
}
