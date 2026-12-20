# AGENTS.md — AI Agent Operating Guide

Instructions for AI coding agents working inside **formateur.ai.studio**.

## Core Architecture

- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS v4 (`src/App.tsx`, `src/components/*`).
- **i18n**: Strictly typed bilingual dictionaries (`src/i18n/fr.ts`, `src/i18n/en.ts`, schema in `src/i18n/types.ts`). French is default; `?lang=en` selects English.
- **Pure Logic** (unit-tested with `node:test`):
  - `src/shared/contact.ts` — Contact validation, bot checks, rate limiting, safe webhook URL guard.
  - `src/shared/seo.ts` — SEO metadata, `hreflang`, JSON-LD, `robots.txt`, `sitemap.xml`.
  - `src/shared/estimator.ts` — Agile training scope estimator.
- **Server Gateway**: `server.ts` (Express serving Vite in dev, `dist/` in prod, dynamic SEO injection, `robots.txt`, `sitemap.xml`, `POST /api/contact`).

## Non-Negotiable Invariants

1. **Zero Public Email Exposure**: Never introduce an owner email address or `mailto:` link in HTML, React components, tests, or documentation.
2. **Server-Only Secrets**: Never prefix private secrets (`CONTACT_WEBHOOK_URL`, `GEMINI_API_KEY`) with `VITE_`. Never hardcode tokens or URLs.
3. **Bilingual Parity**: Every UI copy change must update both `src/i18n/fr.ts` and `src/i18n/en.ts` so TypeScript compilation stays clean.
4. **Pure Logic Imports**: Keep `.ts` extensions on relative imports in `src/shared/*` and `server.ts` for native Node/tsx compatibility. Never import `.jpg` assets in `server.ts`.
5. **Accessibility & SEO**: Maintain semantic landmarks, accessible labels, WCAG AA contrast, single-line header links, and valid JSON-LD (`FAQPage`, `ProfessionalService`, `Course`).

## Mandatory Verification Commands

After modifying code, run:

```bash
npm test
npm run lint
npm run build
```

See [`docs/AGENT_GUIDE.md`](docs/AGENT_GUIDE.md) for extended workflows and UI design tokens.
