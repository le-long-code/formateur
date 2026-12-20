import type { TranslationDictionary } from '../i18n/types.ts';
import type { Locale } from '../shared/contact.ts';

interface FooterProps {
  copy: TranslationDictionary['footer'];
  navCopy: TranslationDictionary['nav'];
  otherLocale: Locale;
  onToggleLocale: (next: Locale) => void;
  onOpenDocs: (tab: 'users' | 'developers' | 'agents') => void;
}

export function Footer({
  copy,
  navCopy,
  otherLocale,
  onToggleLocale,
  onOpenDocs,
}: FooterProps) {
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#0F172A] text-[#CBD5E1]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-white"
            >
              formateur.ai.studio
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              {copy.tagline}
            </p>
            <p className="mt-4 text-xs text-[#94A3B8]">{copy.antiSpamNote}</p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">
              {copy.navHeading}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#94A3B8]">
              <li>
                <a href="#services" className="hover:text-white">
                  {navCopy.services}
                </a>
              </li>
              <li>
                <a href="#training" className="hover:text-white">
                  {navCopy.training}
                </a>
              </li>
              <li>
                <a href="#cases" className="hover:text-white">
                  {navCopy.cases}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white">
                  {navCopy.faq}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">
              {copy.resourcesHeading}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#94A3B8]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDocs('users')}
                  className="cursor-pointer hover:text-white"
                >
                  {copy.docsUsers}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDocs('developers')}
                  className="cursor-pointer hover:text-white"
                >
                  {copy.docsDevelopers}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDocs('agents')}
                  className="cursor-pointer hover:text-white"
                >
                  {copy.docsAgents}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onToggleLocale(otherLocale)}
                  className="cursor-pointer font-mono text-xs font-semibold text-[#60A5FA] hover:text-white"
                >
                  {navCopy.switchLangAria}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#1E293B] pt-6 text-xs text-[#94A3B8]">
          <p>{copy.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
