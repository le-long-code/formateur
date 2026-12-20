# Extended AI Agent Guide — formateur.ai.studio

This guide complements [`AGENTS.md`](../AGENTS.md) with deeper context for autonomous or pair-programming AI agents.

## Design System Tokens

- **Canvas (60%)**: `#F8FAFC` background, `#FFFFFF` elevated surfaces.
- **Structure (30%)**: `#0F172A` headings/ink, `#475569` body copy, `#E2E8F0` hairline borders.
- **Gradient Accents (10%)**:
  - Cobalt `#2563EB` → Cyan `#0891B2` → Violet `#7C3AED` (`.gradient-brand-bg`, `.gradient-brand-text`).
  - Subtle warm highlight `#F97316` inside `.gradient-warm-mesh`.
- **Typography**:
  - Display: `Bricolage Grotesque` (`font-display`)
  - Body: `Plus Jakarta Sans` (`font-sans`)
  - Numeric/Code: `JetBrains Mono` (`font-mono tabular-nums`)

## Safe Change Checklist

- Keep the header strictly 3 zones (`wordmark` · `4 nav links + FR/EN` · `1 primary CTA`).
- Never wrap static metadata in pill badges or add thick left accent borders (`border-l-4`).
- Never add fake status indicators, pulsing dots, or telemetry bars.
- Always render images through `<SafeImage />` with `referrerPolicy="no-referrer"` and localized `alt` text.
- Preserve SEO snippet lengths:
  - `<title>`: 30–60 characters
  - `<meta name="description">`: 120–160 characters
- Keep `src/i18n/fr.ts` and `src/i18n/en.ts` aligned with `src/i18n/types.ts`.

## Verification Protocol

1. Run `npm test` after touching `src/shared/*` or contact/SEO logic.
2. Run `npm run lint` and `npm run build` before committing or finishing a turn.
3. Confirm via `grep` that zero literal email addresses or `mailto:` links were added outside synthetic test fixtures in `*.test.ts`.
