import type { MetadataRoute } from "next";
import { pages } from "@/data/content";
import { projects } from "@/data/portfolio";
import { services } from "@/data/services";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const main = [pages.home, pages.services, pages.portfolio, pages.about, pages.contact, pages.privacy].map((p) => p.path);
  return [
    ...[...main, ...services.map((s) => s.seo.path)].map((path) => ({ url: path === "/" ? SITE_URL : `${SITE_URL}${path}` })),
    ...projects.map((p) => ({ url: `${SITE_URL}/portfolio/${p.slug}`, images: p.images.map((i) => `${SITE_URL}${i.src.src}`) })),
  ];
}
