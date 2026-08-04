import type { Metadata, Viewport } from "next";
import { Archivo, Work_Sans } from "next/font/google";
import { BurbujaWhatsApp } from "@/components/site/BurbujaWhatsApp";
import { NEGOCIO, SITE_URL } from "@/lib/negocio";
import "./globals.css";

/**
 * Sistema tipográfico.
 *
 * El monograma del isologo ya es un serif de alto contraste. Si el display
 * también fuera serif, la marca entera caería en "etiqueta de vino": elegante
 * pero intercambiable con cualquier otro negocio de Mendoza. Contrastándolo
 * contra una grotesca industrial, el monograma se lee como sello cosido a la
 * prenda y el texto como algo actual.
 *
 * Archivo trae eje de ancho (`wdth`), así que los títulos se setean pesados y
 * algo expandidos — tipografía estampada sobre la página, que es lo que el
 * negocio literalmente hace. En chico y en mayúsculas cubre el rol de
 * etiqueta de composición, el artefacto tipográfico propio del rubro.
 */
const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mi Prenda — Uniformes e indumentaria corporativa en Mendoza",
    template: "%s · Mi Prenda",
  },
  description:
    "Remeras, buzos, gorras y delantales con tu logo, en bordado, serigrafía y DTF. Desde 10 unidades, en Mendoza. Pedí tu presupuesto y respondemos en el día.",
  keywords: [
    "uniformes Mendoza",
    "indumentaria corporativa Mendoza",
    "remeras con logo",
    "bordado de logos",
    "serigrafía Mendoza",
    "DTF Mendoza",
    "delantales gastronomía",
    "ropa de trabajo personalizada",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: "Mi Prenda",
    title: "Mi Prenda — Uniformes e indumentaria corporativa en Mendoza",
    description:
      "Remeras, buzos, gorras y delantales con tu logo. Bordado, serigrafía y DTF desde 10 unidades. Presupuesto sin cargo.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mi Prenda — Uniformes con tu logo en Mendoza",
    description:
      "Bordado, serigrafía y DTF desde 10 unidades. Presupuesto en el día.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#DFB259",
};

// Schema.org — el sitio actual no expone ningún dato estructurado.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#negocio`,
  name: "Mi Prenda",
  description:
    "Indumentaria corporativa y uniformes personalizados con bordado, serigrafía y DTF.",
  url: SITE_URL,
  telephone: NEGOCIO.telefonoE164,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mendoza",
    addressRegion: "Mendoza",
    addressCountry: "AR",
  },
  areaServed: { "@type": "State", name: "Mendoza, Argentina" },
  sameAs: [NEGOCIO.instagram],
  makesOffer: [
    "Remeras personalizadas",
    "Buzos personalizados",
    "Gorras personalizadas",
    "Delantales para gastronomía",
    "Uniformes corporativos",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${workSans.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        {/* Global: único canal de consulta directa en todo el sitio, no solo
            en la home (antes faltaba en /web). */}
        <BurbujaWhatsApp />
        <script
          type="application/ld+json"
          // Objeto estático definido arriba; no recibe input de usuario.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
