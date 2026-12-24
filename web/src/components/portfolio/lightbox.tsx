"use client";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { AnimatePresence, domAnimation, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { categoryLabels } from "@/data/category-labels";
import type { WorkItem } from "@/types";

interface Props {
  items: WorkItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  showProjectLink: boolean;
}

const navButton = "grid size-12 place-items-center rounded-sign bg-white/12 text-white transition-colors hover:bg-white hover:text-ink";

export function Lightbox({ items, index, onIndex, onClose, showProjectLink }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const swipeX = useRef<number | null>(null);
  const item = items[index];
  const go = (step: number) => onIndex((index + step + items.length) % items.length);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      dialog?.close();
    };
  }, []);

  if (!item) return null;
  const { project } = item;

  return (
    <dialog
      ref={ref}
      aria-label="عرض العمل"
      onClose={onClose}
      onKeyDown={(e) => {
        // في الاتجاه العربي السهم الأيسر يعني التالي
        if (e.key === "ArrowLeft") go(1);
        if (e.key === "ArrowRight") go(-1);
      }}
      className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-ink text-white"
    >
      <div className="flex min-h-full flex-col lg:h-full lg:flex-row">
        <div
          className="relative flex h-[62dvh] shrink-0 touch-pan-y items-center justify-center p-3 pt-16 lg:h-full lg:flex-1 lg:p-10"
          onPointerDown={(e) => { swipeX.current = e.clientX; }}
          onPointerUp={(e) => {
            const start = swipeX.current;
            swipeX.current = null;
            if (start === null || Math.abs(e.clientX - start) < 50) return;
            go(e.clientX > start ? 1 : -1);
          }}
        >
          <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
              <AnimatePresence mode="wait" initial={false}>
                <m.div key={item.id} initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="relative size-full">
                  <Image src={item.src} alt={item.alt} fill draggable={false} placeholder="blur" sizes="(min-width: 1024px) 70vw, 100vw" quality={88} className="object-contain select-none" />
                </m.div>
              </AnimatePresence>
            </MotionConfig>
          </LazyMotion>
        </div>
        <div className="flex flex-col gap-5 p-6 lg:w-[380px] lg:border-s lg:border-white/15 lg:p-9">
          <div aria-live="polite">
            <p className="text-white/80">{categoryLabels[project.category]}</p>
            <h2 className="mt-1 text-2xl leading-relaxed">{item.title}</h2>
            <p className="mt-1 font-medium">{project.client}</p>
            <p className="mt-4 text-white/80">{project.summary}</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            {showProjectLink && <Link href={`/portfolio/${project.slug}`} className="inline-flex min-h-11 items-center font-semibold text-sun underline underline-offset-8">تفاصيل المشروع</Link>}
            {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-8">افتح الموقع<ExternalLink className="size-4" aria-hidden="true" /></a>}
          </div>
          {items.length > 1 && (
            <div className="mt-auto flex items-center gap-3">
              <button type="button" aria-label="السابق" onClick={() => go(-1)} className={navButton}><ChevronRight aria-hidden="true" /></button>
              <button type="button" aria-label="التالي" onClick={() => go(1)} className={navButton}><ChevronLeft aria-hidden="true" /></button>
              <span className="ms-2 text-white/80 tabular-nums">{index + 1} من {items.length}</span>
            </div>
          )}
        </div>
        <button type="button" aria-label="إغلاق" onClick={() => ref.current?.close()} className={`${navButton} fixed top-3 left-3 bg-ink/70 lg:top-6 lg:left-auto lg:right-6`}><X aria-hidden="true" /></button>
      </div>
    </dialog>
  );
}
