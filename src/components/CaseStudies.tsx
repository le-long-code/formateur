import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { CaseStudyItem, TranslationDictionary } from '../i18n/types.ts';

interface CaseStudiesProps {
  copy: TranslationDictionary['cases'];
}

export function CaseStudies({ copy }: CaseStudiesProps) {
  const [selected, setSelected] = useState<CaseStudyItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  return (
    <section id="cases" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
      <div className="max-w-2xl">
        <h2
          className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          {copy.heading}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
          {copy.subheading}
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {copy.items.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 transition-colors duration-200 hover:border-[#93C5FD]"
          >
            <div>
              <p className="text-xs font-medium text-[#64748B]">
                {item.domain} · {item.timeframe}
              </p>
              <p className="gradient-brand-text font-mono tabular-nums mt-4 text-4xl font-bold tracking-tight">
                {item.metricValue}
              </p>
              <p className="mt-1 text-xs font-medium text-[#475569]">
                {item.metricLabel}
              </p>
              <h3 className="font-display mt-4 text-lg font-semibold leading-snug text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {item.summary}
              </p>
            </div>

            <div className="mt-6 border-t border-[#E2E8F0] pt-4">
              <p className="text-xs leading-relaxed text-[#334155]">
                “{item.quote}”
              </p>
              <p className="mt-2 text-xs font-medium text-[#64748B]">
                {item.author} · {item.role}, {item.company}
              </p>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#7C3AED]"
              >
                {copy.readMore}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          setSelected(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelected(null);
        }}
        aria-labelledby="case-dialog-title"
        className="m-auto w-[min(92vw,42rem)] rounded-2xl border border-[#CBD5E1] bg-white p-0 text-[#0F172A] shadow-2xl backdrop:bg-[#0F172A]/50 backdrop:backdrop-blur-xs"
      >
        {selected && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#64748B]">
                  {selected.domain} · {selected.timeframe}
                </p>
                <h3
                  id="case-dialog-title"
                  className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F172A]"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={copy.closeDialog}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 rounded-xl bg-gradient-to-r from-[#EFF6FF] via-[#ECFEFF] to-[#F5F3FF] p-4">
              <p className="gradient-brand-text font-mono tabular-nums text-3xl font-bold">
                {selected.metricValue}
              </p>
              <p className="text-sm font-medium text-[#334155]">
                {selected.metricLabel}
              </p>
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#334155]">
              <div>
                <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                  {copy.challengeLabel}
                </h4>
                <p className="mt-1">{selected.challenge}</p>
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                  {copy.approachLabel}
                </h4>
                <p className="mt-1">{selected.approach}</p>
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                  {copy.impactLabel}
                </h4>
                <ul className="mt-1.5 space-y-1.5">
                  {selected.impact.map((line) => (
                    <li key={line}>— {line}</li>
                  ))}
                </ul>
              </div>
            </div>

            <blockquote className="mt-6 border-t border-[#E2E8F0] pt-5 text-sm text-[#334155]">
              <p>“{selected.quote}”</p>
              <footer className="mt-2 text-xs font-medium text-[#64748B]">
                {selected.author} · {selected.role}, {selected.company}
              </footer>
            </blockquote>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="cursor-pointer rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
              >
                {copy.closeDialog}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
