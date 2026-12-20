import { BookOpen } from 'lucide-react';
import { IMAGES } from '../data/images.ts';
import type { TranslationDictionary } from '../i18n/types.ts';
import { SafeImage } from './SafeImage.tsx';

interface AboutSectionProps {
  copy: TranslationDictionary['about'];
  onOpenDocs: (tab?: 'users' | 'developers' | 'agents') => void;
}

export function AboutSection({ copy, onOpenDocs }: AboutSectionProps) {
  return (
    <section className="border-y border-[#E2E8F0] bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
            <SafeImage
              src={IMAGES.trainerPortrait}
              alt={copy.imageAlt}
              aspectClassName="aspect-[3/4]"
              className="aspect-[3/4] w-full rounded-xl object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2
            className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {copy.heading}
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-[#475569]">
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <h3 className="font-display mt-8 text-base font-semibold text-[#0F172A]">
            {copy.principlesHeading}
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {copy.principles.map((principle) => (
              <div
                key={principle.title}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <p className="text-sm font-semibold text-[#0F172A]">
                  {principle.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenDocs('developers')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#1D4ED8]"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              {copy.docsCta}
            </button>
            <p className="text-xs font-medium text-[#64748B]">
              {copy.githubLabel}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
