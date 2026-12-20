export type Locale = 'fr' | 'en';

export type ContactTopic = 'training' | 'engineering' | 'agents' | 'speaking';

export interface ContactSubmissionInput {
  name?: unknown;
  organization?: unknown;
  replyChannel?: unknown;
  topic?: unknown;
  teamSize?: unknown;
  message?: unknown;
  locale?: unknown;
  website?: unknown;
  renderedAt?: unknown;
}

export interface SanitizedContactSubmission {
  name: string;
  organization: string;
  replyChannel: string;
  topic: ContactTopic;
  teamSize: number;
  message: string;
  locale: Locale;
}

export type ValidationField =
  | 'name'
  | 'organization'
  | 'replyChannel'
  | 'topic'
  | 'teamSize'
  | 'message';

export interface ContactValidationResult {
  ok: boolean;
  isBot?: boolean;
  botReason?: 'honeypot' | 'too_fast';
  errors: Partial<Record<ValidationField, string>>;
  data?: SanitizedContactSubmission;
}

const VALID_TOPICS: readonly ContactTopic[] = [
  'training',
  'engineering',
  'agents',
  'speaking',
];

const EMAIL_PATTERN = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
const HTTPS_LINK_PATTERN = /^https:\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/[^\s]*)?$/;

export const MIN_HUMAN_FILL_MS = 1800;
export const MAX_FORM_AGE_MS = 1000 * 60 * 60 * 24;

function cleanSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLen);
}

export function isValidReplyChannel(value: string): boolean {
  if (!value || value.length > 200) return false;
  return EMAIL_PATTERN.test(value) || HTTPS_LINK_PATTERN.test(value);
}

export function validateContactSubmission(
  input: ContactSubmissionInput,
  nowMs: number = Date.now(),
  options: { checkTiming?: boolean } = {},
): ContactValidationResult {
  const checkTiming = options.checkTiming ?? true;
  const locale: Locale = input.locale === 'en' ? 'en' : 'fr';
  const honeypot = typeof input.website === 'string' ? input.website.trim() : '';

  if (honeypot.length > 0) {
    return { ok: false, isBot: true, botReason: 'honeypot', errors: {} };
  }

  if (checkTiming) {
    const renderedAt =
      typeof input.renderedAt === 'number'
        ? input.renderedAt
        : Number(input.renderedAt);
    if (!Number.isFinite(renderedAt)) {
      return { ok: false, isBot: true, botReason: 'too_fast', errors: {} };
    }
    const elapsed = nowMs - renderedAt;
    if (elapsed < MIN_HUMAN_FILL_MS || elapsed > MAX_FORM_AGE_MS) {
      return { ok: false, isBot: true, botReason: 'too_fast', errors: {} };
    }
  }

  const name = cleanSingleLine(input.name, 100);
  const organization = cleanSingleLine(input.organization, 120);
  const replyChannel = cleanSingleLine(input.replyChannel, 200);
  const message = cleanMultiLine(input.message, 2000);
  const rawTopic = typeof input.topic === 'string' ? input.topic : '';
  const topic = VALID_TOPICS.includes(rawTopic as ContactTopic)
    ? (rawTopic as ContactTopic)
    : null;
  const parsedTeamSize =
    typeof input.teamSize === 'number'
      ? input.teamSize
      : Number(input.teamSize);

  const errors: Partial<Record<ValidationField, string>> = {};
  const t =
    locale === 'fr'
      ? {
          name: 'Indiquez votre nom (2 à 100 caractères).',
          replyChannel:
            'Indiquez un canal de réponse privé valide (e-mail ou lien LinkedIn en https://).',
          topic: 'Choisissez un sujet.',
          teamSize: 'Précisez une taille d’équipe entre 1 et 500.',
          message: 'Décrivez brièvement votre besoin (20 à 2000 caractères).',
        }
      : {
          name: 'Please enter your name (2 to 100 characters).',
          replyChannel:
            'Please provide a valid private reply channel (email or https:// LinkedIn URL).',
          topic: 'Please select a topic.',
          teamSize: 'Please specify a team size between 1 and 500.',
          message: 'Please describe your goals (20 to 2000 characters).',
        };

  if (name.length < 2) errors.name = t.name;
  if (!isValidReplyChannel(replyChannel)) errors.replyChannel = t.replyChannel;
  if (!topic) errors.topic = t.topic;
  if (
    !Number.isFinite(parsedTeamSize) ||
    parsedTeamSize < 1 ||
    parsedTeamSize > 500
  ) {
    errors.teamSize = t.teamSize;
  }
  if (message.length < 20) errors.message = t.message;

  if (Object.keys(errors).length > 0 || !topic) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: {
      name,
      organization,
      replyChannel,
      topic,
      teamSize: Math.round(parsedTeamSize),
      message,
      locale,
    },
  };
}

export function generateInquiryReference(nowMs: number = Date.now(), randomHex?: string): string {
  const datePart = new Date(nowMs).toISOString().slice(2, 10).replace(/-/g, '');
  const suffix = (
    randomHex ?? Math.floor(Math.random() * 0xffff).toString(16)
  )
    .toUpperCase()
    .padStart(4, '0')
    .slice(0, 4);
  return `FAI-${datePart}-${suffix}`;
}

export interface RateLimitEntry {
  timestamps: number[];
}

export class SlidingWindowRateLimiter {
  private readonly store = new Map<string, RateLimitEntry>();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(maxRequests: number = 5, windowMs: number = 600_000) {
    this.maxRequests = Math.max(1, maxRequests);
    this.windowMs = Math.max(1000, windowMs);
  }

  check(key: string, nowMs: number = Date.now()): {
    allowed: boolean;
    remaining: number;
    retryAfterSec: number;
  } {
    const safeKey = key || 'unknown';
    const cutoff = nowMs - this.windowMs;
    const current = this.store.get(safeKey);
    const active = current
      ? current.timestamps.filter((ts) => ts > cutoff)
      : [];

    if (active.length >= this.maxRequests) {
      const oldest = active[0];
      const retryAfterSec = Math.max(
        1,
        Math.ceil((oldest + this.windowMs - nowMs) / 1000),
      );
      this.store.set(safeKey, { timestamps: active });
      return { allowed: false, remaining: 0, retryAfterSec };
    }

    active.push(nowMs);
    this.store.set(safeKey, { timestamps: active });

    if (this.store.size > 2000) {
      for (const [entryKey, entry] of this.store.entries()) {
        if (entry.timestamps.every((ts) => ts <= cutoff)) {
          this.store.delete(entryKey);
        }
      }
    }

    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - active.length),
      retryAfterSec: 0,
    };
  }
}

export function isSafeWebhookUrl(rawUrl: string): boolean {
  if (!rawUrl) return false;
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:') return false;
  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === '169.254.169.254' ||
    host.endsWith('.local') ||
    host.startsWith('10.') ||
    host.startsWith('192.168.')
  ) {
    return false;
  }
  const private172 = /^172\.(1[6-9]|2\d|3[0-1])\./;
  if (private172.test(host)) return false;
  return true;
}
