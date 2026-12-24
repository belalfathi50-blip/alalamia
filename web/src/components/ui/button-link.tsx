import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = {
  ink: "bg-ink text-white hover:bg-ink-2",
  sun: "bg-sun text-ink hover:bg-sun-2",
  white: "bg-white text-ink hover:bg-paper",
  outline: "border-[1.5px] border-current hover:bg-ink hover:border-ink hover:text-white",
  outlineLight: "border-[1.5px] border-white/55 text-white hover:bg-white hover:text-ink",
} as const;

export const buttonBase =
  "inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sign px-6 text-base font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.98]";

type Props = ComponentProps<typeof Link> & { variant?: keyof typeof buttonVariants };

/** رابط بشكل زر. الروابط الخارجية تفتح في تبويب جديد. */
export function ButtonLink({ variant = "ink", className, href, ...props }: Props) {
  const classes = cn(buttonBase, buttonVariants[variant], className);
  if (typeof href === "string" && /^(https?:|tel:)/.test(href)) {
    const external = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return <a href={href} className={classes} {...external} aria-label={props["aria-label"]}>{props.children}</a>;
  }
  return <Link href={href} className={classes} {...props} />;
}
