import type { Metadata, Viewport } from "next";
import { Alexandria } from "next/font/google";
import type { ReactNode } from "react";
import { FloatingContact } from "@/components/layout/floating-contact";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Analytics } from "@/components/seo/analytics";
import { JsonLd } from "@/components/seo/json-ld";
import { services } from "@/data/services";
import { site, SITE_URL } from "@/data/site";
import { siteGraph } from "@/lib/schema";
import "./globals.css";

const alexandria = Alexandria({ subsets: ["arabic", "latin"], variable: "--font-alexandria", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.name, template: `%s | ${site.shortName}` },
  applicationName: site.name,
  formatDetection: { telephone: false },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};

export const viewport: Viewport = { themeColor: "#16171c", viewportFit: "cover", colorScheme: "light" };

const serviceNav = services.map((s) => ({ href: s.seo.path, name: s.name, short: s.short, tone: s.tone }));

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={site.lang} dir={site.dir} className={alexandria.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="fixed top-2 right-2 z-[60] -translate-y-20 bg-sun px-5 py-3 font-semibold focus:translate-y-0">انتقل إلى المحتوى</a>
        <Header services={serviceNav} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <FloatingContact />
        <JsonLd data={siteGraph()} />
        <Analytics />
      </body>
    </html>
  );
}
