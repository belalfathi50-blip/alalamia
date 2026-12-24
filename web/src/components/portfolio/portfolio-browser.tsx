"use client";
import { useSearchParams } from "next/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { categoryLabels } from "@/data/category-labels";
import { cn } from "@/lib/utils";
import type { WorkCategory, WorkItem } from "@/types";
import { Gallery } from "./gallery";

type Filter = WorkCategory | "all";
const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "كل الأعمال" },
  ...(Object.entries(categoryLabels) as [WorkCategory, string][]).map(([value, label]) => ({ value, label })),
];

export function PortfolioGrid({ items, active, onSelect }: { items: WorkItem[]; active: Filter; onSelect?: (f: Filter) => void }) {
  const shown = active === "all" ? items : items.filter((i) => i.project.category === active);
  return (
    <>
      <div role="group" aria-label="تصنيف الأعمال" className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={active === f.value}
            onClick={() => onSelect?.(f.value)}
            className={cn("min-h-11 rounded-sign border-[1.5px] border-ink px-4 text-[15px] font-medium transition-colors", active === f.value ? "bg-ink text-white" : "hover:bg-sun")}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{`عدد الأعمال المعروضة: ${shown.length}`}</p>
      {shown.length ? (
        <Gallery key={active} items={shown} />
      ) : (
        <div className="border-2 border-dashed border-line p-10 text-center">
          <p className="text-lead">لا توجد أعمال منشورة في هذا القسم بعد.</p>
          <ButtonLink href="/contact" className="mt-6">اسألنا عن نماذج</ButtonLink>
        </div>
      )}
    </>
  );
}

/** التصنيف محفوظ في الرابط ?type= ليسهل إرساله ومشاركته */
export function PortfolioBrowser({ items }: { items: WorkItem[] }) {
  const param = useSearchParams().get("type");
  const active: Filter = param && param in categoryLabels ? (param as WorkCategory) : "all";
  const select = (f: Filter) => window.history.replaceState(null, "", f === "all" ? "/portfolio" : `/portfolio?type=${f}`);
  return <PortfolioGrid items={items} active={active} onSelect={select} />;
}
