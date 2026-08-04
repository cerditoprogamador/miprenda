import { Cotizador } from "@/components/cotizador/Cotizador";

export function SeccionCotizar() {
  return (
    <section
      id="cotizar"
      className="bg-gradient-to-b from-[var(--color-crema)] via-[var(--color-crema-honda)] to-[var(--color-crema-honda)] py-20 sm:py-28"
    >
      <div className="contenedor">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <p className="mb-2 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-marca-fuerte)] uppercase">
            Cotizador
          </p>
          <h2 className="font-display text-3xl text-[var(--color-tinta)] sm:text-4xl">
            Hacé tu pedido
          </h2>
          <p className="mt-3 text-[var(--color-tinta-media)]">
            Cinco pasos rápidos. Al final te confirmamos por WhatsApp o email.
          </p>
        </div>

        <div className="mx-auto max-w-2xl rounded-2xl border border-[var(--color-borde)] bg-white p-6 shadow-sm sm:p-10">
          <Cotizador />
        </div>
      </div>
    </section>
  );
}
