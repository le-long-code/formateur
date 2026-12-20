# Developer Guide — formateur.ai.studio

## 1. Architecture Overview

The application runs as a unified Express + Vite TypeScript app designed for clean local DX, crawler-ready SEO metadata, and straightforward future migration to Next.js App Router:

- **Client SPA (`src/`)**: React 19, Tailwind CSS v4 (`@import "tailwindcss";`), Bricolage Grotesque / Plus Jakarta Sans / JetBrains Mono typography, decoupled `i18n` dictionaries (`fr.ts` / `en.ts`), and native accessible `<dialog>` modals.
- **Shared Pure Modules (`src/shared/`)**: Framework-agnostic business logic covered by `node:test` unit tests (`contact.ts`, `seo.ts`, `estimator.ts`).
- **Express Gateway (`server.ts`)**: Injects localized `<html lang>`, `<title>`, `<meta>`, OpenGraph, canonical, `hreflang`, and Schema.org JSON-LD into `index.html`; serves `/robots.txt` and `/sitemap.xml`; handles `POST /api/contact` with layered anti-spam safeguards.

## 2. Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Default URL: `http://localhost:3000`.

## 3. Environment Variables

| Variable | Purpose | Public/Private |
| :--- | :--- | :--- |
| `APP_URL` | Canonical origin (e.g., `https://formateur.ai.studio`) | Server config |
| `CONTACT_WEBHOOK_URL` | Private HTTPS webhook receiving validated contact payloads | **Private server-only** |
| `CONTACT_RATE_LIMIT_MAX` | Max `POST /api/contact` requests per window (default `5`) | Server config |
| `CONTACT_RATE_LIMIT_WINDOW_MS` | Rate-limit window in ms (default `600000`) | Server config |
| `ALLOWED_ORIGINS` | Optional comma-separated trusted CORS/Origin allowlist | Server config |
| `GEMINI_API_KEY` | Reserved for optional future server-side Gemini features | **Private server-only** |

> Never prefix private variables with `VITE_`.

## 4. Anti-Spam Pipeline (`POST /api/contact`)

1. **Origin verification**: Rejects untrusted cross-origin `POST` calls with `403`.
2. **Sliding-window rate limiter**: Returns `429` + `Retry-After` when an IP exceeds limits.
3. **Honeypot trap**: Hidden `website` field — silently returns `200` with a dummy reference ID without forwarding to the webhook.
4. **Human timing check**: Rejects submissions faster than `1800ms` or older than `24h`.
5. **Input validation & sanitization**: Strips control characters, caps lengths, enforces enum topics and `1..500` team sizes, and accepts only valid email or `https://` URLs as `replyChannel`.
6. **SSRF-safe webhook forwarding**: Enforces `https:` and blocks loopback, link-local (`169.254.169.254`), and private RFC1918 hosts.

When `CONTACT_WEBHOOK_URL` is unset (local preview), validated submissions return `{ ok: true, mode: 'preview', referenceId }` without storing PII.

## 5. Migrating to Next.js App Router (Optional Future Path)

Because components, dictionaries, and shared logic are decoupled:
1. Move `src/shared/*` into `lib/`.
2. Move `src/i18n/*` into `i18n/` and load locale via `app/[lang]/layout.tsx` + `generateMetadata`.
3. Move `POST /api/contact` handler logic from `server.ts` into `app/api/contact/route.ts`.
4. Move `robots.txt` and `sitemap.xml` builders into `app/robots.ts` and `app/sitemap.ts`.

## 6. Testing & CI

```bash
npm test      # node:test unit tests via tsx
npm run lint  # TypeScript check
npm run build # Vite production bundle
```

CI runs automatically on every push and pull request via `.github/workflows/ci.yml`.
