import { MessageCircle } from "lucide-react";
import { Isologo } from "@/components/brand/Isologo";
import { NEGOCIO, linkWhatsApp } from "@/lib/negocio";
import { IconoInstagram } from "./IconoInstagram";

export function Footer() {
  const año = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-borde)] bg-[var(--color-crema)] pt-14 pb-24 sm:pb-14">
      <div className="contenedor grid gap-10 sm:grid-cols-3">
        <div>
          <Isologo variante="lockup" />
          <p className="mt-3 max-w-[220px] text-sm text-[var(--color-tinta-media)]">
            Indumentaria corporativa · {NEGOCIO.ciudad}
          </p>
        </div>

        <div>
          <p className="mb-3 text-[11px] font-semibold tracking-[0.12em] text-[var(--color-tinta-media)] uppercase">
            Contacto
          </p>
          <a
            href={linkWhatsApp("Hola, quiero consultar sobre uniformes para mi empresa.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-[var(--color-tinta)] hover:text-[var(--color-marca-fuerte)]"
          >
            <MessageCircle className="size-4" />
            {NEGOCIO.telefonoVisible}
          </a>
          <p className="mt-1 text-xs text-[var(--color-tinta-media)]">Respondemos en el día</p>
        </div>

        <div>
          <p className="mb-3 text-[11px] font-semibold tracking-[0.12em] text-[var(--color-tinta-media)] uppercase">
            Redes
          </p>
          <a
            href={NEGOCIO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-[var(--color-tinta)] hover:text-[var(--color-marca-fuerte)]"
          >
            <IconoInstagram className="size-4" />
            {NEGOCIO.instagramUsuario}
          </a>
        </div>
      </div>

      <p className="contenedor mt-12 text-xs text-[var(--color-tinta-media)]">
        © {año} {NEGOCIO.nombre} · {NEGOCIO.ciudad}
      </p>
    </footer>
  );
}
