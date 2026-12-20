import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection.tsx';
import { CapabilitiesBento } from './components/CapabilitiesBento.tsx';
import { CaseStudies } from './components/CaseStudies.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { DocsDrawer } from './components/DocsDrawer.tsx';
import { FaqSection } from './components/FaqSection.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { TrainingAndEstimator } from './components/TrainingAndEstimator.tsx';
import { en } from './i18n/en.ts';
import { fr } from './i18n/fr.ts';
import type { ContactTopic, Locale } from './shared/contact.ts';
import { buildSeoConfig } from './shared/seo.ts';

const STORAGE_KEY = 'formateur_locale';

function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'fr';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang === 'en' || queryLang === 'fr') return queryLang;
  if (window.location.pathname.startsWith('/en')) return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'fr') return saved;
  } catch {
    // Ignore storage access errors in strict browsing modes.
  }
  return 'fr';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(resolveInitialLocale);
  const [docsTab, setDocsTab] = useState<'users' | 'developers' | 'agents' | null>(null);
  const [contactPrefill, setContactPrefill] = useState<{
    topic: ContactTopic;
    teamSize: number;
    note: string;
  } | null>(null);

  const copy = locale === 'en' ? en : fr;

  useEffect(() => {
    const seo = buildSeoConfig(
      locale,
      window.location.origin,
      copy.faq.items,
    );
    document.documentElement.lang = locale;
    document.title = seo.title;

    const setMeta = (selector: string, content: string) => {
      const node = document.querySelector<HTMLMetaElement>(selector);
      if (node) node.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[property="og:locale"]', seo.ogLocale);
    setMeta('meta[property="og:locale:alternate"]', seo.ogLocaleAlternate);
    setMeta('meta[property="og:url"]', seo.canonicalUrl);
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', seo.canonicalUrl);

    const existingScript = document.getElementById('dynamic-jsonld');
    const scriptEl = existingScript ?? document.createElement('script');
    scriptEl.id = 'dynamic-jsonld';
    scriptEl.setAttribute('type', 'application/ld+json');
    scriptEl.textContent = JSON.stringify(seo.jsonLd);
    if (!existingScript) document.head.appendChild(scriptEl);
  }, [locale, copy.faq.items]);

  const handleToggleLocale = useCallback((next: Locale) => {
    setLocale(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
    const url = new URL(window.location.href);
    if (next === 'en') {
      url.searchParams.set('lang', 'en');
    } else {
      url.searchParams.delete('lang');
    }
    window.history.replaceState({}, '', url.toString());
  }, []);

  const handleApplyScope = useCallback(
    (payload: { topic: ContactTopic; teamSize: number; note: string }) => {
      setContactPrefill(payload);
    },
    [],
  );

  const handlePrefillConsumed = useCallback(() => {
    setContactPrefill(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0F172A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {locale === 'fr' ? 'Aller au contenu principal' : 'Skip to main content'}
      </a>

      <Header
        copy={copy.nav}
        otherLocale={copy.otherLocale}
        onToggleLocale={handleToggleLocale}
      />

      <main id="main-content">
        <Hero copy={copy.hero} />
        <CapabilitiesBento copy={copy.capabilities} />
        <TrainingAndEstimator
          copy={copy.training}
          onApplyScope={handleApplyScope}
        />
        <CaseStudies copy={copy.cases} />
        <AboutSection copy={copy.about} onOpenDocs={(tab = 'developers') => setDocsTab(tab)} />
        <FaqSection copy={copy.faq} />
        <ContactSection
          copy={copy.contact}
          locale={locale}
          prefill={contactPrefill}
          onPrefillConsumed={handlePrefillConsumed}
        />
      </main>

      <Footer
        copy={copy.footer}
        navCopy={copy.nav}
        otherLocale={copy.otherLocale}
        onToggleLocale={handleToggleLocale}
        onOpenDocs={(tab) => setDocsTab(tab)}
      />

      <DocsDrawer
        copy={copy.docs}
        activeTab={docsTab}
        onSelectTab={(tab) => setDocsTab(tab)}
        onClose={() => setDocsTab(null)}
      />
    </div>
  );
}
