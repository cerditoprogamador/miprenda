# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server (Next.js, Turbopack) — http://localhost:3000
npm run build    # production build
npm run start    # run production build
npm run lint     # eslint
```

There is no test suite configured in this repo.

## Architecture

Next.js 16 App Router site (marketing site + lead-gen wizard) for "Mi Prenda", a corporate
apparel/uniform business in Mendoza, Argentina. Content and identifiers are in Spanish
(`prenda`, `cotizador`, `pedido`, etc.) — keep new code consistent with that.

**Two page trees**: `src/app/page.tsx` is the main marketing landing (Header, Hero, sections,
GaleriaTrabajos, SeccionCotizar, Footer). `src/app/web/page.tsx` is a separate page (pricing
plans for the web-design side of the business, see `src/lib/planesWeb.ts`).

**`src/components/site/`** — marketing sections composed into the landing page, one component
per section (Hero, Sectores, Tecnicas, GaleriaTrabajos, Asesoramiento, Footer, etc.), plus a
persistent `BurbujaWhatsApp` (WhatsApp bubble) mounted globally in `layout.tsx`.

**`src/components/cotizador/`** — the quote-request wizard. `PasosWizard.tsx` is the generic
step-shell (progress indicator, back/continue, animated step transitions via `motion`); it takes
a list of `DefinicionPaso` (id, title, `completo` flag, content) and doesn't know about the
domain. Each `Paso*.tsx` (PasoTecnica, PasoCantidad, PasoContacto) is one step's form content.
`tipos.ts` defines the shared `DatosPedido` shape and initial state. Steps can only be revisited
backward, never skipped forward, until `completo` is true — this is intentional, don't relax it.

**`src/lib/`**:
- `negocio.ts` — business constants (phone, Instagram, WhatsApp deep link, site URL, minimum
  order quantity). Pull from here instead of hardcoding contact info.
- `precios.ts` — price estimator. **All prices are placeholders (0) and `ESTIMADOR_ACTIVO` is
  `false`** until the client provides real pricing — the wizard currently always closes with
  "we'll send the quote via WhatsApp" instead of a number. Don't flip this flag or fill in prices
  without an explicit real pricing table.
- `planesWeb.ts` — pricing plans for the `/web` page (unrelated to the apparel estimator).
- `metricas.ts`, `utm.ts` — analytics/UTM tracking helpers.

**Lead submission**: the wizard posts a `FormData` (including an optional logo file) to
`POST /api/cotizar` (`src/app/api/cotizar/route.ts`). The route validates required fields and
logo size/type server-side, always logs a structured record via `console.info`, and additionally
forwards to `process.env.LEAD_WEBHOOK_URL` if set (best-effort — a webhook failure doesn't fail
the request, since the console log is the durable record). The client checks the response status
instead of assuming success.

**Styling**: Tailwind v4 with brand tokens defined in `src/app/globals.css` under `@theme inline`
(`--color-marca` dorado/gold, `--color-tinta` ink, `--color-crema` cream, etc.) — use these CSS
vars instead of introducing new colors. shadcn/radix-ui components live under
`src/components/ui/`. Many animated visual components (`ClickSpark`, `Magnet`, `PixelTransition`,
`ScrollReveal`, `SplitText`, etc.) at the top of `src/components/` are adapted from ReactBits and
used as generic effects across sections — check for an existing one before adding a new animation
primitive.

## Editing conventions from existing code

Comments in this codebase frequently explain *why* something deviates from the original/reference
implementation (e.g. an old version of the site, a ReactBits original) rather than what the code
does — follow that pattern rather than adding narration comments.
