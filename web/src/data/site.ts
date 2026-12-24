const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/$/, "");

export const site = {
  name: "العالمية للدعاية والإعلان",
  shortName: "العالمية",
  nameEn: "EL ALAMEYA",
  locale: "ar_EG",
  lang: "ar",
  dir: "rtl",
  phone: "01126494911",
  phoneIntl: "+201126494911",
  whatsapp: "201126494911",
  area: "مدينة 15 مايو",
  city: "القاهرة",
  founder: "بلال فتحي",
  social: {
    facebook: "https://www.facebook.com/61575104411180",
    tiktok: "https://www.tiktok.com/@belalfathi30",
  },
} as const;

export function whatsappUrl(message = "السلام عليكم، أريد عرض سعر من العالمية للدعاية والإعلان.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
