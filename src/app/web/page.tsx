import { Check, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { NEGOCIO, linkWhatsApp } from "@/lib/negocio";
import { INVERSION_INICIAL_USD, PLANES_WEB } from "@/lib/planesWeb";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Diseño web para tu negocio",
  description:
    "Sitios web con bot de atención, captura de leads y posicionamiento en Google. Inversión inicial desde USD 200 y planes mensuales desde USD 30.",
  alternates: { canonical: "/web" },
};

export default function PaginaWeb() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-24 sm:pt-28">
        <section className="contenedor py-12 sm:py-16">
          <div className="mx-auto max-w-xl text-center">
            <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-marca-fuerte)] uppercase">
              Diseño web
            </p>
            <h1 className="font-display text-3xl text-[var(--color-tinta)] sm:text-4xl">
              Tu negocio en internet
            </h1>
            <p className="mt-4 text-[var(--color-tinta-media)]">
              Creamos sitios web personalizados para tu negocio, con diseño
              profesional, bot de atención y posicionamiento en Google.
              Inversión inicial desde{" "}
              <strong className="text-[var(--color-tinta)]">
                USD {INVERSION_INICIAL_USD}
              </strong>{" "}
              y planes mensuales según lo que necesités.
            </p>
          </div>
        </section>

        <section className="contenedor pb-20 sm:pb-28">
          <div className="grid gap-6 lg:grid-cols-3">
            {PLANES_WEB.map((plan) => (
              <div
                key={plan.nombre}
                className={cn(
                  "relative flex flex-col rounded-2xl border p-8",
                  plan.destacado
                    ? "border-[var(--color-marca-fuerte)] bg-[var(--color-marca-suave)] shadow-lg lg:-translate-y-2"
                    : "border-[var(--color-borde)] bg-white",
                )}
              >
                {plan.destacado && (
                  <span className="absolute -top-3 left-8 rounded-full bg-[var(--color-tinta)] px-3 py-1 text-[10px] font-bold tracking-wide text-[var(--color-crema)] uppercase">
                    Popular
                  </span>
                )}
                <span className="text-xs font-semibold text-[var(--color-tinta-media)]">
                  {plan.numero}
                </span>
                <h2 className="font-display mt-1 text-2xl text-[var(--color-tinta)]">
                  {plan.nombre}
                </h2>
                <p className="mt-1 text-sm text-[var(--color-tinta-media)]">
                  {plan.resumen}
                </p>
                <p className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-4xl text-[var(--color-tinta)]">
                    USD {plan.precioUsd}
                  </span>
                  <span className="text-sm text-[var(--color-tinta-media)]">/mes</span>
                </p>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {plan.caracteristicas.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-[var(--color-tinta)]">
                      <Check className="mt-0.5 size-4 shrink-0 text-[var(--color-marca-fuerte)]" />
                      {c}
                    </li>
                  ))}
                </ul>

                <a
                  href={linkWhatsApp("Hola, quiero consultar sobre diseño web.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "mt-8 inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition-colors",
                    plan.destacado
                      ? "bg-[var(--color-tinta)] text-[var(--color-crema)] hover:bg-black"
                      : "bg-[var(--color-crema-honda)] text-[var(--color-tinta)] hover:bg-[var(--color-marca-suave)]",
                  )}
                >
                  <MessageCircle className="size-4" />
                  Consultá tu web
                </a>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-[var(--color-tinta-media)]">
            Inversión inicial desde USD {INVERSION_INICIAL_USD} · Respondemos
            en el día · {NEGOCIO.telefonoVisible}
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
