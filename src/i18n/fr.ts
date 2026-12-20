import { IMAGES } from '../data/images.ts';
import type { TranslationDictionary } from './types.ts';

export const fr: TranslationDictionary = {
  locale: 'fr',
  otherLocale: 'en',
  nav: {
    services: 'Services',
    training: 'Formations',
    cases: 'Réalisations',
    faq: 'FAQ',
    switchLang: 'EN',
    switchLangAria: 'Switch language to English',
    cta: 'Planifier un échange',
    openMenuAria: 'Ouvrir le menu',
    closeMenuAria: 'Fermer le menu',
  },
  hero: {
    locationNote: 'France & international · Français & English · Missions agiles',
    headlineStart: 'Des équipes humaines ',
    headlineGradient: 'augmentées par des agents IA',
    headlineEnd: ' pour livrer mieux et plus vite.',
    subtitle:
      'Ingénieur logiciel IA agile et formateur indépendant. J’aide les équipes produit et tech à intégrer des agents IA concrets dans leurs cycles de développement, sans sacrifier la qualité ni la sécurité.',
    primaryCta: 'Discuter de votre besoin',
    secondaryCta: 'Estimer un format d’atelier',
    imageAlt:
      'Équipe d’ingénieurs logiciel et designers collaborant dans un studio lumineux autour de schémas de workflows d’agents IA.',
    caption: 'Collaboration humain + agents IA : cadrage, code, tests et revues en continu.',
    stats: [
      { value: '240+', label: 'Ingénieurs et PM formés en 24 mois' },
      { value: '-38%', label: 'Temps moyen de revue et documentation' },
      { value: '12 sem.', label: 'Délai moyen pour déployer un flux IA' },
      { value: '0', label: 'E-mail public exposé (anti-spam natif)' },
    ],
  },
  capabilities: {
    heading: 'Ce que nous construisons ensemble',
    subheading:
      'Trois leviers complémentaires, orientés livrables mesurables et autonomie durable de vos équipes.',
    items: [
      {
        number: '01',
        title: 'Ingénierie logicielle augmentée par IA',
        summary:
          'Intervention agile directe aux côtés de vos équipes pour concevoir, tester et déployer des fonctionnalités robustes avec des assistants de code et des boucles d’évaluation rigoureuses.',
        outcomes: [
          'Architecture propre TypeScript, APIs et tests automatisés',
          'Standards d’équipe et garde-fous de revue de code IA',
          'Transfert de compétences continu en pair-programming',
        ],
        formatMeta: 'Sprints de 2 semaines · Distanciel ou sur site',
        image: IMAGES.agileDev,
        imageAlt:
          'Deux développeurs en pair-programming analysant une architecture logicielle assistée par IA sur un grand écran.',
        span: 'wide',
      },
      {
        number: '02',
        title: 'Formations & ateliers pratiques',
        summary:
          'Des sessions pragmatiques adaptées à votre stack réelle : rédaction de spécifications, prompting structuré, tests assistés et esprit critique face aux hallucinations.',
        outcomes: [
          'Exercices guidés sur vos propres dépôts et cas métier',
          'Supports bilingues FR/EN et guides réutilisables',
          'Mesure concrète des gains avant et après atelier',
        ],
        formatMeta: 'Groupes de 6 à 12 personnes · 1 à 4 jours',
        image: IMAGES.teamWorkshop,
        imageAlt:
          'Atelier de formation agile IA en salle lumineuse avec cinq développeurs autour d’un tableau de post-its colorés.',
        span: 'narrow',
      },
      {
        number: '03',
        title: 'Architecture de workflows d’agents IA',
        summary:
          'Conception d’agents spécialisés reliés à vos outils (tickets, documentation, CI, QA) avec supervision humaine explicite, traçabilité et contrôle des coûts.',
        outcomes: [
          'Orchestration fiable avec validation humaine à chaque étape clé',
          'Documentation claire pour développeurs et agents IA',
          'Politique de sécurité et gestion stricte des secrets',
        ],
        formatMeta: 'Audit, prototype et mise en production',
        image: IMAGES.agentWorkflows,
        imageAlt:
          'Architecte logiciel et designer concevant des flux d’agents IA connectés sur un tableau en verre.',
        span: 'narrow',
      },
    ],
  },
  training: {
    heading: 'Formats de formation & estimateur agile',
    subheading:
      'Choisissez le parcours adapté à la maturité de votre équipe ou simulez un cadrage réaliste ci-dessous.',
    agendaHeading: 'Déroulé type',
    deliverablesHeading: 'Livrables inclus',
    tracks: [
      {
        id: 'discovery',
        tabLabel: 'Atelier Découverte',
        title: 'Atelier Découverte : Productivité IA en équipe',
        durationMeta: '1 à 2 jours · Équipes produit, dev & design',
        audience: 'Équipes souhaitant démarrer avec un cadre clair, sûr et concret.',
        summary:
          'Une journée intensive pour aligner tout le collectif sur les bons usages, éviter les pièges de sécurité et repartir avec un playbook commun immédiatement applicable.',
        agenda: [
          { step: 'Matin — Fondations & limites', detail: 'Panorama des modèles, coûts, confidentialité et validation humaine.' },
          { step: 'Après-midi — Pratique guidée', detail: 'Cadrage de stories, tests et revues assistées sur un cas réel.' },
          { step: 'Clôture — Plan à 30 jours', detail: 'Priorisation de 3 cas d’usage mesurables et règles d’équipe.' },
        ],
        deliverables: [
          'Playbook bilingue de bonnes pratiques (Markdown / Git)',
          'Charte d’usage et garde-fous confidentialité',
          'Grille de suivi des gains sur 4 semaines',
        ],
      },
      {
        id: 'sprint',
        tabLabel: 'Sprint IA Agile',
        title: 'Sprint IA Agile : Industrialiser vos flux de livraison',
        durationMeta: '3 à 6 jours · Équipes d’ingénierie (6 à 24 pers.)',
        audience: 'Équipes qui testent déjà l’IA mais veulent des résultats homogènes.',
        summary:
          'Deux itérations guidées pour outiller vos dépôts Git, rédiger vos fichiers d’instructions pour agents et automatiser les tâches répétitives de QA et documentation.',
        agenda: [
          { step: 'Étape 1 — Cartographie du flux', detail: 'Mesure des goulots d’étranglement entre spec, PR et mise en prod.' },
          { step: 'Étape 2 — Outillage du dépôt', detail: 'Création des instructions AGENTS.md, checklists et templates de PR.' },
          { step: 'Étape 3 — Boucles d’évaluation', detail: 'Tests automatisés et revues croisées humain + agent.' },
        ],
        deliverables: [
          'Dépôt modèle prêt pour vos équipes et agents IA',
          'Bibliothèque de prompts vérifiés et versionnés',
          'Compte rendu chiffré de vélocité et qualité',
        ],
      },
      {
        id: 'coaching',
        tabLabel: 'Coaching Embarqué',
        title: 'Coaching Embarqué & Workflows d’Agents',
        durationMeta: '4 à 12 semaines · Scale-ups & DSI',
        audience: 'Organisations voulant concevoir des agents fiables en production.',
        summary:
          'Accompagnement hebdomadaire au sein de vos squads pour bâtir vos propres workflows multi-agents, former vos référents internes et pérenniser la gouvernance.',
        agenda: [
          { step: 'Semaines 1–2 — Architecture & sécurité', detail: 'Choix des cas à fort ROI, frontières de confiance et budgets.' },
          { step: 'Semaines 3–6 — Construction itérative', detail: 'Prototypage, tests de non-régression et instrumentation.' },
          { step: 'Semaines 7+ — Passage de relais', detail: 'Montée en compétence des leads internes et documentation complète.' },
        ],
        deliverables: [
          'Workflows d’agents versionnés et documentés',
          'Guides utilisateurs, développeurs et agents',
          'Formation des référents internes pour une autonomie totale',
        ],
      },
    ],
    estimator: {
      heading: 'Estimateur de parcours',
      subheading: 'Ajustez vos paramètres pour obtenir une recommandation immédiate.',
      teamSizeLabel: 'Taille de l’équipe',
      teamUnit: 'pers.',
      maturityLabel: 'Maturité IA actuelle',
      maturityOptions: {
        exploring: 'Exploration',
        piloting: 'Pilotes actifs',
        scaling: 'Déploiement',
      },
      goalLabel: 'Objectif prioritaire',
      goalOptions: {
        upskill: 'Monter en compétence',
        accelerate: 'Accélérer les livraisons',
        agents: 'Concevoir des agents',
      },
      recommendationLabel: 'Format recommandé',
      durationLabel: 'Durée estimée',
      daysUnit: 'jours',
      hoursLabel: 'Atelier animé',
      hoursUnit: 'h',
      cohortsLabel: 'Cohortes',
      prepLabel: 'Préparation incluse',
      cadenceLabel: 'Cadence conseillée',
      weeksUnit: 'sem.',
      cta: 'Utiliser ce cadrage dans le formulaire',
    },
  },
  cases: {
    heading: 'Preuves d’impact sur le terrain',
    subheading:
      'Des résultats mesurés avec des unités et des délais explicites, juste à côté des pratiques qui les ont produits.',
    readMore: 'Voir le détail',
    closeDialog: 'Fermer',
    challengeLabel: 'Défi initial',
    approachLabel: 'Approche agile',
    impactLabel: 'Résultats mesurés',
    items: [
      {
        id: 'saas-b2b',
        domain: 'SaaS B2B · TypeScript & React',
        timeframe: '8 semaines',
        title: 'Accélération des revues de PR et de la documentation technique',
        metricValue: '-41%',
        metricLabel: 'Temps de cycle de revue PR en 8 semaines',
        summary:
          'Mise en place d’un workflow collaboratif humain + agent pour pré-analyser les pull requests, vérifier les tests et maintenir les guides développeurs à jour.',
        challenge:
          'Une équipe de 14 développeurs passait plus de 11 heures par semaine à rédiger des comptes rendus de code et à corriger des dérives documentaires.',
        approach:
          'Atelier pratique de 2 jours, création d’un guide AGENTS.md versionné dans le dépôt Git et intégration d’une checklist qualité automatisée dans la CI.',
        impact: [
          'Cycle de revue moyen réduit de 19 h à 11 h (-41%)',
          'Couverture des guides techniques passée de 42% à 91%',
          '100% des validations finales conservées par des humains',
        ],
        quote:
          'La formation nous a donné un cadre concret et rassurant. Nos développeurs passent moins de temps sur la mécanique répétitive et davantage sur la conception produit.',
        author: 'Sophie Mercier',
        role: 'VP Engineering',
        company: 'LumenFlow (Paris)',
      },
      {
        id: 'fintech-ops',
        domain: 'FinTech · Ops & Support produit',
        timeframe: '10 semaines',
        title: 'Assistant de qualification agile pour équipes produit et QA',
        metricValue: '+58%',
        metricLabel: 'Tickets qualifiés complets dès le premier tour',
        summary:
          'Conception d’un flux assisté par agent pour structurer les rapports de bugs, suggérer des scénarios de test et préparer les critères d’acceptation.',
        challenge:
          'Les aller-retours entre support, produit et ingénierie rallongeaient les corrections critiques de plusieurs jours.',
        approach:
          'Co-conception avec les leads métier, validation de sécurité stricte sans données sensibles exposées et déploiement progressif sur deux squads.',
        impact: [
          '+58% de tickets directement exploitables par le dev en 10 semaines',
          'Réduction de 34% du temps de triage hebdomadaire',
          'Adoption volontaire par 92% de l’équipe produit',
        ],
        quote:
          'Rien d’abstrait : dès la deuxième semaine, nos product managers et ingénieurs travaillaient mieux ensemble grâce aux gabarits partagés.',
        author: 'Marc Delacroix',
        role: 'Head of Product',
        company: 'Veridia Pay (Lyon)',
      },
      {
        id: 'edtech-training',
        domain: 'EdTech · Formation & Open Source',
        timeframe: '4 semaines',
        title: 'Standardisation d’un dépôt public prêt pour la collaboration IA',
        metricValue: '3×',
        metricLabel: 'Plus de contributions validées sans erreur CI',
        summary:
          'Refonte documentaire pour trois publics (utilisateurs, développeurs, agents IA) et mise en place de contrôles automatisés GitHub Actions.',
        challenge:
          'Les contributeurs externes et les assistants IA produisaient des pull requests incohérentes faute de règles claires et vérifiables.',
        approach:
          'Rédaction d’un README bilingue, des guides CONTRIBUTING, SECURITY et AGENTS.md, couplée à un pipeline lint + tests unitaires + build.',
        impact: [
          'Première contribution réussie passée de 45 min à 15 min',
          '3× plus de PR acceptées dès la première relecture',
          'Zéro fuite de secret ou d’e-mail personnel sur le dépôt public',
        ],
        quote:
          'Notre dépôt est enfin lisible autant par les humains que par les outils IA que nos contributeurs utilisent au quotidien.',
        author: 'Nadia Benali',
        role: 'Lead Maintainer',
        company: 'OpenCampus Labs (Bordeaux)',
      },
    ],
  },
  about: {
    heading: 'L’humain reste le pilote. L’IA démultiplie la cadence.',
    imageAlt:
      'Portrait éditorial du formateur et ingénieur IA agile dans un studio lumineux.',
    paragraphs: [
      'J’accompagne les équipes francophones et anglophones dans une transition IA lucide, pragmatique et orientée résultat. Pas de promesses vides ni de boîtes noires : chaque workflow conçu avec vous est lisible, testé, sécurisé et transmissible.',
      'Le code source de formateur.ai.studio est conçu selon les standards d’un dépôt GitHub public exemplaire : documentation dédiée aux utilisateurs, aux développeurs et aux agents IA, zéro secret versionné et zéro adresse e-mail exposée publiquement.',
    ],
    principlesHeading: 'Principes d’intervention',
    principles: [
      {
        title: 'Agilité mesurable',
        detail: 'Des incréments courts, des critères d’acceptation explicites et une démonstration à chaque étape.',
      },
      {
        title: 'Sécurité dès le départ',
        detail: 'Validation serveur, moindre privilège, protection anti-spam et confidentialité des données client.',
      },
      {
        title: 'Open-source & clarté',
        detail: 'Des guides structurés pour que vos équipes restent autonomes bien après la fin de la mission.',
      },
    ],
    docsCta: 'Parcourir la documentation',
    githubLabel: 'Architecture prête pour dépôt GitHub public (MIT)',
  },
  faq: {
    heading: 'Questions fréquentes',
    subheading:
      'Tout ce qu’il faut savoir avant de lancer un atelier ou une mission agile IA.',
    items: [
      {
        question: 'Pourquoi n’y a-t-il aucune adresse e-mail affichée sur le site ?',
        answer:
          'Publier une adresse e-mail directe dans le HTML ou un dépôt GitHub public attire immédiatement les robots collecteurs et le spam. Ce site utilise exclusivement un formulaire protégé côté serveur (champ piège invisible, délai minimal de saisie, limitation de débit et validation stricte).',
      },
      {
        question: 'Les formations sont-elles disponibles en français et en anglais ?',
        answer:
          'Oui. L’ensemble des ateliers, supports pédagogiques, documentations techniques et accompagnements peuvent être délivrés en français ou en anglais, pour des équipes locales ou distribuées.',
      },
      {
        question: 'Comment protégez-vous les données et le code propriétaire de notre équipe ?',
        answer:
          'Chaque intervention commence par définir les frontières de confidentialité : environnements autorisés, gestion des secrets côté serveur et absence totale d’exposition de clés ou de données clients dans les dépôts.',
      },
      {
        question: 'Pourquoi ce site utilise-t-il une architecture React + Vite + Express prête pour Next.js ?',
        answer:
          'Ce socle garantit des aperçus instantanés, une exécution fluide sur conteneur unique, des métadonnées SEO bilingues injectées côté serveur et une route API sécurisée. Les composants et dictionnaires FR/EN restent découplés pour faciliter toute migration future vers Next.js App Router.',
      },
      {
        question: 'Quels profils tirent le plus de valeur de vos ateliers ?',
        answer:
          'Les équipes pluridisciplinaires de 6 à 24 personnes : développeurs, tech leads, product managers, QA et designers souhaitant collaborer efficacement avec des agents IA tout en gardant la maîtrise du produit.',
      },
    ],
  },
  contact: {
    heading: 'Démarrons un échange protégé',
    subheading:
      'Aucune adresse e-mail publique exposée. Votre demande est validée côté serveur et transmise par un canal privé sécurisé.',
    privacyNote: 'Anti-spam actif · Zéro e-mail public',
    protectionPoints: [
      'Validation stricte client et serveur (longueur, format, type)',
      'Champ piège invisible et contrôle du délai humain de saisie',
      'Limitation automatique de débit par IP (protection anti-abus)',
      'Transfert privé via webhook HTTPS configuré uniquement côté serveur',
    ],
    fields: {
      name: 'Nom complet',
      namePlaceholder: 'Camille Laurent',
      organization: 'Organisation (optionnel)',
      organizationPlaceholder: 'Nom de votre équipe ou entreprise',
      replyChannel: 'Canal de réponse privé (e-mail ou LinkedIn https://)',
      replyChannelPlaceholder: 'nom@entreprise.com ou https://linkedin.com/in/...',
      replyChannelHint: 'Jamais affiché publiquement ni journalisé dans un dépôt.',
      topic: 'Sujet principal',
      topics: {
        training: 'Formation / atelier d’équipe',
        engineering: 'Mission d’ingénierie IA agile',
        agents: 'Architecture de workflows d’agents',
        speaking: 'Conférence ou intervention',
      },
      teamSize: 'Taille de l’équipe concernée',
      message: 'Contexte et objectifs',
      messagePlaceholder:
        'Partagez votre contexte, votre stack technique, les délais envisagés et le résultat attendu...',
      honeypotLabel: 'Ne pas remplir ce champ',
    },
    submit: 'Envoyer la demande sécurisée',
    submitting: 'Vérification et envoi…',
    previewNotice:
      'Mode aperçu local : la demande a passé tous les contrôles anti-spam et de validation. En production, définissez CONTACT_WEBHOOK_URL côté serveur pour recevoir les messages sur votre relais privé.',
    errorGeneric: 'Impossible d’envoyer votre message pour le moment. Vérifiez vos champs et réessayez.',
    errorRateLimit: 'Trop de tentatives récentes. Patientez quelques instants avant de réessayer.',
    successTitle: 'Demande bien enregistrée',
    successBody:
      'Votre message a passé toutes les vérifications de sécurité et de format sans exposer d’adresse publique.',
    referenceLabel: 'Référence de suivi',
    resetAction: 'Envoyer une autre demande',
  },
  docs: {
    heading: 'Documentation intégrée du projet',
    close: 'Fermer',
    intro:
      'Un aperçu structuré des guides complets disponibles dans le dépôt GitHub public (README, docs/, AGENTS.md, SECURITY.md).',
    tabs: [
      {
        id: 'users',
        label: 'Utilisateurs',
        title: 'Guide Utilisateur — Naviguer et contacter en sécurité',
        summary:
          'Conçu pour les visiteurs, responsables d’équipe et décideurs souhaitant évaluer les offres et initier une collaboration sans risque de spam.',
        sections: [
          {
            heading: 'Langue et accessibilité',
            bullets: [
              'Bascule instantanée Français / English depuis le bandeau supérieur ou l’URL (?lang=en).',
              'Navigation complète au clavier, contrastes WCAG AA et respect de prefers-reduced-motion.',
            ],
          },
          {
            heading: 'Estimateur et contact protégé',
            bullets: [
              'Simulez le nombre de jours, d’heures et de cohortes selon la taille et la maturité de votre équipe.',
              'Envoyez votre besoin via le formulaire sécurisé qui pré-remplit votre cadrage et retourne une référence FAI-*.',
            ],
          },
        ],
      },
      {
        id: 'developers',
        label: 'Développeurs',
        title: 'Guide Développeur — Architecture, SEO & Sécurité',
        summary:
          'Tout le nécessaire pour lancer, tester, auditer et déployer le dépôt public formateur.ai.studio.',
        sections: [
          {
            heading: 'Architecture modulaire',
            bullets: [
              'Frontend React 19 + Tailwind CSS v4 + dictionnaires i18n typés (prêts pour un port Next.js App Router).',
              'Passerelle Express injectant les balises canonical, hreflang, OpenGraph et JSON-LD, plus robots.txt et sitemap.xml.',
            ],
          },
          {
            heading: 'Protection anti-spam et CI GitHub',
            bullets: [
              'POST /api/contact combine honeypot, contrôle de délai humain, limitation de débit et garde SSRF sur CONTACT_WEBHOOK_URL.',
              'Tests unitaires rapides (npm test) sur la validation, le rate-limiter, le SEO et l’estimateur + workflow GitHub Actions.',
            ],
          },
        ],
      },
      {
        id: 'agents',
        label: 'Agents IA',
        title: 'Guide Agents IA — Conventions & Garde-fous',
        summary:
          'Instructions opérationnelles issues de AGENTS.md pour permettre aux agents de codage de contribuer proprement et sans régression.',
        sections: [
          {
            heading: 'Invariants non négociables',
            bullets: [
              'Ne jamais ajouter d’adresse e-mail publique ni de lien mailto: dans le HTML, le code client ou la documentation.',
              'Maintenir la parité stricte entre les clés françaises et anglaises (src/i18n/fr.ts et src/i18n/en.ts).',
            ],
          },
          {
            heading: 'Boucle de vérification',
            bullets: [
              'Exécuter npm test, npm run lint et npm run build après toute modification.',
              'Vérifier les balises SEO (longueur title/description, hreflang, JSON-LD) et le responsive mobile/desktop.',
            ],
          },
        ],
      },
    ],
  },
  footer: {
    tagline: 'Ingénierie IA agile, workflows d’agents et formations pratiques pour équipes modernes.',
    navHeading: 'Navigation',
    resourcesHeading: 'Documentation publique',
    docsUsers: 'Guide Utilisateurs',
    docsDevelopers: 'Guide Développeurs',
    docsAgents: 'Guide Agents IA',
    antiSpamNote: 'Aucune adresse e-mail publiée — formulaire protégé contre le spam.',
    copyright: '© 2026 formateur.ai.studio · Code sous licence MIT',
  },
};
