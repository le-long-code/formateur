import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  generateInquiryReference,
  isSafeWebhookUrl,
  SlidingWindowRateLimiter,
  validateContactSubmission,
  type Locale,
} from './src/shared/contact.ts';
import {
  buildRobotsTxt,
  buildSeoConfig,
  buildSitemapXml,
  escapeHtmlAttribute,
  renderSeoHeadTags,
} from './src/shared/seo.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT ?? 3000);

const rateLimitMax = Number(process.env.CONTACT_RATE_LIMIT_MAX ?? 5);
const rateLimitWindowMs = Number(process.env.CONTACT_RATE_LIMIT_WINDOW_MS ?? 600_000);
const contactLimiter = new SlidingWindowRateLimiter(
  Number.isFinite(rateLimitMax) ? rateLimitMax : 5,
  Number.isFinite(rateLimitWindowMs) ? rateLimitWindowMs : 600_000,
);

const allowedOriginsEnv = (process.env.ALLOWED_ORIGINS ?? '')
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean);

function detectLocale(req: Request): Locale {
  if (req.query.lang === 'en' || req.path === '/en' || req.path.startsWith('/en/')) {
    return 'en';
  }
  return 'fr';
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress ?? 'unknown';
}

function isOriginTrusted(req: Request): boolean {
  const origin = req.headers.origin;
  if (!origin || typeof origin !== 'string') return true;
  if (allowedOriginsEnv.includes(origin)) return true;
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const forwardedHost = String(req.headers['x-forwarded-host'] ?? '')
      .split(',')[0]
      .trim()
      .toLowerCase();
    const directHost = String(req.headers.host ?? '').toLowerCase();
    return originHost === forwardedHost || originHost === directHost;
  } catch {
    return false;
  }
}

function applySeoToHtml(template: string, locale: Locale): string {
  const seo = buildSeoConfig(locale, process.env.APP_URL);
  return template
    .replace(/<html lang="[^"]*">/, `<html lang="${locale}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttribute(seo.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtmlAttribute(seo.description)}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*" \/>/,
      `<meta property="og:title" content="${escapeHtmlAttribute(seo.title)}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeHtmlAttribute(seo.description)}" />`,
    )
    .replace(
      /<meta property="og:locale" content="[^"]*" \/>/,
      `<meta property="og:locale" content="${seo.ogLocale}" />`,
    )
    .replace(
      /<meta property="og:locale:alternate" content="[^"]*" \/>/,
      `<meta property="og:locale:alternate" content="${seo.ogLocaleAlternate}" />`,
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*" \/>/,
      `<meta name="twitter:title" content="${escapeHtmlAttribute(seo.title)}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapeHtmlAttribute(seo.description)}" />`,
    )
    .replace('<!-- __SEO_HEAD__ -->', renderSeoHeadTags(seo));
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.get('/robots.txt', (_req: Request, res: Response) => {
    res.type('text/plain').send(buildRobotsTxt(process.env.APP_URL));
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    res.type('application/xml').send(buildSitemapXml(process.env.APP_URL));
  });

  app.get('/api/contact/init', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      issuedAt: Date.now(),
      webhookConfigured: isSafeWebhookUrl(process.env.CONTACT_WEBHOOK_URL ?? ''),
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');

    if (!isOriginTrusted(req)) {
      res.status(403).json({
        ok: false,
        error: 'untrusted_origin',
      });
      return;
    }

    const clientIp = getClientIp(req);
    const rateCheck = contactLimiter.check(clientIp);
    if (!rateCheck.allowed) {
      res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
      res.status(429).json({
        ok: false,
        error: 'rate_limited',
        retryAfterSec: rateCheck.retryAfterSec,
      });
      return;
    }

    const body =
      req.body && typeof req.body === 'object' ? req.body : {};
    const validation = validateContactSubmission(body, Date.now());

    if (validation.isBot) {
      // Respond cleanly without revealing trap heuristics to automated bots.
      res.status(200).json({
        ok: true,
        referenceId: generateInquiryReference(),
        mode: 'accepted',
      });
      return;
    }

    if (!validation.ok || !validation.data) {
      res.status(400).json({
        ok: false,
        error: 'validation_failed',
        errors: validation.errors,
      });
      return;
    }

    const referenceId = generateInquiryReference();
    const webhookUrl = (process.env.CONTACT_WEBHOOK_URL ?? '').trim();

    if (webhookUrl) {
      if (!isSafeWebhookUrl(webhookUrl)) {
        res.status(503).json({
          ok: false,
          error: 'delivery_misconfigured',
        });
        return;
      }

      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        const webhookResponse = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            referenceId,
            source: 'formateur.ai.studio',
            receivedAt: new Date().toISOString(),
            ...validation.data,
          }),
        });
        clearTimeout(timeout);

        if (!webhookResponse.ok) {
          res.status(502).json({
            ok: false,
            error: 'delivery_failed',
          });
          return;
        }

        res.status(200).json({
          ok: true,
          referenceId,
          mode: 'forwarded',
        });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          error: 'delivery_failed',
        });
        return;
      }
    }

    // No webhook configured (e.g. local preview): acknowledge validated submission without storing PII.
    res.status(200).json({
      ok: true,
      referenceId,
      mode: 'preview',
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req: Request, res: Response, next) => {
      if (req.originalUrl.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'not_found' });
        return;
      }
      try {
        const locale = detectLocale(req);
        const rawTemplate = fs.readFileSync(
          path.resolve(__dirname, 'index.html'),
          'utf-8',
        );
        const transformed = await vite.transformIndexHtml(
          req.originalUrl,
          applySeoToHtml(rawTemplate, locale),
        );
        res.status(200).set({ 'Content-Type': 'text/html' }).end(transformed);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexPath = path.join(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));

    app.use('*', (req: Request, res: Response) => {
      if (req.originalUrl.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'not_found' });
        return;
      }
      const locale = detectLocale(req);
      const rawTemplate = fs.readFileSync(indexPath, 'utf-8');
      res
        .status(200)
        .set({ 'Content-Type': 'text/html' })
        .end(applySeoToHtml(rawTemplate, locale));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`formateur.ai.studio listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
