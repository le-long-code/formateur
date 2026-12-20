import type { TranslationDictionary } from '../i18n/types.ts';
import { SafeImage } from './SafeImage.tsx';

interface CapabilitiesBentoProps {
  copy: TranslationDictionary['capabilities'];
}

export function CapabilitiesBento({ copy }: CapabilitiesBentoProps) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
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

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {copy.items.map((item) => {
          const isWide = item.span === 'wide';
          return (
            <article
              key={item.number}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-colors duration-200 hover:border-[#93C5FD] ${
                isWide ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
              }`}
            >
              <div
                className={`overflow-hidden bg-[#EFF6FF] p-2 ${
                  isWide ? 'lg:col-span-6 lg:flex' : ''
                }`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  className={`aspect-[4/3] w-full rounded-xl transition-transform duration-300 group-hover:scale-[1.02] ${
                    isWide ? 'lg:h-full' : ''
                  }`}
                />
              </div>

              <div
                className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                  isWide ? 'lg:col-span-6' : ''
                }`}
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-[#2563EB]">
                    {item.number}. {item.formatMeta}
                  </p>
                  <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {item.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-[#E2E8F0] pt-5 text-sm text-[#334155]">
                  {item.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0891B2]"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
