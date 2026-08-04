import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/negocio";

// El sitio actual devuelve 404 en /robots.txt: no hay ningún control sobre
// cómo lo rastrean los buscadores.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
