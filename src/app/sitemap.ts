import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/negocio";

// El sitio actual también devuelve 404 en /sitemap.xml.
export default function sitemap(): MetadataRoute.Sitemap {
  const ahora = new Date();
  return [
    { url: SITE_URL, lastModified: ahora, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/web`, lastModified: ahora, changeFrequency: "monthly", priority: 0.6 },
  ];
}
