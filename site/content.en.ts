import type { Content, Shared } from './content.ts';

export const english = ({ siteUrl, name, initials, profiles, slugs, repositories }: Shared) => ({
  language: { code: 'en', short: 'EN', name: 'English version' },
  site: {
    title: 'Kevin Budain — iOS & Backend Product Builder',
    description:
      'Kevin Budain, product builder in Paris: iOS apps in SwiftUI and backends in Node.js and TypeScript, from idea to production. Open to lead and product builder roles.',
    url: siteUrl,
  },
  person: {
    name,
    jobTitle: 'iOS Tech Lead',
    knowsAbout: ['iOS', 'Swift', 'SwiftUI', 'Swift 6', 'Mobile architecture', 'Node.js backend'],
  },
  hero: {
    name,
    initials,
    place: 'Paris',
    brandHint: 'home',
    status: 'Open to lead & product builder roles',
    heading: 'Product builder.',
    subline: 'Tech lead in Paris. I build products end to end: the iOS app people hold in their hands, and the backend that runs it.',
    primary: { label: "Hiring? Let's talk", href: '#contact' },
    secondary: { label: 'See my work ↓', href: '#work' },
  },
  sections: {
    nav: { label: 'Main' },
    work: { title: 'What I built', nav: 'Work', count: '{count} projects' },
    about: { title: 'About', nav: 'About' },
    writing: { source: 'Medium' },
    contact: { nav: 'Contact', fallbackCtaLabel: "Let's talk on LinkedIn →" },
    project: {
      back: '← All work',
      challenge: 'The challenge',
      did: 'What I brought',
      results: 'Results',
      context: 'Context',
      years: 'Years',
      keywords: 'Keywords',
      links: 'Links',
      related: 'Related',
      hire: "Hiring someone who ships like this? Let's talk →",
      consultingPrompt: 'Same problem on your app?',
      next: 'Next project',
    },
  },
  projects: [
    {
      slug: slugs.sorare,
      title: 'Fantasy sports with officially licensed cards',
      kind: 'Product',
      context: 'at Sorare',
      years: '2024 — 26',
      summary: "Collect, play and win with officially licensed digital cards of the world's best football, NBA and MLB players.",
      lead: "Sorare lets millions of fans collect officially licensed player cards, build their teams and win based on the players' real-life performances, in football, the NBA and MLB.",
      challenge: 'Football, NBA and MLB each come with their own game, cards and rules, and all of them live in one iOS app used by millions of fans.',
      did: [
        'Migrated the app to Swift 6 and Swift Concurrency.',
        'Shared the code: one codebase for all three sports.',
        "The architecture kept the product from navigating the way it wanted: I rebuilt navigation from scratch, and that became swift-routing.",
        'Moved the architecture to DDD (domain-driven design).',
      ],
      tags: ['Fantasy sports', 'Digital collectibles', 'Swift 6'],
      related: slugs.swiftRouting,
      seo: {
        title: 'Sorare iOS: one codebase for every sport',
        description:
          "How Kevin Budain moved Sorare's iOS app to Swift 6 and Swift Concurrency, shared one codebase across football, NBA and MLB, rebuilt its navigation and moved its architecture to DDD.",
      },
    },
    {
      slug: slugs.aircall,
      title: 'The business phone system, in the cloud',
      kind: 'From zero',
      context: 'at Aircall',
      years: '2015 — 22',
      summary: 'The cloud phone system for support and sales teams, connected to 250+ tools like Salesforce and HubSpot.',
      lead: "Aircall replaces a company's phone system: teams call over the cloud, and every conversation flows into their tools.",
      challenge: 'Give teams an iOS app to make and take work calls, starting from scratch, then grow it with the product.',
      did: [
        'Shipped a first version in three months.',
        'Rebuilt the whole backend call stack in Ruby, around a state machine.',
        'Built an iOS team of five.',
        'Rewrote the whole app in SwiftUI and Combine.',
        'Introduced DDD (domain-driven design).',
      ],
      tags: ['VoIP', 'SwiftUI', 'Combine'],
      seo: {
        title: 'Aircall iOS: a cloud phone system in your pocket, from the first commit',
        description:
          "How Kevin Budain built the iOS app for Aircall, the cloud business phone system, from its first commit: a first version in three months, the backend call stack rebuilt in Ruby, an iOS team of five, then a full rewrite in SwiftUI and Combine, with DDD.",
      },
    },
    {
      slug: slugs.async,
      title: 'Talk by voice, at your own pace',
      kind: 'From zero',
      context: 'at Async',
      years: '2022 — 23',
      summary: 'Asynchronous voice messaging: people send each other audio messages instead of jumping on call after call.',
      lead: 'Messaging by voice: everyone records their messages and listens whenever they like, without having to line up a call.',
      challenge: 'Launch a voice messaging app from scratch, from the iOS app all the way to the server.',
      did: [
        'Built the iOS app from scratch.',
        'Created the audio recorder and player.',
        'Contributed to the backend: payments, file uploads, query optimisation and architecture.',
      ],
      tags: ['SwiftUI', 'Audio', 'Node.js'],
      seo: {
        title: 'Async: asynchronous voice messaging in SwiftUI',
        description:
          'How Kevin Budain built Async, an asynchronous voice messaging app: the iOS app from scratch in SwiftUI, the audio recorder and player, and contributions to the Node.js backend (payments, file uploads, queries, architecture).',
      },
    },
    {
      slug: slugs.swiftRouting,
      title: 'swift-routing',
      kind: 'Open source',
      years: '2025 — now',
      summary: 'Type-safe navigation for SwiftUI, born from a real need at Sorare.',
      lead: 'An open-source Swift package for type-safe navigation in SwiftUI. Born from a real need at Sorare.',
      challenge: 'The bigger a SwiftUI app gets, the harder its navigation is to follow, to test and to open from a deep link.',
      did: [
        'Typed routes.',
        'One router per NavigationStack.',
        'A TabRouter to manage a tab bar.',
        'Deep link handling.',
        'Swift macros.',
        'A companion testing library.',
      ],
      tags: ['Swift', 'SwiftUI', 'Deep links'],
      links: [
        { label: 'GitHub ↗', href: repositories.swiftRouting },
        { label: 'The story ↗', href: profiles.medium },
      ],
      related: slugs.sorare,
      seo: {
        title: 'swift-routing: type-safe navigation for SwiftUI',
        description:
          'swift-routing, an open-source Swift package by Kevin Budain: typed routes, one router per NavigationStack, a TabRouter for the tab bar, deep links, Swift macros and a testing library for SwiftUI navigation.',
      },
    },
    {
      slug: slugs.harness,
      title: 'Harness',
      kind: 'Playground',
      years: '2026',
      summary: 'One product on four platforms, built with an AI-agent workflow.',
      lead: 'One product, four platforms. A monorepo where backend, web, iOS and Android are built together with an AI-agent workflow.',
      challenge: 'Build one product on backend, web, iOS and Android at the same time, from a single repository.',
      did: ['One monorepo for backend, web, iOS and Android.', 'An AI-agent workflow to build them together.'],
      tags: ['TypeScript', 'Monorepo', 'AI agents'],
      links: [{ label: 'GitHub ↗', href: repositories.harness }],
      seo: {
        title: 'Harness: one product on four platforms with AI agents',
        description:
          "Harness, Kevin Budain's playground: a monorepo where backend, web, iOS and Android are built together with an AI-agent workflow.",
      },
    },
  ],
  about: {
    statement: 'I always start from what users need. *Then* I give the team what it takes to deliver it.',
    body: 'After studying design and code at Gobelins, I spent eleven years building iOS apps, from small startups to scale-ups.',
    groups: [
      {
        title: 'How I work',
        items: [
          { label: 'Close to product', text: 'I work hand in hand with design and product, not just with the code.' },
          { label: 'Fast and solid', text: 'I ship fast without cutting corners on quality.' },
          { label: 'For the team', text: 'I put in place the architecture and tools that let the whole team ship faster, and with more confidence.' },
          { label: "An athlete's discipline", text: 'Training for LA 2028 teaches me to fall, get back up and adjust.' },
        ],
      },
      {
        title: 'What I do',
        items: [
          { label: 'iOS', text: 'Swift 6, SwiftUI, Swift Concurrency, Combine.' },
          { label: 'Architecture', text: 'Product drives architecture, not the other way round: I start simple and evolve the code as needs arise.' },
          { label: 'From idea to production', text: 'I build the app end to end, from the first mockup to release.' },
          { label: 'Backend', text: 'APIs in Node.js and TypeScript, designed together with the app that uses them.' },
        ],
      },
    ],
    career: { label: 'Full career on LinkedIn ↗', href: profiles.linkedin },
  },
  writing: [
    { date: 'Mar 2026', title: 'Stop Fighting SwiftUI Navigation: A Type-Safe Approach with swift-routing' },
    { date: 'Mar 2026', title: 'Two-Way Navigation in SwiftUI: The RouteContext Pattern' },
  ],
  judo: {
    heading: 'Road to LA 2028.',
    text: "Outside the IDE, I'm an international judoka for Cameroon, training for the Olympics. On the mat as in code: you fall, you get back up, you adjust.",
  },
  contact: {
    note: 'Open to lead & product builder roles',
    cta: { label: "Hiring a product builder? Let's talk →", href: profiles.linkedin },
    links: [
      { label: 'LinkedIn ↗', href: profiles.linkedin },
      { label: 'GitHub ↗', href: profiles.github },
      { label: 'Medium ↗', href: profiles.medium },
    ],
    consulting: {
      eyebrow: 'Also available',
      title: 'Short iOS & backend consulting',
      offers: ['Architecture audit, from app to API', 'Swift 6 & SwiftUI migration', 'MVP launch, from app to backend'],
      cta: { label: 'Ask about consulting →', href: profiles.linkedin },
    },
  },
  profiles,
  footer: { left: `© 2026 ${name}`, right: 'Paris' },
  llms: { projects: 'Projects', contact: 'Contact', otherLanguage: 'Version française' },
} as const satisfies Content);
