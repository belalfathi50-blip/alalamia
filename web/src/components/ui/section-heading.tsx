import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({ id, title, children, className }: { id?: string; title: string; children?: ReactNode; className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 id={id} className="text-title">{title}</h2>
      {children && <p className="mt-4 text-lead text-muted">{children}</p>}
    </div>
  );
}
