import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "الرئيسية", path: "/" }, ...items];
  return (
    <nav aria-label="مسار التصفح" className="text-sm">
      <ol className="flex flex-wrap items-center gap-x-2">
        {all.map((item, i) => (
          <li key={item.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page" className="font-semibold">{item.name}</span>
            ) : (
              <Link href={item.path} className="inline-block py-2 underline-offset-4 hover:underline">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbSchema(all)} />
    </nav>
  );
}
