import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PoleProps {
  /** عرض البنر مع العمود، بالبكسل أو clamp() */
  width: string;
  height: string;
  /** نسبة أبعاد البنر، مثل 4/5 */
  ratio: string;
  children: ReactNode;
  className?: string;
}

/** عمود الإنارة الموجود في الشعار، ويحمل أي محتوى على بنره */
export function Pole({ width, height, ratio, children, className }: PoleProps) {
  return (
    <div className={cn("pole", className)} style={{ "--w": width, "--h": height } as CSSProperties}>
      <svg className="pole-lamp" viewBox="0 0 104 30" aria-hidden="true">
        <path d="M52 27 20 11M52 27l32-16" stroke="#b9bdc6" strokeWidth="4" strokeLinecap="round" />
        <path d="m3 6 20 4.5M101 6 81 10.5" stroke="#3b3e47" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <div className="pole-post" />
      <div className="pole-base" />
      <div className="pole-banner" style={{ aspectRatio: ratio }}>{children}</div>
      <span className="pole-clamp" style={{ top: 64 }} />
      <span className="pole-clamp" style={{ top: `calc(58px + (${width} - 15px) / (${ratio}) - 12px)` }} />
    </div>
  );
}
