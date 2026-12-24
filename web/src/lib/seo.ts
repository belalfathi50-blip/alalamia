import type { Metadata } from "next";
import { site } from "@/data/site";
import type { PageSeo } from "@/types";

/** يبني Metadata كاملة لأي صفحة: عنوان ووصف و canonical و Open Graph و Twitter */
export function buildMetadata(seo: PageSeo, options: { absoluteTitle?: boolean; noindex?: boolean } = {}): Metadata {
  const fullTitle = options.absoluteTitle ? seo.title : `${seo.title} | ${site.shortName}`;
  const image = { url: seo.ogImage, width: 1200, height: 630, alt: seo.title };
  return {
    title: { absolute: fullTitle },
    description: seo.description,
    alternates: { canonical: seo.path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      title: fullTitle,
      description: seo.description,
      url: seo.path,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: seo.description, images: [image] },
    ...(options.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
