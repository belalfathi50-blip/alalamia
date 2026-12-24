"use client";
import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import type { WorkItem } from "@/types";
import { WorkCard } from "./work-card";

const Lightbox = dynamic(() => import("./lightbox").then((m) => m.Lightbox), { ssr: false });

/** أعمدة متوازنة تحافظ على أبعاد كل صورة كما هي */
export function Gallery({ items, showProjectLink = true }: { items: WorkItem[]; showProjectLink?: boolean }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);

  return (
    <>
      <ul className="columns-1 gap-x-6 sm:columns-2 lg:columns-3 lg:gap-x-8">
        {items.map((item, i) => (
          <li key={item.id} className="mb-10 break-inside-avoid">
            <WorkCard item={item} onOpen={() => setIndex(i)} priority={i < 2} />
          </li>
        ))}
      </ul>
      {index !== null && <Lightbox items={items} index={index} onIndex={setIndex} onClose={close} showProjectLink={showProjectLink} />}
    </>
  );
}
