import { IMAGES } from '../data/images.ts';
import type { TranslationDictionary } from './types.ts';

export const en: TranslationDictionary = {
  locale: 'en',
  otherLocale: 'fr',
  nav: {
    services: 'Services',
    training: 'Training',
    cases: 'Case Studies',
    faq: 'FAQ',
    switchLang: 'FR',
    switchLangAria: 'Basculer la langue en français',
    cta: 'Book a Conversation',
    openMenuAria: 'Open menu',
    closeMenuAria: 'Close menu',
  },
  hero: {
    locationNote: 'France & worldwide · English & Français · Agile engagements',
    headlineStart: 'Human teams ',
    headlineGradient: 'working with AI agents',
    headlineEnd: ' to ship better software faster.',
    subtitle:
      'Freelance agile AI software engineer and trainer. I help product and engineering teams integrate reliable AI agents into their delivery workflows without compromising quality or security.',
    primaryCta: 'Discuss Your Project',
    secondaryCta: 'Estimate a Workshop',
    imageAlt:
      'Software engineers and designers collaborating in a sunlit glass studio around AI agent workflow diagrams.',
    caption: 'Human + AI agent collaboration: framing, coding, testing, and continuous reviews.',
    stats: [
      { value: '240+', label: 'Engineers & PMs trained in 24 months' },
      { value: '-38%', label: 'Average PR review & docs cycle time' },
      { value: '12 wks', label: 'Typical time to productionize AI flows' },
      { value: '0', label: 'Public emails exposed (anti-spam native)' },
    ],
  },
  capabilities: {
    heading: 'What we build together',
    subheading:
      'Three complementary tracks focused on measurable deliverables and lasting team autonomy.',
    items: [
      {
        number: '01',
        title: 'AI-Augmented Agile Engineering',
        summary:
          'Hands-on agile delivery alongside your squads to architect, test, and ship dependable features using coding assistants and rigorous evaluation loops.',
        outcomes: [
          'Clean TypeScript architecture, APIs, and automated tests',
          'Team guardrails and structured AI code-review checklists',
          'Continuous skill transfer through pair programming',
        ],
        formatMeta: '2-week sprints · Remote or on-site',
        image: IMAGES.agileDev,
        imageAlt:
          'Two software engineers pair programming while reviewing an AI-assisted software architecture diagram.',
        span: 'wide',
      },
      {
        number: '02',
        title: 'Team Training & Workshops',
        summary:
          'Practical sessions built around your real stack: specification writing, structured prompting, assisted testing, and critical review against hallucinations.',
        outcomes: [
          'Guided exercises using your own repos and product cases',
          'Bilingual EN/FR playbooks and reusable team guides',
          'Clear before-and-after productivity measurements',
        ],
        formatMeta: 'Cohorts of 6 to 12 people · 1 to 4 days',
        image: IMAGES.teamWorkshop,
        imageAlt:
          'Hands-on agile AI training workshop in a bright conference room with colorful workflow sticky notes.',
        span: 'narrow',
      },
      {
        number: '03',
        title: 'Agentic Workflow Architecture',
        summary:
          'Design of focused AI agents connected to your tools (tickets, documentation, CI, QA) with explicit human checkpoints, observability, and cost guardrails.',
        outcomes: [
          'Reliable orchestration with human approval at key gates',
          'Clear documentation written for both developers and AI agents',
          'Strict security boundaries and server-side secret management',
        ],
        formatMeta: 'Audit, prototype, and production handoff',
        image: IMAGES.agentWorkflows,
        imageAlt:
          'Software architect and product designer mapping interconnected AI agent workflows on a glass board.',
        span: 'narrow',
      },
    ],
  },
  training: {
    heading: 'Training formats & agile estimator',
    subheading:
      'Pick the format matching your team maturity or model a realistic engagement scope below.',
    agendaHeading: 'Typical agenda',
    deliverablesHeading: 'Included deliverables',
    tracks: [
      {
        id: 'discovery',
        tabLabel: 'Discovery Workshop',
        title: 'Discovery Workshop: AI Productivity for Teams',
        durationMeta: '1 to 2 days · Product, engineering & design',
        audience: 'Teams starting out who want a clear, safe, practical foundation.',
        summary:
          'An intensive session that aligns everyone on effective patterns, avoids common privacy pitfalls, and delivers a team playbook you can use the next morning.',
        agenda: [
          { step: 'Morning — Foundations & limits', detail: 'Model capabilities, costs, data privacy, and human review loops.' },
          { step: 'Afternoon — Guided practice', detail: 'Story framing, testing, and assisted reviews on a live team case.' },
          { step: 'Close — 30-day roadmap', detail: 'Prioritize 3 measurable workflows and shared team rules.' },
        ],
        deliverables: [
          'Bilingual best-practices playbook (Markdown / Git)',
          'Usage & confidentiality guardrail checklist',
          '4-week outcome tracking rubric',
        ],
      },
      {
        id: 'sprint',
        tabLabel: 'Agile AI Sprint',
        title: 'Agile AI Sprint: Standardize Delivery Workflows',
        durationMeta: '3 to 6 days · Engineering teams (6 to 24 people)',
        audience: 'Teams already experimenting with AI who want consistent, repeatable gains.',
        summary:
          'Two focused iterations to instrument your Git repositories, author crisp AI agent instructions, and streamline repetitive QA and documentation steps.',
        agenda: [
          { step: 'Step 1 — Flow mapping', detail: 'Spot bottlenecks between specification, pull request, and release.' },
          { step: 'Step 2 — Repo enablement', detail: 'Create AGENTS.md instructions, checklists, and PR templates.' },
          { step: 'Step 3 — Evaluation loops', detail: 'Automated tests paired with human + agent review habits.' },
        ],
        deliverables: [
          'Repository blueprint ready for engineers and AI agents',
          'Versioned, verified prompt and workflow library',
          'Measured velocity and quality summary report',
        ],
      },
      {
        id: 'coaching',
        tabLabel: 'Embedded Coaching',
        title: 'Embedded Coaching & Production Agent Workflows',
        durationMeta: '4 to 12 weeks · Scale-ups & engineering orgs',
        audience: 'Organizations building dependable AI agent workflows in production.',
        summary:
          'Weekly hands-on pairing inside your squads to ship custom multi-agent workflows, mentor internal champions, and sustain governance.',
        agenda: [
          { step: 'Weeks 1–2 — Architecture & security', detail: 'Prioritize high-ROI workflows, trust boundaries, and budgets.' },
          { step: 'Weeks 3–6 — Iterative build', detail: 'Prototype, add regression tests, and instrument usage.' },
          { step: 'Weeks 7+ — Full handoff', detail: 'Enable internal leads with complete multi-audience docs.' },
        ],
        deliverables: [
          'Versioned, documented AI agent workflows',
          'User, developer, and AI agent documentation suite',
          'Internal champion enablement for lasting autonomy',
        ],
      },
    ],
    estimator: {
      heading: 'Scope estimator',
      subheading: 'Adjust your parameters for an instant recommended track.',
      teamSizeLabel: 'Team size',
      teamUnit: 'people',
      maturityLabel: 'Current AI maturity',
      maturityOptions: {
        exploring: 'Exploring',
        piloting: 'Active pilots',
        scaling: 'Scaling',
      },
      goalLabel: 'Primary goal',
      goalOptions: {
        upskill: 'Upskill team',
        accelerate: 'Speed up delivery',
        agents: 'Build AI agents',
      },
      recommendationLabel: 'Recommended track',
      durationLabel: 'Estimated scope',
      daysUnit: 'days',
      hoursLabel: 'Live workshop',
      hoursUnit: 'h',
      cohortsLabel: 'Cohorts',
      prepLabel: 'Prep included',
      cadenceLabel: 'Suggested pace',
      weeksUnit: 'wks',
      cta: 'Send this scope to the form',
    },
  },
  cases: {
    heading: 'Field-tested proof of impact',
    subheading:
      'Outcomes reported with explicit units and timeframes, placed directly beside the practices behind them.',
    readMore: 'Read details',
    closeDialog: 'Close',
    challengeLabel: 'Initial challenge',
    approachLabel: 'Agile approach',
    impactLabel: 'Measured outcomes',
    items: [
      {
        id: 'saas-b2b',
        domain: 'B2B SaaS · TypeScript & React',
        timeframe: '8 weeks',
        title: 'Faster pull request reviews and living developer docs',
        metricValue: '-41%',
        metricLabel: 'PR review cycle time within 8 weeks',
        summary:
          'Built a collaborative human + agent workflow to pre-check pull requests, verify test coverage, and keep technical guides synchronized.',
        challenge:
          'A 14-engineer team spent over 11 hours each week writing repetitive review notes and repairing outdated documentation.',
        approach:
          'Delivered a 2-day workshop, added a versioned AGENTS.md guide inside Git, and wired automated quality gates into CI.',
        impact: [
          'Median PR review cycle dropped from 19 h to 11 h (-41%)',
          'Technical guide coverage rose from 42% to 91%',
          '100% of final release approvals remained human-owned',
        ],
        quote:
          'The workshop gave our team a calm, practical framework. Engineers spend less time on boilerplate and more time solving real product problems.',
        author: 'Sophie Mercier',
        role: 'VP Engineering',
        company: 'LumenFlow (Paris)',
      },
      {
        id: 'fintech-ops',
        domain: 'FinTech · Product Ops & QA',
        timeframe: '10 weeks',
        title: 'Agile triage assistant for product and QA squads',
        metricValue: '+58%',
        metricLabel: 'Tickets ready for engineering on first pass',
        summary:
          'Designed an agent-assisted workflow that structures bug reports, drafts test scenarios, and sharpens acceptance criteria.',
        challenge:
          'Back-and-forth clarifications between support, product, and engineering delayed critical fixes by several days.',
        approach:
          'Co-designed with domain leads under strict data privacy boundaries and rolled out incrementally across two squads.',
        impact: [
          '+58% complete, dev-ready tickets within 10 weeks',
          '34% reduction in weekly triage overhead',
          '92% voluntary adoption across the product group',
        ],
        quote:
          'Nothing theoretical: by week two, our product managers and engineers were shipping together far more smoothly with shared templates.',
        author: 'Marc Delacroix',
        role: 'Head of Product',
        company: 'Veridia Pay (Lyon)',
      },
      {
        id: 'edtech-training',
        domain: 'EdTech · Training & Open Source',
        timeframe: '4 weeks',
        title: 'Public repository structured for human and AI contributors',
        metricValue: '3×',
        metricLabel: 'More pull requests passing CI on first try',
        summary:
          'Authored tailored guides for users, developers, and AI agents backed by automated GitHub Actions verification.',
        challenge:
          'External contributors and coding assistants submitted inconsistent changes due to missing architecture and security rules.',
        approach:
          'Introduced bilingual README, CONTRIBUTING, SECURITY, and AGENTS.md guides paired with lint, unit tests, and build CI.',
        impact: [
          'Time to first valid contribution cut from 45 min to 15 min',
          '3× more PRs accepted on the first review pass',
          'Zero leaked secrets or personal emails in public history',
        ],
        quote:
          'Our repository is finally effortless to understand for both human maintainers and the AI tools our contributors use every day.',
        author: 'Nadia Benali',
        role: 'Lead Maintainer',
        company: 'OpenCampus Labs (Bordeaux)',
      },
    ],
  },
  about: {
    heading: 'Humans steer the mission. AI multiplies momentum.',
    imageAlt:
      'Editorial portrait of the freelance agile AI software engineer and trainer in a bright sunlit studio.',
    paragraphs: [
      'I partner with French- and English-speaking teams on a grounded, measurable transition to AI-assisted engineering. No hype and no black boxes: every workflow we design is readable, tested, secure, and ready to hand over.',
      'The formateur.ai.studio codebase itself models public GitHub best practices: dedicated documentation for users, developers, and AI agents, zero committed secrets, and zero publicly exposed email addresses.',
    ],
    principlesHeading: 'How I work',
    principles: [
      {
        title: 'Measurable agility',
        detail: 'Short increments, clear acceptance checks, and working demos at every milestone.',
      },
      {
        title: 'Security from day one',
        detail: 'Server-side validation, least privilege, anti-spam protection, and strict data boundaries.',
      },
      {
        title: 'Open & maintainable',
        detail: 'Structured documentation so your team owns every workflow long after the sprint ends.',
      },
    ],
    docsCta: 'Browse documentation',
    githubLabel: 'Structured for public GitHub repository (MIT)',
  },
  faq: {
    heading: 'Frequently asked questions',
    subheading:
      'Clear answers before kicking off a workshop or agile AI engineering sprint.',
    items: [
      {
        question: 'Why is there no public email address anywhere on this site?',
        answer:
          'Listing a direct email address in HTML or a public GitHub repository quickly attracts scraper bots and spam. All inquiries go through a server-protected contact form featuring an invisible honeypot, minimum fill-time check, rate limiting, and strict validation.',
      },
      {
        question: 'Are workshops available in both English and French?',
        answer:
          'Yes. Every workshop, playbook, technical guide, and coaching engagement can be delivered in English, French, or bilingually for distributed teams.',
      },
      {
        question: 'How do you protect proprietary code and client data?',
        answer:
          'Every engagement starts with explicit trust boundaries: approved toolsets, server-side secret handling, and strict policies preventing keys or sensitive data from entering repositories.',
      },
      {
        question: 'Why use React + Vite + Express with a Next.js-friendly structure?',
        answer:
          'This stack delivers instant live previews, single-container simplicity, server-injected bilingual SEO metadata, and a protected contact API route. Components and FR/EN dictionaries remain decoupled for straightforward migration to Next.js App Router later.',
      },
      {
        question: 'Which teams get the highest value from these workshops?',
        answer:
          'Cross-functional squads of 6 to 24 people — developers, tech leads, product managers, QA, and designers — looking to collaborate effectively with AI agents while keeping full ownership of quality.',
      },
    ],
  },
  contact: {
    heading: 'Start a spam-free conversation',
    subheading:
      'No public email exposed. Your message is validated server-side and forwarded strictly through a private channel.',
    privacyNote: 'Multi-layer anti-spam · Zero public email',
    protectionPoints: [
      'Strict client and server validation (length, format, allowed types)',
      'Invisible honeypot trap and human completion-time verification',
      'Sliding-window per-IP rate limiting against abuse',
      'Private delivery via server-only HTTPS webhook configuration',
    ],
    fields: {
      name: 'Full name',
      namePlaceholder: 'Alex Morgan',
      organization: 'Organization (optional)',
      organizationPlaceholder: 'Your team or company name',
      replyChannel: 'Private reply channel (email or https:// LinkedIn)',
      replyChannelPlaceholder: 'name@company.com or https://linkedin.com/in/...',
      replyChannelHint: 'Never displayed publicly or committed to a repository.',
      topic: 'Main topic',
      topics: {
        training: 'Team training / workshop',
        engineering: 'Agile AI engineering sprint',
        agents: 'AI agent workflow architecture',
        speaking: 'Talk or keynote',
      },
      teamSize: 'Estimated team size',
      message: 'Context & goals',
      messagePlaceholder:
        'Share your context, tech stack, target timeline, and the outcome you want to achieve...',
      honeypotLabel: 'Leave this field blank',
    },
    submit: 'Send protected inquiry',
    submitting: 'Verifying & sending…',
    previewNotice:
      'Local preview mode: your inquiry passed every validation and anti-spam check. In production, set CONTACT_WEBHOOK_URL on the server to route messages to your private relay.',
    errorGeneric: 'Could not send your message right now. Please review your fields and try again.',
    errorRateLimit: 'Too many recent attempts. Please wait a moment before trying again.',
    successTitle: 'Inquiry received safely',
    successBody:
      'Your message passed all security and validation checks with zero public email exposure.',
    referenceLabel: 'Tracking reference',
    resetAction: 'Send another inquiry',
  },
  docs: {
    heading: 'Built-in project documentation',
    close: 'Close',
    intro:
      'A structured preview of the full documentation included in the public GitHub repository (README, docs/, AGENTS.md, SECURITY.md).',
    tabs: [
      {
        id: 'users',
        label: 'Users',
        title: 'User Guide — Navigating & Contacting Safely',
        summary:
          'Written for visitors, team leads, and decision makers exploring services and reaching out without spam risk.',
        sections: [
          {
            heading: 'Language & accessibility',
            bullets: [
              'Switch instantly between French and English from the top bar or URL (?lang=en).',
              'Full keyboard navigation, WCAG AA contrast, and prefers-reduced-motion support.',
            ],
          },
          {
            heading: 'Scope estimator & protected contact',
            bullets: [
              'Estimate days, workshop hours, and cohorts based on team size and AI maturity.',
              'Submit inquiries through the server-protected form to receive a tracking reference (FAI-*).',
            ],
          },
        ],
      },
      {
        id: 'developers',
        label: 'Developers',
        title: 'Developer Guide — Architecture, SEO & Security',
        summary:
          'Everything needed to run, test, audit, and deploy the formateur.ai.studio public repository.',
        sections: [
          {
            heading: 'Modular architecture',
            bullets: [
              'React 19 + Tailwind CSS v4 frontend with typed i18n dictionaries (ready for Next.js App Router).',
              'Express gateway injecting canonical, hreflang, OpenGraph, and JSON-LD plus robots.txt and sitemap.xml.',
            ],
          },
          {
            heading: 'Anti-spam & GitHub CI',
            bullets: [
              'POST /api/contact combines honeypot, fill-time check, rate limiting, and SSRF checks on CONTACT_WEBHOOK_URL.',
              'Fast unit tests (npm test) covering validation, rate limits, SEO, and estimator + GitHub Actions CI.',
            ],
          },
        ],
      },
      {
        id: 'agents',
        label: 'AI Agents',
        title: 'AI Agent Guide — Conventions & Guardrails',
        summary:
          'Operating instructions drawn from AGENTS.md so coding agents contribute cleanly without regressions.',
        sections: [
          {
            heading: 'Non-negotiable invariants',
            bullets: [
              'Never add public email addresses or mailto: links anywhere in HTML, client bundles, or docs.',
              'Keep strict key parity between French and English dictionaries (src/i18n/fr.ts and src/i18n/en.ts).',
            ],
          },
          {
            heading: 'Verification loop',
            bullets: [
              'Run npm test, npm run lint, and npm run build after every change.',
              'Verify SEO metadata lengths, hreflang alternates, JSON-LD validity, and desktop/mobile layouts.',
            ],
          },
        ],
      },
    ],
  },
  footer: {
    tagline: 'Agile AI engineering, agent workflows, and hands-on training for modern software teams.',
    navHeading: 'Navigation',
    resourcesHeading: 'Public documentation',
    docsUsers: 'User Guide',
    docsDevelopers: 'Developer Guide',
    docsAgents: 'AI Agent Guide',
    antiSpamNote: 'No public email published — contact protected against spam.',
    copyright: '© 2026 formateur.ai.studio · Released under MIT License',
  },
};
