"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Isologo } from "@/components/brand/Isologo";
import { NEGOCIO, linkWhatsApp } from "@/lib/negocio";
import { cn } from "@/lib/utils";

/**
 * Header propio en lugar de PillNav/StaggeredMenu de ReactBits.
 *
 * Ambos asumen un logo como imagen rasterizada (`logoUrl`) y una paleta de
 * acento pensada para overlays oscuros — pelearlos contra un isologo
 * vectorial propio y la paleta crema/dorado de la marca costaba más de lo
 * que aportaban. El resto de la home sí usa ReactBits donde tiene sentido.
 */

const LINKS = [
  { href: "#sectores", label: "Sectores" },
  { href: "#tecnicas", label: "Técnicas" },
  { href: "#cotizar", label: "Cotizá" },
  { href: "/web", label: "Diseño web" },
];

export function Header() {
  const pathname = usePathname();
  // Las anclas (#sectores, #inicio, etc.) solo existen en la home: fuera de
  // ella hay que volver a "/" primero para que el navegador las resuelva.
  const enHome = pathname === "/";
  const hrefInicio = enHome ? "#inicio" : "/";
  const resolverHref = (href: string) =>
    href.startsWith("#") && !enHome ? `/${href}` : href;

  const [abierto, setAbierto] = useState(false);
  const [conFondo, setConFondo] = useState(false);

  useEffect(() => {
    const onScroll = () => setConFondo(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        conFondo || abierto
          ? "bg-[var(--color-crema)]/90 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="contenedor flex h-16 items-center justify-between sm:h-20">
        <a href={hrefInicio} className="shrink-0">
          <Isologo variante="lockup" titulo="Mi Prenda — Inicio" />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={resolverHref(l.href)}
              className="text-sm font-semibold text-[var(--color-tinta)] transition-colors hover:text-[var(--color-marca-fuerte)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={resolverHref("#cotizar")}
            className="rounded-lg bg-[var(--color-tinta)] px-5 py-2.5 text-sm font-bold text-[var(--color-crema)] transition-colors hover:bg-[var(--color-marca-fuerte)] hover:text-[var(--color-tinta)]"
          >
            Pedir presupuesto
          </a>
        </div>

        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          className="flex size-10 items-center justify-center rounded-lg text-[var(--color-tinta)] md:hidden"
        >
          {abierto ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        id="menu-movil"
        className={cn(
          "overflow-hidden bg-[var(--color-crema)] transition-[max-height] duration-300 ease-in-out md:hidden",
          abierto ? "max-h-96 border-t border-[var(--color-borde)]" : "max-h-0",
        )}
      >
        <nav className="contenedor flex flex-col gap-1 py-4" aria-label="Principal, móvil">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={resolverHref(l.href)}
              onClick={() => setAbierto(false)}
              className="rounded-lg px-2 py-3 text-base font-semibold text-[var(--color-tinta)] hover:bg-[var(--color-crema-honda)]"
            >
              {l.label}
            </a>
          ))}
          <a
            href={linkWhatsApp(
              "Hola, quiero consultar sobre uniformes para mi empresa.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-lg px-2 py-3 text-base font-semibold text-[var(--color-tinta-media)]"
          >
            {NEGOCIO.telefonoVisible}
          </a>
        </nav>
      </div>
    </header>
  );
}
