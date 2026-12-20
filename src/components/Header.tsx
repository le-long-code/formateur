import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/types.ts';
import type { Locale } from '../shared/contact.ts';

interface HeaderProps {
  copy: TranslationDictionary['nav'];
  onToggleLocale: (next: Locale) => void;
  otherLocale: Locale;
}

export function Header({ copy, onToggleLocale, otherLocale }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0]/90 bg-[#F8FAFC]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#top"
          className="font-display whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-[#0F172A] transition-opacity hover:opacity-80"
        >
          formateur.ai.studio
        </a>

        {/* Zone 2: Concise single-line navigation links + language toggle */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-sm font-medium text-[#475569] md:flex"
        >
          <a
            href="#services"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0F172A] hover:underline underline-offset-4"
          >
            {copy.services}
          </a>
          <a
            href="#training"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0F172A] hover:underline underline-offset-4"
          >
            {copy.training}
          </a>
          <a
            href="#cases"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0F172A] hover:underline underline-offset-4"
          >
            {copy.cases}
          </a>
          <a
            href="#faq"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0F172A] hover:underline underline-offset-4"
          >
            {copy.faq}
          </a>
          <button
            type="button"
            onClick={() => onToggleLocale(otherLocale)}
            aria-label={copy.switchLangAria}
            className="whitespace-nowrap shrink-0 cursor-pointer border-l border-[#CBD5E1] pl-5 font-mono text-xs font-semibold text-[#2563EB] transition-colors hover:text-[#7C3AED]"
          >
            {copy.switchLang}
          </button>
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="gradient-brand-bg hidden whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 sm:inline-flex"
          >
            {copy.cta}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? copy.closeMenuAria : copy.openMenuAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#0F172A] transition-colors hover:bg-[#E2E8F0]/70 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#E2E8F0] bg-white px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3 text-base font-medium text-[#0F172A]">
            <a href="#services" onClick={() => setMenuOpen(false)} className="py-1.5">
              {copy.services}
            </a>
            <a href="#training" onClick={() => setMenuOpen(false)} className="py-1.5">
              {copy.training}
            </a>
            <a href="#cases" onClick={() => setMenuOpen(false)} className="py-1.5">
              {copy.cases}
            </a>
            <a href="#faq" onClick={() => setMenuOpen(false)} className="py-1.5">
              {copy.faq}
            </a>
            <div className="mt-2 flex items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4">
              <button
                type="button"
                onClick={() => {
                  onToggleLocale(otherLocale);
                  setMenuOpen(false);
                }}
                aria-label={copy.switchLangAria}
                className="font-mono text-sm font-semibold text-[#2563EB]"
              >
                {copy.switchLang}
              </button>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="gradient-brand-bg whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
              >
                {copy.cta}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
