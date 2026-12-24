import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Pole } from "@/components/ui/pole";

export const metadata: Metadata = { title: "الصفحة غير موجودة", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="wrap grid items-end gap-8 pt-12 md:grid-cols-2">
        <div className="pb-14 md:self-center">
          <h1 className="text-title">هذا البنر فارغ</h1>
          <p className="mt-4 text-lead text-muted">الصفحة التي تبحث عنها انتقلت أو أن الرابط غير صحيح.</p>
          <div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="/">الصفحة الرئيسية</ButtonLink><ButtonLink href="/portfolio" variant="outline">أعمالنا</ButtonLink></div>
        </div>
        <div className="flex justify-center">
          <Pole width="230px" height="440px" ratio="4/5"><span className="grid size-full place-items-center bg-sun text-6xl font-bold">404</span></Pole>
        </div>
      </div>
      <div className="h-24 bg-ink" />
    </section>
  );
}
