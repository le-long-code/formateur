# Contributing to formateur.ai.studio

Thank you for helping improve **formateur.ai.studio**! We follow short, agile pull requests with clear acceptance checks.

## Before You Start

1. Never commit secrets, `.env` files, or personal email addresses.
2. Read [`AGENTS.md`](AGENTS.md) if you are using AI coding assistants.
3. Keep French (`src/i18n/fr.ts`) and English (`src/i18n/en.ts`) keys strictly synchronized.

## Agile Workflow

1. Create a focused branch (`feat/...`, `fix/...`, `docs/...`).
2. Keep changes small and reviewable.
3. Add or update unit tests in `src/shared/*.test.ts` when changing validation, SEO, or estimator logic.
4. Run all verification commands locally:
   ```bash
   npm test
   npm run lint
   npm run build
   ```
5. Open a pull request describing the user-visible outcome, accessibility checks, and test results.

## Commit Style

Use conventional prefixes: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`.

## Reporting Bugs or Ideas

Use the repository's GitHub Issues tab with the provided templates. For security issues, follow [`SECURITY.md`](SECURITY.md) instead of opening a public issue.
