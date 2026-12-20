# formateur.ai.studio

Bilingual (**French / English**) website for **formateur.ai.studio** — a freelance agile AI software engineer and trainer helping human teams collaborate safely and effectively with AI agents.

## Highlights

- **Bilingual (FR/EN)**: Instant French/English switcher, `?lang=en` URL support, `localStorage` preference, dynamic `<html lang>`, OpenGraph, Twitter/X cards, canonical links, `hreflang` alternates, and Schema.org JSON-LD (`ProfessionalService`, `Course`, `FAQPage`).
- **Spam-Protected Contact (Zero Public Email)**: No email address or `mailto:` link is ever published in HTML, JavaScript bundles, or documentation. `POST /api/contact` enforces an invisible honeypot field, human fill-time verification, sliding-window IP rate limiting, strict server-side validation, and optional private HTTPS webhook forwarding (`CONTACT_WEBHOOK_URL`).
- **Modern Accessible UX**: Vibrant cobalt/cyan/violet gradient accents over a crisp light neutral canvas, human-plus-AI teamwork photography, WCAG AA contrast, native `<dialog>` modals, keyboard navigation, and `prefers-reduced-motion` support.
- **Interactive Scope Estimator**: Pure unit-tested calculator recommending training tracks, days, workshop hours, and cohorts based on team size, AI maturity, and goal.
- **Public GitHub Ready**: MIT License, contribution guidelines, security policy, Code of Conduct, automated CI workflow, and dedicated documentation for **users**, **developers**, and **AI agents**.

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev
```

Visit `http://localhost:3000` (French default) or `http://localhost:3000/?lang=en` (English).

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Express + Vite server on port `3000` |
| `npm test` | Runs Node unit tests (`src/shared/*.test.ts`) |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm start` | Runs the production server |

## Documentation Index

- **Users**: [`docs/USER_GUIDE.md`](docs/USER_GUIDE.md)
- **Developers**: [`docs/DEVELOPER_GUIDE.md`](docs/DEVELOPER_GUIDE.md)
- **AI Agents**: [`AGENTS.md`](AGENTS.md) & [`docs/AGENT_GUIDE.md`](docs/AGENT_GUIDE.md)
- **Community & Security**: [`CONTRIBUTING.md`](CONTRIBUTING.md) · [`SECURITY.md`](SECURITY.md) · [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)

## Privacy & Anti-Spam Design

This repository is safe to publish publicly:
- Zero API keys, tokens, or credentials committed.
- Zero personal email addresses committed or rendered publicly.
- Configure `CONTACT_WEBHOOK_URL` privately in your deployment environment to forward validated inquiries to Slack, Discord, Make, or a private email relay.

## License

Released under the [MIT License](LICENSE).
