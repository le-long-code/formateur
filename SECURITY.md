# Security Policy

## Reporting a Vulnerability Privately

Do **not** open public GitHub issues for security vulnerabilities, and do not expect a public email address in this repository.

Please report potential security issues through **GitHub Private Vulnerability Reporting** (`Security` tab -> `Report a vulnerability` on this repository).

Include:
- A clear description of the issue and affected route/component.
- Minimal reproduction steps.
- Suggested remediation if known.

## Security Safeguards Built Into This Project

- **No public email exposure**: Zero owner email addresses or `mailto:` links in HTML, JS bundles, or documentation.
- **Anti-spam contact endpoint (`POST /api/contact`)**:
  - Invisible honeypot trap (`website` field).
  - Minimum human fill-time validation (`MIN_HUMAN_FILL_MS`) and max form age (`MAX_FORM_AGE_MS`).
  - Sliding-window per-IP rate limiting (`CONTACT_RATE_LIMIT_MAX` / `CONTACT_RATE_LIMIT_WINDOW_MS`).
  - Origin verification against `Host` / `X-Forwarded-Host` / `ALLOWED_ORIGINS`.
  - Strict input sanitization, length caps, and type checks.
- **Outbound webhook protection**: `CONTACT_WEBHOOK_URL` must use `https:` and cannot target loopback, link-local, or private network addresses.
- **HTTP headers**: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and restrictive `Permissions-Policy`.
- **Secrets hygiene**: Private configuration lives exclusively in server-side environment variables documented in `.env.example`.

## Supported Versions

Only the latest default branch (`main`) receives active security fixes.
