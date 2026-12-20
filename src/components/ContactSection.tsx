import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/types.ts';
import {
  validateContactSubmission,
  type ContactTopic,
  type Locale,
  type ValidationField,
} from '../shared/contact.ts';

interface ContactSectionProps {
  copy: TranslationDictionary['contact'];
  locale: Locale;
  prefill: { topic: ContactTopic; teamSize: number; note: string } | null;
  onPrefillConsumed: () => void;
}

const TOPIC_KEYS: ContactTopic[] = ['training', 'engineering', 'agents', 'speaking'];

export function ContactSection({
  copy,
  locale,
  prefill,
  onPrefillConsumed,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [replyChannel, setReplyChannel] = useState('');
  const [topic, setTopic] = useState<ContactTopic>('training');
  const [teamSize, setTeamSize] = useState<string>('8');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [renderedAt, setRenderedAt] = useState<number>(() => Date.now());
  const [errors, setErrors] = useState<Partial<Record<ValidationField, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    mode: string;
  } | null>(null);

  useEffect(() => {
    setRenderedAt(Date.now());
  }, []);

  useEffect(() => {
    if (!prefill) return;
    setTopic(prefill.topic);
    setTeamSize(String(prefill.teamSize));
    setMessage((prev) =>
      prev.trim().length === 0 ? prefill.note : `${prefill.note}\n\n${prev}`,
    );
    setReceipt(null);
    onPrefillConsumed();
  }, [prefill, onPrefillConsumed]);

  const handleReset = () => {
    setReceipt(null);
    setErrors({});
    setServerError(null);
    setName('');
    setOrganization('');
    setReplyChannel('');
    setMessage('');
    setWebsite('');
    setRenderedAt(Date.now());
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const clientCheck = validateContactSubmission(
      {
        name,
        organization,
        replyChannel,
        topic,
        teamSize: Number(teamSize),
        message,
        locale,
        website,
        renderedAt,
      },
      Date.now(),
      { checkTiming: false },
    );

    if (!clientCheck.ok && !clientCheck.isBot) {
      setErrors(clientCheck.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          organization,
          replyChannel,
          topic,
          teamSize: Number(teamSize),
          message,
          locale,
          website,
          renderedAt,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        mode?: string;
        error?: string;
        errors?: Partial<Record<ValidationField, string>>;
      };

      if (response.status === 429) {
        setServerError(copy.errorRateLimit);
        return;
      }

      if (!response.ok || !payload.ok) {
        if (payload.errors) setErrors(payload.errors);
        setServerError(copy.errorGeneric);
        return;
      }

      setReceipt({
        referenceId: payload.referenceId ?? 'FAI-OK',
        mode: payload.mode ?? 'accepted',
      });
    } catch {
      setServerError(copy.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="gradient-warm-mesh border-t border-[#E2E8F0] py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <span>{copy.privacyNote}</span>
          </div>
          <h2
            className="font-display mt-4 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {copy.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">
            {copy.subheading}
          </p>

          <ul className="mt-8 space-y-3 border-t border-[#CBD5E1]/80 pt-6 text-sm text-[#334155]">
            {copy.protectionPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED]"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-sm sm:p-8">
            {receipt ? (
              <div
                role="status"
                aria-live="polite"
                className="py-6 text-center sm:py-10"
              >
                <CheckCircle2
                  className="mx-auto h-12 w-12 text-[#0891B2]"
                  aria-hidden="true"
                />
                <h3 className="font-display mt-4 text-2xl font-bold text-[#0F172A]">
                  {copy.successTitle}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#475569]">
                  {copy.successBody}
                </p>
                <div className="mx-auto mt-6 inline-block rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3">
                  <p className="text-xs font-medium text-[#64748B]">
                    {copy.referenceLabel}
                  </p>
                  <p className="font-mono tabular-nums mt-1 text-lg font-semibold text-[#0F172A]">
                    {receipt.referenceId}
                  </p>
                </div>
                {receipt.mode === 'preview' && (
                  <p className="mx-auto mt-5 max-w-lg rounded-lg border border-[#BAE6FD] bg-[#F0F9FF] px-4 py-3 text-xs leading-relaxed text-[#0C4A6E]">
                    {copy.previewNotice}
                  </p>
                )}
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    {copy.resetAction}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Invisible honeypot trap — never visible to humans or assistive tech */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#0F172A]"
                    >
                      {copy.fields.name}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.fields.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:bg-white"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-sm font-medium text-[#0F172A]"
                    >
                      {copy.fields.organization}
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={copy.fields.organizationPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-reply"
                    className="block text-sm font-medium text-[#0F172A]"
                  >
                    {copy.fields.replyChannel}
                  </label>
                  <input
                    id="contact-reply"
                    type="text"
                    required
                    value={replyChannel}
                    onChange={(e) => setReplyChannel(e.target.value)}
                    placeholder={copy.fields.replyChannelPlaceholder}
                    aria-invalid={Boolean(errors.replyChannel)}
                    className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:bg-white"
                  />
                  <p className="mt-1 text-xs text-[#64748B]">
                    {copy.fields.replyChannelHint}
                  </p>
                  {errors.replyChannel && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                      {errors.replyChannel}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-3 sm:items-end">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-[#0F172A]"
                    >
                      {copy.fields.topic}
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value as ContactTopic)}
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#2563EB] focus:bg-white"
                    >
                      {TOPIC_KEYS.map((key) => (
                        <option key={key} value={key}>
                          {copy.fields.topics[key]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-team-size"
                      className="block text-sm font-medium text-[#0F172A]"
                    >
                      {copy.fields.teamSize}
                    </label>
                    <input
                      id="contact-team-size"
                      type="number"
                      min={1}
                      max={500}
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      aria-invalid={Boolean(errors.teamSize)}
                      className="font-mono tabular-nums mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#2563EB] focus:bg-white"
                    />
                    {errors.teamSize && (
                      <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                        {errors.teamSize}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#0F172A]"
                  >
                    {copy.fields.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.fields.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full resize-y rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:bg-white"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {serverError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#991B1B]"
                  >
                    {serverError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="gradient-brand-bg w-full cursor-pointer rounded-xl px-6 py-3.5 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? copy.submitting : copy.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
