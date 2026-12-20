import test from 'node:test';
import assert from 'node:assert/strict';
import { estimateEngagement } from './estimator.ts';
import {
  buildRobotsTxt,
  buildSeoConfig,
  buildSitemapXml,
  normalizeOrigin,
  renderSeoHeadTags,
} from './seo.ts';

test('estimator recommends discovery for small exploring upskill teams', () => {
  const out = estimateEngagement({
    teamSize: 8,
    maturity: 'exploring',
    goal: 'upskill',
  });
  assert.equal(out.recommendedTrack, 'discovery');
  assert.equal(out.cohorts, 1);
  assert.equal(out.durationDays, 1);
});

test('estimator recommends sprint for piloting accelerate teams and splits cohorts', () => {
  const out = estimateEngagement({
    teamSize: 20,
    maturity: 'piloting',
    goal: 'accelerate',
  });
  assert.equal(out.recommendedTrack, 'sprint');
  assert.equal(out.cohorts, 2);
  assert.equal(out.workshopHours, 28);
});

test('estimator recommends coaching for agents goal regardless of maturity', () => {
  const out = estimateEngagement({
    teamSize: 10,
    maturity: 'exploring',
    goal: 'agents',
  });
  assert.equal(out.recommendedTrack, 'coaching');
  assert.ok(out.cadenceWeeks >= 4);
});

test('SEO helpers generate bilingual hreflang, canonical, JSON-LD, robots, and sitemap', () => {
  assert.equal(normalizeOrigin('MY_APP_URL'), 'https://formateur.ai.studio');
  const enSeo = buildSeoConfig('en', 'https://formateur.ai.studio', [
    { question: 'Why no public email?', answer: 'To prevent spam harvesting.' },
  ]);
  assert.equal(enSeo.canonicalUrl, 'https://formateur.ai.studio/?lang=en');
  assert.equal(enSeo.jsonLd.length, 3);

  const headTags = renderSeoHeadTags(enSeo);
  assert.ok(headTags.includes('hreflang="fr"'));
  assert.ok(headTags.includes('hreflang="en"'));
  assert.ok(headTags.includes('application/ld+json'));

  const robots = buildRobotsTxt('https://formateur.ai.studio');
  assert.ok(robots.includes('Disallow: /api/'));
  assert.ok(robots.includes('Sitemap: https://formateur.ai.studio/sitemap.xml'));

  const sitemap = buildSitemapXml('https://formateur.ai.studio', '2026-12-20');
  assert.ok(sitemap.includes('<loc>https://formateur.ai.studio/</loc>'));
  assert.ok(sitemap.includes('<loc>https://formateur.ai.studio/?lang=en</loc>'));
});
