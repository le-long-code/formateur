import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/types.ts';

interface FaqSectionProps {
  copy: TranslationDictionary['faq'];
}

export function FaqSection({ copy }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-6 py-20 lg:py-24">
      <div className="text-center">
        <h2
          className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          {copy.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#475569]">
          {copy.subheading}
        </p>
      </div>

      <div className="mt-12 divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white">
        {copy.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${idx}`}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F8FAFC]"
              >
                <span className="font-display text-base font-semibold text-[#0F172A] sm:text-lg">
                  {item.question}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-[#475569] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#2563EB]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div
                  id={`faq-panel-${idx}`}
                  className="px-6 pb-6 text-sm leading-relaxed text-[#475569] sm:text-base"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
