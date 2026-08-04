import { ArrowRight } from "lucide-react";
import { INVERSION_INICIAL_USD } from "@/lib/planesWeb";

/**
 * La home es el embudo de indumentaria: por eso "Diseño web" vive en /web,
 * no acá (ver comentario en planesWeb.ts). Pero antes su única mención en
 * toda la home era un link chico en el nav, fácil de no ver. Este banner le
 * da presencia real sin competir con el cotizador de arriba.
 */
export function BannerDisenoWeb() {
  return (
    <section className="contenedor pb-20 sm:pb-28">
      <a
        href="/web"
        className="group flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--color-borde)] bg-[var(--color-crema-honda)] p-8 transition-colors hover:border-[var(--color-marca-fuerte)] sm:flex-row sm:items-center sm:p-10"
      >
        <div>
          <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-marca-fuerte)] uppercase">
            También hacemos
          </p>
          <h2 className="font-display text-2xl text-[var(--color-tinta)] sm:text-3xl">
            Diseño web para tu negocio
          </h2>
          <p className="mt-2 max-w-lg text-sm text-[var(--color-tinta-media)]">
            Sitios con bot de atención y captura de leads, desde USD{" "}
            {INVERSION_INICIAL_USD} de inversión inicial.
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--color-tinta)] px-6 py-3.5 text-sm font-bold text-[var(--color-crema)] transition-colors group-hover:bg-[var(--color-marca-fuerte)] group-hover:text-[var(--color-tinta)]">
          Ver planes
          <ArrowRight className="size-4" />
        </span>
      </a>
    </section>
  );
}
