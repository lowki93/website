import type { Content, Shared } from './content.ts';

export const french = ({ siteUrl, name, initials, profiles, slugs, repositories }: Shared) => ({
  language: { code: 'fr', short: 'FR', name: 'Version française' },
  site: {
    title: 'Kevin Budain — Product Builder iOS & backend',
    description:
      'Kevin Budain, Product Builder à Paris : apps iOS en SwiftUI et backends en Node.js et TypeScript, de l’idée à la production. Ouvert aux postes de lead et de Product Builder.',
    url: siteUrl,
  },
  person: {
    name,
    jobTitle: 'iOS Tech Lead',
    knowsAbout: ['iOS', 'Swift', 'SwiftUI', 'Swift 6', 'Architecture mobile', 'Backend Node.js'],
  },
  hero: {
    name,
    initials,
    place: 'Paris',
    brandHint: 'accueil',
    status: 'Ouvert aux postes de lead & Product Builder',
    heading: 'Product builder.',
    subline:
      'Tech Lead à Paris. Je construis des produits de bout en bout : l’app iOS que les gens ont en main, et le backend qui la fait tourner.',
    primary: { label: 'Vous recrutez ? Parlons-en', href: '#contact' },
    secondary: { label: 'Voir mes projets ↓', href: '#work' },
  },
  sections: {
    nav: { label: 'Principale' },
    work: { title: 'Ce que j’ai construit', nav: 'Projets', count: '{count} projets' },
    about: { title: 'À propos', nav: 'À propos' },
    writing: { source: 'Medium · en anglais' },
    contact: { nav: 'Contact', fallbackCtaLabel: 'Parlons-en sur LinkedIn →' },
    project: {
      back: '← Tous les projets',
      challenge: 'Le défi',
      did: 'Ce que j’ai apporté',
      results: 'Résultats',
      context: 'Contexte',
      years: 'Années',
      keywords: 'Mots-clés',
      links: 'Liens',
      related: 'À voir aussi',
      hire: 'Vous recrutez quelqu’un qui livre comme ça ? Parlons-en →',
      consultingPrompt: 'Le même problème sur votre app ?',
      next: 'Projet suivant',
    },
  },
  projects: [
    {
      slug: slugs.sorare,
      title: 'Le fantasy sport avec des cartes officielles',
      kind: 'Produit',
      context: 'chez Sorare',
      years: '2024 — 26',
      summary: 'Collectionnez, jouez et gagnez avec des cartes numériques officielles des meilleurs joueurs de football, de NBA et de MLB.',
      lead: 'Sorare permet à des millions de fans de collectionner des cartes officielles de joueurs, de composer leurs équipes et de gagner selon les performances réelles des joueurs, en football, en NBA et en MLB.',
      challenge:
        'Le football, la NBA et la MLB ont chacun leur jeu, leurs cartes et leurs règles, et tout vit dans une seule app iOS utilisée par des millions de fans.',
      did: [
        'J’ai migré l’app vers Swift 6 et Swift Concurrency.',
        'J’ai mutualisé le code : une seule base de code pour les trois sports.',
        'L’architecture empêchait le produit de naviguer comme il le voulait : j’ai repris la navigation de zéro, ce qui a donné swift-routing.',
        'J’ai migré l’architecture vers le DDD (Domain-Driven Design).',
      ],
      tags: ['Fantasy sport', 'Objets de collection numériques', 'Swift 6'],
      related: slugs.swiftRouting,
      seo: {
        title: 'Sorare iOS : une seule base de code pour tous les sports',
        description:
          'Comment Kevin Budain a migré l’app iOS de Sorare vers Swift 6 et Swift Concurrency, mutualisé une seule base de code pour le football, la NBA et la MLB, refondu sa navigation et migré son architecture vers le DDD.',
      },
    },
    {
      slug: slugs.aircall,
      title: 'La téléphonie d’entreprise dans le cloud',
      kind: 'De zéro',
      context: 'chez Aircall',
      years: '2015 — 22',
      summary: 'Le système téléphonique sur IP des équipes support et ventes, connecté à plus de 250 outils comme Salesforce ou HubSpot.',
      lead: 'Aircall remplace le standard téléphonique des entreprises : leurs équipes appellent via le cloud, et chaque conversation remonte dans leurs outils.',
      challenge:
        'Donner aux équipes une app iOS pour passer et recevoir leurs appels pro, en partant de zéro, puis la faire évoluer avec le produit.',
      did: [
        'J’ai livré une première version en trois mois.',
        'J’ai refait toute la stack d’appel côté backend, en Ruby, autour d’une machine à états.',
        'J’ai monté une équipe iOS de cinq personnes.',
        'J’ai réécrit toute l’app en SwiftUI et Combine.',
        'J’ai mis en place le DDD (Domain-Driven Design).',
      ],
      tags: ['VoIP', 'SwiftUI', 'Combine'],
      seo: {
        title: 'Aircall iOS : la téléphonie cloud dans la poche, dès le premier commit',
        description:
          'Comment Kevin Budain a construit l’app iOS d’Aircall, la téléphonie d’entreprise dans le cloud, dès son premier commit : une première version en trois mois, la stack d’appel backend refaite en Ruby, une équipe iOS de cinq personnes, puis l’app réécrite en SwiftUI et Combine, avec le DDD.',
      },
    },
    {
      slug: slugs.async,
      title: 'Échanger par la voix, à son rythme',
      kind: 'De zéro',
      context: 'chez Async',
      years: '2022 — 23',
      summary: 'Une messagerie vocale asynchrone : on s’envoie des messages audio au lieu d’enchaîner les appels.',
      lead: 'Une messagerie où l’on échange par la voix : chacun enregistre ses messages et les écoute quand il veut, sans avoir à se caler sur un appel.',
      challenge:
        'Lancer une messagerie vocale en partant de zéro, de l’app iOS jusqu’au serveur.',
      did: [
        'J’ai construit l’app iOS de zéro.',
        'J’ai créé l’enregistreur et le lecteur audio.',
        'J’ai contribué au backend : système de paiement, envoi de fichiers, optimisation des requêtes et architecture.',
      ],
      tags: ['SwiftUI', 'Audio', 'Node.js'],
      seo: {
        title: 'Async : une messagerie vocale asynchrone en SwiftUI',
        description:
          'Comment Kevin Budain a construit Async, une messagerie vocale asynchrone : l’app iOS de zéro en SwiftUI, l’enregistreur et le lecteur audio, et des contributions au backend Node.js (paiement, envoi de fichiers, requêtes, architecture).',
      },
    },
    {
      slug: slugs.swiftRouting,
      title: 'swift-routing',
      kind: 'Open source',
      years: '2025 — aujourd’hui',
      summary: 'Une navigation type-safe pour SwiftUI, née d’un vrai besoin chez Sorare.',
      lead: 'Un package Swift open source pour une navigation type-safe dans SwiftUI. Né d’un vrai besoin chez Sorare.',
      challenge:
        'Plus une app SwiftUI grandit, plus sa navigation devient difficile à suivre, à tester et à ouvrir depuis un deep link.',
      did: [
        'Des routes typées.',
        'Un routeur par NavigationStack.',
        'Un TabRouter pour gérer une tab bar.',
        'La gestion des deep links.',
        'Des macros Swift.',
        'Une bibliothèque de test associée.',
      ],
      tags: ['Swift', 'SwiftUI', 'Deep links'],
      links: [
        { label: 'GitHub ↗', href: repositories.swiftRouting },
        { label: 'L’histoire ↗', href: profiles.medium },
      ],
      related: slugs.sorare,
      seo: {
        title: 'swift-routing : une navigation type-safe pour SwiftUI',
        description:
          'swift-routing, un package Swift open source de Kevin Budain : routes typées, un routeur par NavigationStack, un TabRouter pour la tab bar, deep links, macros Swift et une bibliothèque de test pour la navigation SwiftUI.',
      },
    },
    {
      slug: slugs.harness,
      title: 'Harness',
      kind: 'Terrain de jeu',
      years: '2026',
      summary: 'Un produit sur quatre plateformes, construit avec un workflow d’agents IA.',
      lead: 'Un produit, quatre plateformes. Un monorepo où le backend, le web, iOS et Android sont construits ensemble avec un workflow d’agents IA.',
      challenge:
        'Construire un produit sur le backend, le web, iOS et Android en même temps, depuis un seul dépôt.',
      did: ['Un seul monorepo pour le backend, le web, iOS et Android.', 'Un workflow d’agents IA pour les construire ensemble.'],
      tags: ['TypeScript', 'Monorepo', 'Agents IA'],
      links: [{ label: 'GitHub ↗', href: repositories.harness }],
      seo: {
        title: 'Harness : un produit sur quatre plateformes avec des agents IA',
        description:
          'Harness, le terrain de jeu de Kevin Budain : un monorepo où le backend, le web, iOS et Android sont construits ensemble avec un workflow d’agents IA.',
      },
    },
  ],
  about: {
    statement: 'Je pars toujours des besoins de l’utilisateur. *Ensuite*, je donne à l’équipe les moyens d’y répondre.',
    body: 'Après une formation en design et en code aux Gobelins, j’ai passé onze ans à développer des apps iOS, de la petite startup à la scale-up.',
    groups: [
      {
        title: 'Ma façon de travailler',
        items: [
          { label: 'Proche du produit', text: 'Je travaille main dans la main avec le design et le produit, pas seulement avec le code.' },
          { label: 'Vite et bien', text: 'Je livre vite, sans sacrifier la qualité.' },
          { label: 'Au service de l’équipe', text: 'Je mets en place l’architecture et les outils qui permettent à toute l’équipe de livrer plus vite, et plus sereinement.' },
          { label: 'La discipline d’un athlète', text: 'Préparer LA 2028 m’apprend à tomber, à me relever et à corriger le tir.' },
        ],
      },
      {
        title: 'Ce que je fais',
        items: [
          { label: 'iOS', text: 'Swift 6, SwiftUI, Swift Concurrency, Combine.' },
          { label: 'Architecture', text: 'Le produit guide l’architecture, pas l’inverse : je commence simple et je fais évoluer le code quand le besoin se présente.' },
          { label: 'De l’idée à la prod', text: 'Je construis l’app de bout en bout, de la première maquette à la mise en ligne.' },
          { label: 'Backend', text: 'Des API en Node.js et TypeScript, conçues avec l’app qui les consomme.' },
        ],
      },
    ],
    career: { label: 'Parcours complet sur LinkedIn ↗', href: profiles.linkedin },
  },
  writing: [
    { date: 'mars 2026', title: 'Stop Fighting SwiftUI Navigation: A Type-Safe Approach with swift-routing' },
    { date: 'mars 2026', title: 'Two-Way Navigation in SwiftUI: The RouteContext Pattern' },
  ],
  judo: {
    heading: 'Cap sur LA 2028.',
    text: 'En dehors de l’IDE, je suis judoka international pour le Cameroun et je m’entraîne pour les Jeux olympiques. Sur le tatami comme dans le code : on tombe, on se relève, on corrige le tir.',
  },
  contact: {
    note: 'Ouvert aux postes de lead & Product Builder',
    cta: { label: 'Vous recrutez un Product Builder ? Parlons-en →', href: profiles.linkedin },
    links: [
      { label: 'LinkedIn ↗', href: profiles.linkedin },
      { label: 'GitHub ↗', href: profiles.github },
      { label: 'Medium ↗', href: profiles.medium },
    ],
    consulting: {
      eyebrow: 'Aussi disponible',
      title: 'Missions courtes de conseil, iOS et backend',
      offers: ['Audit d’architecture, de l’app à l’API', 'Migration vers Swift 6 & SwiftUI', 'Lancer un MVP, de l’app au backend'],
      cta: { label: 'Me parler de conseil →', href: profiles.linkedin },
    },
  },
  profiles,
  footer: { left: `© 2026 ${name}`, right: 'Paris' },
  llms: { projects: 'Projets', contact: 'Contact', otherLanguage: 'English version' },
} as const satisfies Content);
