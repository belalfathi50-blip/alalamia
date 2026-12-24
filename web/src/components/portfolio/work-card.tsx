import { Expand } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { WorkItem } from "@/types";

interface Props {
  item: WorkItem;
  onOpen: () => void;
  priority?: boolean;
}

export function WorkCard({ item, onOpen, priority }: Props) {
  return (
    <button type="button" onClick={onOpen} className="group block w-full text-start">
      <span className="sr-only">تكبير الصورة: </span>
      <span className="relative block overflow-hidden bg-paper">
        <Image
          src={item.src}
          alt={item.alt}
          placeholder="blur"
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 48vw, 92vw"
          quality={75}
          loading={priority ? "eager" : "lazy"}
          className="h-auto w-full transition-transform duration-700 ease-out-soft group-hover:scale-[1.025]"
        />
        <span className={cn("absolute bottom-3 left-3 grid size-11 place-items-center bg-white text-ink transition-opacity duration-200", "md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100")}>
          <Expand className="size-5" aria-hidden="true" />
        </span>
      </span>
      <span className="mt-3 block font-semibold">{item.title}</span>
      <span className="block text-sm text-muted">{item.project.client}، {item.project.type}</span>
    </button>
  );
}
