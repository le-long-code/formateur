import type { Locale } from './contact.ts';

export interface SeoConfig {
  locale: Locale;
  title: string;
  description: string;
  canonicalUrl: string;
  alternateFrUrl: string;
  alternateEnUrl: string;
  siteName: string;
  ogLocale: string;
  ogLocaleAlternate: string;
  jsonLd: Record<string, unknown>[];
}

export const DEFAULT_PUBLIC_ORIGIN = 'https://formateur.ai.studio';

export function normalizeOrigin(rawOrigin?: string): string {
  const candidate = (rawOrigin ?? '').trim();
  if (!candidate || candidate === 'MY_APP_URL') {
    return DEFAULT_PUBLIC_ORIGIN;
  }
  try {
    const url = new URL(candidate);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return DEFAULT_PUBLIC_ORIGIN;
    }
    return url.origin;
  } catch {
    return DEFAULT_PUBLIC_ORIGIN;
  }
}

export function buildSeoConfig(
  locale: Locale,
  rawOrigin?: string,
  faqItems: Array<{ question: string; answer: string }> = [],
): SeoConfig {
  const origin = normalizeOrigin(rawOrigin);
  const alternateFrUrl = `${origin}/`;
  const alternateEnUrl = `${origin}/?lang=en`;
  const canonicalUrl = locale === 'en' ? alternateEnUrl : alternateFrUrl;

  const isFr = locale === 'fr';
  const title = isFr
    ? 'formateur.ai.studio — Ingénierie IA Agile & Formation'
    : 'formateur.ai.studio — Agile AI Engineering & Training';
  const description = isFr
    ? 'Formateur et ingénieur logiciel IA agile freelance. Formez vos équipes, concevez des agents IA utiles et accélérez vos livraisons en toute sécurité.'
    : 'Freelance agile AI software engineer and trainer. Upskill your teams, design reliable AI agent workflows, and ship faster with confidence.';

  const serviceSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'formateur.ai.studio',
    url: canonicalUrl,
    inLanguage: isFr ? 'fr-FR' : 'en-US',
    description,
    areaServed: ['FR', 'EU', 'Worldwide'],
    serviceType: isFr
      ? [
          'Formation IA pour équipes techniques',
          'Développement logiciel augmenté par IA',
          'Architecture de workflows d’agents IA',
        ]
      : [
          'AI engineering team training',
          'AI-augmented agile software development',
          'AI agent workflow architecture',
        ],
    knowsAbout: [
      'Agile Software Engineering',
      'AI Agents',
      'Human-AI Collaboration',
      'TypeScript',
      'LLM Workflows',
    ],
  };

  const courseSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: isFr
      ? 'Atelier Pratique : Équipes Agiles & Agents IA'
      : 'Hands-On Workshop: Agile Teams & AI Agents',
    description: isFr
      ? 'Apprenez à intégrer des agents IA dans vos revues de code, tests, spécifications et rituels agiles.'
      : 'Learn how to integrate AI agents into code reviews, testing, specs, and agile delivery workflows.',
    provider: {
      '@type': 'Organization',
      name: 'formateur.ai.studio',
      sameAs: origin,
    },
    inLanguage: isFr ? 'fr' : 'en',
  };

  const jsonLd: Record<string, unknown>[] = [serviceSchema, courseSchema];

  if (faqItems.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return {
    locale,
    title,
    description,
    canonicalUrl,
    alternateFrUrl,
    alternateEnUrl,
    siteName: 'formateur.ai.studio',
    ogLocale: isFr ? 'fr_FR' : 'en_US',
    ogLocaleAlternate: isFr ? 'en_US' : 'fr_FR',
    jsonLd,
  };
}

export function escapeHtmlAttribute(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderSeoHeadTags(config: SeoConfig): string {
  const safeJsonLd = config.jsonLd
    .map(
      (schema) =>
        `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
    )
    .join('\n    ');

  return [
    `<link rel="canonical" href="${escapeHtmlAttribute(config.canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="fr" href="${escapeHtmlAttribute(config.alternateFrUrl)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtmlAttribute(config.alternateEnUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttribute(config.alternateFrUrl)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttribute(config.canonicalUrl)}" />`,
    safeJsonLd,
  ].join('\n    ');
}

export function buildRobotsTxt(rawOrigin?: string): string {
  const origin = normalizeOrigin(rawOrigin);
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function buildSitemapXml(rawOrigin?: string, lastMod?: string): string {
  const origin = normalizeOrigin(rawOrigin);
  const date = (lastMod ?? new Date().toISOString()).slice(0, 10);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${origin}/</loc>
    <lastmod>${date}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="${origin}/" />
    <xhtml:link rel="alternate" hreflang="en" href="${origin}/?lang=en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/" />
  </url>
  <url>
    <loc>${origin}/?lang=en</loc>
    <lastmod>${date}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="${origin}/" />
    <xhtml:link rel="alternate" hreflang="en" href="${origin}/?lang=en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/" />
  </url>
</urlset>
`;
}
