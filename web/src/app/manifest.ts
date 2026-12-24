import type { MetadataRoute } from "next";
import { pages } from "@/data/content";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name, short_name: site.shortName, description: pages.home.description,
    start_url: "/", display: "standalone", lang: "ar", dir: "rtl", background_color: "#ffffff", theme_color: "#16171c",
    icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
