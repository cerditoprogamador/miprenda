"use client";

import LogoLoop, { type LogoItem } from "@/components/LogoLoop";

/**
 * Cinta de logos de clientes. No se monta todavía en `page.tsx`: falta el
 * material (logos con permiso de uso, punto 3 de "Qué necesito del
 * cliente"). Queda lista para conectar apenas lleguen — pasarle `logos` con
 * `{ src, alt, href? }` por cada cliente.
 */
export function LogosClientes({ logos }: { logos: LogoItem[] }) {
  if (logos.length === 0) return null;

  return (
    <section className="border-y border-[var(--color-borde)] bg-white py-10">
      <div className="contenedor">
        <p className="mb-6 text-center text-[11px] font-semibold tracking-[0.14em] text-[var(--color-tinta-media)] uppercase">
          Empresas que ya confían en nosotros
        </p>
        <LogoLoop
          logos={logos}
          speed={60}
          logoHeight={36}
          gap={56}
          fadeOut
          fadeOutColor="#ffffff"
          pauseOnHover
          ariaLabel="Logos de clientes de Mi Prenda"
        />
      </div>
    </section>
  );
}
