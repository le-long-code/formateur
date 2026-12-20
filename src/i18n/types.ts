import type { ContactTopic, Locale } from '../shared/contact.ts';
import type { EngagementGoal, MaturityLevel, RecommendedTrackId } from '../shared/estimator.ts';

export interface CapabilityItem {
  number: string;
  title: string;
  summary: string;
  outcomes: string[];
  formatMeta: string;
  image: string;
  imageAlt: string;
  span: 'wide' | 'narrow';
}

export interface TrainingTrack {
  id: RecommendedTrackId;
  tabLabel: string;
  title: string;
  durationMeta: string;
  audience: string;
  summary: string;
  agenda: Array<{ step: string; detail: string }>;
  deliverables: string[];
}

export interface CaseStudyItem {
  id: string;
  domain: string;
  timeframe: string;
  title: string;
  metricValue: string;
  metricLabel: string;
  summary: string;
  challenge: string;
  approach: string;
  impact: string[];
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DocTabContent {
  id: 'users' | 'developers' | 'agents';
  label: string;
  title: string;
  summary: string;
  sections: Array<{ heading: string; bullets: string[] }>;
}

export interface TranslationDictionary {
  locale: Locale;
  otherLocale: Locale;
  nav: {
    services: string;
    training: string;
    cases: string;
    faq: string;
    switchLang: string;
    switchLangAria: string;
    cta: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  hero: {
    locationNote: string;
    headlineStart: string;
    headlineGradient: string;
    headlineEnd: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    caption: string;
    stats: Array<{ value: string; label: string }>;
  };
  capabilities: {
    heading: string;
    subheading: string;
    items: CapabilityItem[];
  };
  training: {
    heading: string;
    subheading: string;
    agendaHeading: string;
    deliverablesHeading: string;
    tracks: TrainingTrack[];
    estimator: {
      heading: string;
      subheading: string;
      teamSizeLabel: string;
      teamUnit: string;
      maturityLabel: string;
      maturityOptions: Record<MaturityLevel, string>;
      goalLabel: string;
      goalOptions: Record<EngagementGoal, string>;
      recommendationLabel: string;
      durationLabel: string;
      daysUnit: string;
      hoursLabel: string;
      hoursUnit: string;
      cohortsLabel: string;
      prepLabel: string;
      cadenceLabel: string;
      weeksUnit: string;
      cta: string;
    };
  };
  cases: {
    heading: string;
    subheading: string;
    readMore: string;
    closeDialog: string;
    challengeLabel: string;
    approachLabel: string;
    impactLabel: string;
    items: CaseStudyItem[];
  };
  about: {
    heading: string;
    imageAlt: string;
    paragraphs: string[];
    principlesHeading: string;
    principles: Array<{ title: string; detail: string }>;
    docsCta: string;
    githubLabel: string;
  };
  faq: {
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  contact: {
    heading: string;
    subheading: string;
    privacyNote: string;
    protectionPoints: string[];
    fields: {
      name: string;
      namePlaceholder: string;
      organization: string;
      organizationPlaceholder: string;
      replyChannel: string;
      replyChannelPlaceholder: string;
      replyChannelHint: string;
      topic: string;
      topics: Record<ContactTopic, string>;
      teamSize: string;
      message: string;
      messagePlaceholder: string;
      honeypotLabel: string;
    };
    submit: string;
    submitting: string;
    previewNotice: string;
    errorGeneric: string;
    errorRateLimit: string;
    successTitle: string;
    successBody: string;
    referenceLabel: string;
    resetAction: string;
  };
  docs: {
    heading: string;
    close: string;
    intro: string;
    tabs: DocTabContent[];
  };
  footer: {
    tagline: string;
    navHeading: string;
    resourcesHeading: string;
    docsUsers: string;
    docsDevelopers: string;
    docsAgents: string;
    antiSpamNote: string;
    copyright: string;
  };
}
