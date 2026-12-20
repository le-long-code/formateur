import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateInquiryReference,
  isSafeWebhookUrl,
  isValidReplyChannel,
  MIN_HUMAN_FILL_MS,
  SlidingWindowRateLimiter,
  validateContactSubmission,
} from './contact.ts';

const NOW = 1_750_000_000_000;

test('accepts a valid French inquiry submitted after realistic delay', () => {
  const result = validateContactSubmission(
    {
      name: 'Camille Laurent',
      organization: 'Atelier Hexagone',
      replyChannel: 'camille@atelier-hexagone.example',
      topic: 'training',
      teamSize: 12,
      message: 'Nous souhaitons organiser un atelier pratique IA agile pour notre équipe produit.',
      locale: 'fr',
      website: '',
      renderedAt: NOW - MIN_HUMAN_FILL_MS - 1200,
    },
    NOW,
  );

  assert.equal(result.ok, true);
  assert.equal(result.data?.name, 'Camille Laurent');
  assert.equal(result.data?.teamSize, 12);
  assert.equal(result.data?.locale, 'fr');
});

test('accepts an HTTPS LinkedIn profile URL as private reply channel', () => {
  assert.equal(isValidReplyChannel('https://www.linkedin.com/in/example-profile'), true);
  assert.equal(isValidReplyChannel('http://insecure.example.com/in/test'), false);
  assert.equal(isValidReplyChannel('javascript:alert(1)'), false);
});

test('rejects bots filling the hidden honeypot field', () => {
  const result = validateContactSubmission(
    {
      name: 'Bot',
      replyChannel: 'bot@spam.example',
      topic: 'engineering',
      teamSize: 5,
      message: 'This message looks long enough but hits the honeypot trap.',
      locale: 'en',
      website: 'https://spam.example',
      renderedAt: NOW - 10_000,
    },
    NOW,
  );

  assert.equal(result.ok, false);
  assert.equal(result.isBot, true);
  assert.equal(result.botReason, 'honeypot');
});

test('rejects bots submitting faster than minimum human delay', () => {
  const result = validateContactSubmission(
    {
      name: 'Fast Bot',
      replyChannel: 'fast@spam.example',
      topic: 'agents',
      teamSize: 4,
      message: 'Automated instant form submission should be caught silently.',
      locale: 'en',
      website: '',
      renderedAt: NOW - 300,
    },
    NOW,
  );

  assert.equal(result.ok, false);
  assert.equal(result.isBot, true);
  assert.equal(result.botReason, 'too_fast');
});

test('returns localized validation errors for missing fields', () => {
  const result = validateContactSubmission(
    {
      name: 'A',
      replyChannel: 'not-valid',
      topic: 'unknown',
      teamSize: 0,
      message: 'Trop court',
      locale: 'fr',
      renderedAt: NOW - 5000,
    },
    NOW,
  );

  assert.equal(result.ok, false);
  assert.equal(result.isBot, undefined);
  assert.ok(result.errors.name);
  assert.ok(result.errors.replyChannel);
  assert.ok(result.errors.topic);
  assert.ok(result.errors.teamSize);
  assert.ok(result.errors.message);
});

test('sliding window rate limiter enforces max requests per window', () => {
  const limiter = new SlidingWindowRateLimiter(2, 10_000);
  assert.equal(limiter.check('1.2.3.4', NOW).allowed, true);
  assert.equal(limiter.check('1.2.3.4', NOW + 1000).allowed, true);
  const blocked = limiter.check('1.2.3.4', NOW + 2000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec >= 1);
  assert.equal(limiter.check('1.2.3.4', NOW + 11_000).allowed, true);
});

test('webhook URL safety guard blocks private, loopback, and non-HTTPS URLs', () => {
  assert.equal(isSafeWebhookUrl('https://hooks.example.com/services/abc'), true);
  assert.equal(isSafeWebhookUrl('http://hooks.example.com/services/abc'), false);
  assert.equal(isSafeWebhookUrl('https://localhost/hook'), false);
  assert.equal(isSafeWebhookUrl('https://127.0.0.1/hook'), false);
  assert.equal(isSafeWebhookUrl('https://169.254.169.254/latest/meta-data'), false);
  assert.equal(isSafeWebhookUrl('https://192.168.1.10/hook'), false);
});

test('generates deterministic-format inquiry references', () => {
  const ref = generateInquiryReference(Date.UTC(2026, 11, 20), 'a9f2');
  assert.equal(ref, 'FAI-261220-A9F2');
});
