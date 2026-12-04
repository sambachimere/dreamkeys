# DreamKeys — Engineering & UI/UX Guidelines

This repository powers **DreamKeys** (`https://dreamkeys.iteru.agency`), a French digital real-estate and rental management platform built with Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS 3, shadcn/ui, Supabase, and MapLibre GL.

All changes must preserve high visual polish, accessibility, French typographic quality, and compliance with the [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines).

---

## 1. Tech Stack & Single Design System

- **UI Components:** Standardize exclusively on **shadcn/ui** (`components/ui/*` + `lucide-react` icons). Do **not** introduce new `@mui/*`, `@headlessui/*`, or `@tremor/*` components.
- **Charts:** Use `recharts` wrapped in shadcn/ui `Card`s (`components/ui/custom/line-chart.tsx`).
- **Maps:** Use **MapLibre GL v5** (`maplibre-gl@^5`, which ships an inlined Blob Web Worker compatible with Next.js 14 Webpack) with the free OpenFreeMap Bright vector style (`https://tiles.openfreemap.org/styles/bright`).
  - Always load map components with `next/dynamic(..., { ssr: false })` inside a `'use client'` module to prevent SSR `window is not defined` errors.
  - Never use CARTO or Jawg raster tiles without valid credentials.
- **Database & Storage:** Supabase (`services/supabase/*`, `services/client/*`). Keep all Supabase clients lazily initialized so `next build` succeeds even if runtime env vars are absent during static analysis.
- **Brand Tokens:**
  - Deep navy primary: `darkBlueDK` (`#172D45`)
  - Accent coral/pink: `pinkDK` (`#FA0751`)
  - Emerald positive accent: `emerald-600` / `emerald-700`
  - Surface elevation helpers in `styles/globals.css`: `.shadow-surface` (hairline + subtle elevation) and `.shadow-elevated` (floating cards, popovers, hero search).

---

## 2. Vercel Web Interface Guidelines (Mandatory Checklist)

### Interactions & Semantics
- **Use semantic links (`<Link>` / `<Button asChild><Link>`) for navigation** — never `<button onClick={() => router.push(...)}>` or clickable `<div>` elements so Cmd/Ctrl-click and middle-click work natively.
- **Keyboard & Focus:** Every interactive control must remain keyboard-reachable with a visible `:focus-visible` ring. Modals must carry `role="dialog" aria-modal="true"`, trap/dismiss on `Escape`, and apply `overscroll-contain`.
- **Touch & Mobile:**
  - Global `touch-action: manipulation` prevents double-tap zoom delay.
  - Text/number inputs must be at least `16px` (`text-base md:text-sm`) on mobile to prevent iOS Safari auto-zoom.
  - Never disable pinch-to-zoom in `viewport` metadata.
- **Forms:**
  - Keep submit buttons clickable and show clear inline errors (`role="alert"`) rather than silently pre-disabling fields before user interaction; disable only while an async request is in flight.
  - Always bind `<Label htmlFor="...">` to matching input `id`s (use `sr-only` when visually minimal).

### Motion & Performance
- **Never use `transition-all`.** Explicitly scope transitions to the animated properties (e.g., `transition-colors`, `transition-transform`, `transition-[transform,box-shadow]`).
- **Respect `prefers-reduced-motion`:** Keep the global reduced-motion rule in `styles/globals.css` intact.
- **Loading States:** Prefer stable `Skeleton` (`components/ui/skeleton.tsx`) placeholders over empty-state flashes (e.g., never flash `"0 logement disponible"` while listings are fetching).
- **Network Hints:** Maintain `<link rel="preconnect">` in `app/layout.tsx` for Supabase Storage and `https://tiles.openfreemap.org`.

### Typography, Numbers & Visual Polish
- **`tabular-nums`:** Apply `tabular-nums` to all prices, rents, surfaces, KPI counts, map price pills, and financial tables so digits align cleanly.
- **Heading Balance:** Use `text-balance` on display headings and `text-pretty` on lead paragraphs, with tight tracking (`tracking-tight`) on headings.
- **Concentric Radii & Hairline Borders:** Match nested corner radii (`rounded-2xl` outer, `rounded-xl` inner) and favor crisp `1px` `border-slate-200/80` + `.shadow-surface` over heavy `shadow-xl` or thick black borders.
- **Centering & Fold Discipline:** Centered containers (like `HomeHeroCard`) must explicitly apply `mx-auto` and fit cleanly above the desktop fold (`1280×720`) alongside primary trust signals.

---

## 3. French Product Copy & Formatters

- Always format domain values through `lib/formatters.ts` (`formatCurrency`, `formatSurface`, `formatFurnished`, `formatRoomShort`, `formatRoomLong`, `formatAvailability`) — **never render raw database enums** (`FURNISHED`, `NOT_FURNISHED`, `NOW`) in the UI.
- Follow French typography rules:
  - Sentence case for French headings and buttons.
  - Non-breaking space (`\u00A0` / `&nbsp;`) before `€`, `m²`, `%`, `:`, `?`, `!`, and units (`48\u00A0h`, `15\u00A0jours`).
  - French guillemets (`«\u00A0…\u00A0»`) for quotes and proper ellipsis (`…`).
  - Zero spelling errors (`conseiller`, `gestionnaire`, `rejeté`, `agréée`, `moindres recoins`, `Dossier complet`).

---

## 4. Verification Before Deploying

1. Run `./node_modules/.bin/tsc --noEmit` — must exit `0`.
2. Run `bun run build` — must succeed with zero SSR / `window is not defined` errors.
3. Verify affected routes visually in a live browser (`/` hero alignment, `/appartements` MapLibre map + price pills, `/appartements/[slug]`, `/gestion-locative`, `/user/owner/finances`, `/user/tenant`) with zero console or network errors.
