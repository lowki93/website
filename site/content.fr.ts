import type { Content, Shared } from './content.ts';

export const french = ({ siteUrl, name, initials, profiles, slugs, repositories }: Shared) => ({
  language: { code: 'fr', short: 'FR', name: 'Version française' },
  site: {
    title: 'Kevin Budain — iOS Tech Lead & Product Builder',
    description:
      'Kevin Budain est iOS Tech Lead et Product Builder à Paris, ouvert aux postes de lead et de Product Builder : SwiftUI, Swift 6, architecture et full stack.',
    url: siteUrl,
  },
  person: {
    name,
    jobTitle: 'iOS Tech Lead',
    knowsAbout: ['iOS', 'Swift', 'SwiftUI', 'Swift 6', 'Architecture mobile', 'Full stack'],
  },
  hero: {
    name,
    initials,
    place: 'Paris',
    brandHint: 'accueil',
    status: 'Ouvert aux postes de lead & Product Builder',
    heading: 'Product builder.',
    subline:
      'iOS Tech Lead à Paris. Je transforme des idées en produits mobiles que les gens utilisent : SwiftUI, architecture, et maintenant le full stack.',
    primary: { label: 'Vous recrutez ? Parlons-en', href: '#contact' },
    secondary: { label: 'Voir mes projets ↓', href: '#work' },
  },
  sections: {
    nav: { label: 'Principale' },
    work: { title: 'Projets choisis', nav: 'Projets', count: '{count} projets' },
    about: { title: 'À propos', nav: 'À propos' },
    writing: { source: 'Medium · en anglais' },
    contact: { nav: 'Contact', fallbackCtaLabel: 'Parlons-en sur LinkedIn →' },
    project: {
      back: '← Tous les projets',
      challenge: 'Le défi',
      did: 'Ce que j’ai fait',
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
      title: 'Du fantasy sport avec des cartes qui vous appartiennent',
      kind: 'Produit',
      context: 'chez Sorare',
      years: '2024 — 26',
      summary: 'Une seule base de code iOS pour le football, la NBA et la MLB, passée à Swift 6.',
      lead: 'L’app iOS de Sorare, où des millions de fans collectionnent, échangent et alignent des cartes de joueurs numériques pour le football, la NBA et la MLB.',
      challenge:
        'Le football, la NBA et la MLB ont chacun leur jeu, leurs cartes et leurs règles, et tout vit dans une seule app iOS utilisée par des millions de fans.',
      did: [
        'J’ai refondu l’architecture pour qu’une seule base de code serve tous les sports.',
        'J’ai fait passer l’app à Swift 6.',
        'J’ai réécrit sa navigation, le besoin qui est ensuite devenu swift-routing.',
      ],
      tags: ['Fantasy sport', 'Objets de collection numériques', 'Swift 6'],
      related: slugs.swiftRouting,
      seo: {
        title: 'Sorare iOS : une seule base de code pour tous les sports',
        description:
          'Comment Kevin Budain a refondu l’architecture iOS de Sorare pour qu’une seule base de code serve le football, la NBA et la MLB, l’a fait passer à Swift 6 et a réécrit sa navigation.',
      },
    },
    {
      slug: slugs.aircall,
      title: 'Un téléphone dans la poche',
      kind: 'De zéro',
      context: 'chez Aircall',
      years: '2015 — 22',
      summary: 'L’app iOS dès son premier commit, pendant que l’entreprise passait de 3 à 650 personnes.',
      lead: 'L’app iOS d’Aircall dès son premier commit : une app d’appels construite de zéro, puis développée avec l’entreprise.',
      challenge:
        'Livrer une app d’appels sur iOS en partant de zéro, puis la faire avancer pendant que l’entreprise passait de 3 à 650 personnes.',
      did: [
        'J’ai construit un SDK d’appels au-dessus de PJSIP.',
        'J’ai mis l’app en ligne en trois mois.',
        'Je l’ai reconstruite en SwiftUI au fil de la croissance de l’entreprise.',
      ],
      tags: ['VoIP', 'SwiftUI', 'Combine'],
      seo: {
        title: 'Aircall iOS : une app d’appels dès le premier commit',
        description:
          'Comment Kevin Budain a construit l’app iOS d’Aircall dès son premier commit : un SDK d’appels au-dessus de PJSIP, en ligne en trois mois, reconstruite en SwiftUI pendant que l’entreprise passait de 3 à 650 personnes.',
      },
    },
    {
      slug: slugs.async,
      title: 'La voix, comme il faut',
      kind: 'De zéro',
      context: 'chez Async',
      years: '2022 — 23',
      summary: 'Une app de messagerie vocale, sur iOS et sur le backend Node.js qui la porte.',
      lead: 'Une app de messagerie où la voix passe en premier, construite de zéro en SwiftUI, avec son propre enregistreur et son propre lecteur, et le backend Node.js qui la porte.',
      challenge:
        'Construire une app de messagerie où la voix passe en premier, d’un projet vide à un produit fonctionnel, sur le téléphone comme sur le serveur.',
      did: [
        'J’ai construit l’app iOS de zéro en SwiftUI.',
        'J’ai écrit son propre enregistreur et lecteur audio.',
        'J’ai construit le backend Node.js qui la porte.',
      ],
      tags: ['SwiftUI', 'Audio', 'Node.js'],
      seo: {
        title: 'Async : une app de messagerie vocale en SwiftUI',
        description:
          'Comment Kevin Budain a construit Async, une app de messagerie où la voix passe en premier, de zéro en SwiftUI avec son propre enregistreur et lecteur, ainsi que son backend Node.js.',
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
        'Quand une app SwiftUI grandit, sa navigation devient difficile à suivre, à atteindre par deep link et à tester.',
      did: ['Des routes typées, avec des routeurs pour les onglets et les split views.', 'Les deep links.', 'Des helpers de test pour les parcours de navigation.'],
      tags: ['Swift', 'SwiftUI', 'Deep links'],
      links: [
        { label: 'GitHub ↗', href: repositories.swiftRouting },
        { label: 'L’histoire ↗', href: profiles.medium },
      ],
      related: slugs.sorare,
      seo: {
        title: 'swift-routing : une navigation type-safe pour SwiftUI',
        description:
          'swift-routing, un package Swift open source de Kevin Budain : routes typées, routeurs pour les onglets et les split views, deep links et helpers de test pour la navigation SwiftUI.',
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
    statement: 'Je commence par la personne qui tient le téléphone. *Ensuite* je construis ce qui permet à une équipe de livrer pour elle.',
    body: 'Design et code aux Gobelins, puis onze ans d’iOS, des startups de trois personnes aux scale-ups.',
    groups: [
      {
        title: 'Ma façon de travailler',
        items: [
          { label: 'L’utilisateur d’abord', text: 'Je pars de la personne qui tient le téléphone, puis j’écris le code.' },
          { label: 'Vite, et bien fait', text: 'Je livre vite sans rien casser : Aircall était en ligne en trois mois.' },
          { label: 'Pour l’équipe', text: 'Des startups de trois personnes à une scale-up de 650, je construis ce qui permet à une équipe de livrer.' },
          { label: 'La discipline d’un athlète', text: 'S’entraîner pour LA 2028 m’a appris à tomber, me relever et corriger proprement.' },
        ],
      },
      {
        title: 'Ce que je fais',
        items: [
          { label: 'iOS', text: 'Swift 6, SwiftUI, Swift Concurrency, Combine.' },
          { label: 'Architecture', text: 'Des apps modulaires, une base de code pour plusieurs produits, une navigation type-safe.' },
          { label: 'De zéro', text: 'Je construis des apps de zéro jusqu’à la production.' },
          { label: 'Full stack', text: 'Node.js, TypeScript, monorepos et workflows d’agents IA.' },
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
    text: 'En dehors de l’IDE, je suis judoka international pour le Cameroun et je m’entraîne pour les Jeux olympiques. Sur le tatami comme dans une base de code : tomber, se relever, corriger proprement.',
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
      title: 'Missions courtes de conseil iOS',
      offers: ['Audit d’architecture', 'Migration vers Swift 6 & SwiftUI', 'Navigation avec swift-routing'],
      cta: { label: 'Me parler de conseil →', href: profiles.linkedin },
    },
  },
  profiles,
  footer: { left: `© 2026 ${name}`, right: 'Paris' },
  llms: { projects: 'Projets', contact: 'Contact', otherLanguage: 'English version' },
} as const satisfies Content);
