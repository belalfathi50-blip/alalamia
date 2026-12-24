import { site, SITE_URL } from "@/data/site";
import { services } from "@/data/services";
import type { Project, QA, Service } from "@/types";

const abs = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);
const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * ProfessionalService نوع فرعي من LocalBusiness و Organization.
 * لا يوجد عنوان شارع منشور للشركة، لذلك نكتفي بنطاق الخدمة ولا نضيف عنواناً غير مؤكد.
 */
export const siteGraph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": BUSINESS_ID,
      name: site.name,
      alternateName: [site.shortName, site.nameEn],
      url: SITE_URL,
      logo: abs("/icon-512.png"),
      image: abs("/og/home.jpg"),
      telephone: site.phoneIntl,
      founder: { "@type": "Person", name: site.founder },
      areaServed: [
        { "@type": "City", name: site.area },
        { "@type": "City", name: site.city },
        { "@type": "Country", name: "مصر" },
      ],
      sameAs: Object.values(site.social),
      contactPoint: { "@type": "ContactPoint", telephone: site.phoneIntl, contactType: "customer service", availableLanguage: "ar" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "خدمات العالمية للدعاية والإعلان",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, url: abs(s.seo.path) },
        })),
      },
    },
    { "@type": "WebSite", "@id": WEBSITE_ID, url: SITE_URL, name: site.name, inLanguage: "ar", publisher: { "@id": BUSINESS_ID } },
  ],
});

export const serviceSchema = (s: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  serviceType: s.name,
  description: s.seo.description,
  url: abs(s.seo.path),
  image: abs(s.seo.ogImage),
  areaServed: { "@type": "Country", name: "مصر" },
  provider: { "@id": BUSINESS_ID },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: s.name,
    itemListElement: s.includes.map((i) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: i.title, description: i.text },
    })),
  },
});

export const projectSchema = (p: Project) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: p.title,
  description: p.summary,
  url: abs(`/portfolio/${p.slug}`),
  image: p.images.map((i) => abs(i.src.src)),
  creator: { "@id": BUSINESS_ID },
  inLanguage: "ar",
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: abs(item.path) })),
});

export const faqSchema = (items: QA[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((q) => ({
    "@type": "Question",
    name: q.question,
    acceptedAnswer: { "@type": "Answer", text: q.answer },
  })),
});
