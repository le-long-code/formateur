import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/images.ts';
import type { TranslationDictionary } from '../i18n/types.ts';
import { SafeImage } from './SafeImage.tsx';

interface HeroProps {
  copy: TranslationDictionary['hero'];
}

export function Hero({ copy }: HeroProps) {
  return (
    <section
      id="top"
      className="gradient-warm-mesh relative overflow-hidden border-b border-[#E2E8F0]/80 pb-16 pt-12 lg:pb-20 lg:pt-16"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="mb-4 text-sm font-medium text-[#475569]">
              {copy.locationNote}
            </p>
            <h1
              className="font-display text-[clamp(2.15rem,3.6vw,3.15rem)] font-bold leading-[1.09] tracking-tight text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              {copy.headlineStart}
              <span className="gradient-brand-text">{copy.headlineGradient}</span>
              {copy.headlineEnd}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569]">
              {copy.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="gradient-brand-bg inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5"
              >
                {copy.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#estimator"
                className="inline-flex items-center whitespace-nowrap rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#1D4ED8]"
              >
                {copy.secondaryCta}
              </a>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-7">
            <figure className="relative overflow-hidden rounded-2xl border border-[#CBD5E1]/70 bg-white p-2 shadow-lg shadow-[#2563EB]/10">
              <div className="relative overflow-hidden rounded-xl">
                <SafeImage
                  src={IMAGES.heroTeam}
                  alt={copy.imageAlt}
                  loading="eager"
                  aspectClassName="aspect-[16/9]"
                  className="aspect-[16/9] w-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F172A]/45 via-[#0F172A]/10 to-transparent"
                />
              </div>
              <figcaption className="px-3 pb-1.5 pt-3 text-xs font-medium text-[#475569]">
                {copy.caption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column quantified proof strip below the split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#CBD5E1]/80 pt-8 md:grid-cols-4 md:gap-8">
          {copy.stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="font-mono tabular-nums text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
                {stat.value}
              </p>
              <p className="text-xs leading-snug text-[#475569] sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
