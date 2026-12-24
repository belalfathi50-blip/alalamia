import type { StaticImageData } from "next/image";

export type ServiceSlug = "advertising-signs" | "social-media-design" | "web-design";
export type WorkCategory = "signs" | "social" | "web" | "brand";
/** ألوان البنرات الثلاثة في الشعار */
export type BannerTone = "sun" | "white" | "cobalt";

export interface QA {
  question: string;
  answer: string;
}

export interface PageSeo {
  title: string;
  description: string;
  /** الكلمة التي كُتب المحتوى حولها. مرجع تحريري ولا تُطبع في الصفحة. */
  focusKeyword: string;
  path: string;
  ogImage: string;
}

export interface Service {
  slug: ServiceSlug;
  category: WorkCategory;
  tone: BannerTone;
  name: string;
  short: string;
  headline: string;
  intro: string;
  highlights: string[];
  includes: { title: string; text: string }[];
  approach: { title: string; paragraphs: string[]; points: string[] };
  faq: QA[];
  seo: PageSeo;
}

export interface WorkImage {
  src: StaticImageData;
  alt: string;
  title: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: WorkCategory;
  type: string;
  summary: string;
  details: string[];
  scope: string[];
  images: [WorkImage, ...WorkImage[]];
  url?: string;
}

/** صورة واحدة من مشروع، كما تظهر في المعرض */
export interface WorkItem extends WorkImage {
  id: string;
  project: Pick<Project, "slug" | "title" | "client" | "category" | "type" | "summary" | "url">;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}
