import { SILUETAS } from "./MockupPrenda";

/**
 * Placeholder ilustrado por prenda, en lugar del `<select>` de texto plano
 * que tiene el sitio actual. Reemplazar por foto real de producto cuando
 * el cliente entregue el material (ver plan, sección "Qué necesito").
 */
export function IconoPrenda({ prenda }: { prenda: string }) {
  return (
    <svg viewBox="0 0 200 224" className="h-14 w-14" aria-hidden>
      <path
        d={SILUETAS[prenda] ?? SILUETAS.otro}
        fill="var(--color-crema-honda)"
        stroke="var(--color-borde)"
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </svg>
  );
}
