import type { Content, Shared } from './content.ts';

export const english = ({ siteUrl, name, initials, profiles, slugs, repositories }: Shared) => ({
  language: { code: 'en', short: 'EN', name: 'English version' },
  site: {
    title: 'Kevin Budain — iOS Tech Lead & Product Builder',
    description:
      'Kevin Budain is an iOS tech lead and product builder in Paris, open to lead and product builder roles: SwiftUI, Swift 6, architecture and full stack.',
    url: siteUrl,
  },
  person: {
    name,
    jobTitle: 'iOS Tech Lead',
    knowsAbout: ['iOS', 'Swift', 'SwiftUI', 'Swift 6', 'Mobile architecture', 'Full stack'],
  },
  hero: {
    name,
    initials,
    place: 'Paris',
    brandHint: 'home',
    status: 'Open to lead & product builder roles',
    heading: 'Product builder.',
    subline: 'iOS tech lead in Paris. I turn ideas into mobile products people use: SwiftUI, architecture, and now the full stack.',
    primary: { label: "Hiring? Let's talk", href: '#contact' },
    secondary: { label: 'See my work ↓', href: '#work' },
  },
  sections: {
    nav: { label: 'Main' },
    work: { title: 'Selected work', nav: 'Work', count: '{count} projects' },
    about: { title: 'About', nav: 'About' },
    writing: { source: 'Medium' },
    contact: { nav: 'Contact', fallbackCtaLabel: "Let's talk on LinkedIn →" },
    project: {
      back: '← All work',
      challenge: 'The challenge',
      did: 'What I did',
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
      title: 'Fantasy sports, with cards you own',
      kind: 'Product',
      context: 'at Sorare',
      years: '2024 — 26',
      summary: 'One iOS codebase for football, NBA and MLB, moved to Swift 6.',
      lead: "Sorare's iOS app, where millions of fans collect, trade and line up digital player cards for football, NBA and MLB.",
      challenge: 'Football, NBA and MLB each come with their own game, cards and rules, and all of them live in one iOS app used by millions of fans.',
      did: [
        'Rebuilt the architecture so one codebase serves every sport.',
        'Moved the app to Swift 6.',
        'Rewrote its navigation, the need that later became swift-routing.',
        'Moved the architecture to domain-driven design (DDD).',
      ],
      tags: ['Fantasy sports', 'Digital collectibles', 'Swift 6'],
      related: slugs.swiftRouting,
      seo: {
        title: 'Sorare iOS: one codebase for every sport',
        description:
          "How Kevin Budain rebuilt Sorare's iOS architecture so one codebase serves football, NBA and MLB, moved it to Swift 6 and rewrote its navigation.",
      },
    },
    {
      slug: slugs.aircall,
      title: 'A phone in your pocket',
      kind: 'From zero',
      context: 'at Aircall',
      years: '2015 — 22',
      summary: 'The iOS app from its first commit, while the company grew from 3 to 650 people.',
      lead: "Aircall's iOS app from its first commit: a calling app built from nothing, then grown with the company.",
      challenge: 'Ship a calling app on iOS from scratch, then keep it moving while the company grew from 3 to 650 people.',
      did: [
        'Built a calling SDK over PJSIP.',
        'Took the app live in three months.',
        'Rebuilt it in SwiftUI as the company grew.',
        'Rebuilt the backend call stack in Ruby, around a state machine.',
        'Built an iOS team of five.',
      ],
      tags: ['VoIP', 'SwiftUI', 'Combine'],
      seo: {
        title: 'Aircall iOS: a calling app from the first commit',
        description:
          "How Kevin Budain built Aircall's iOS app from its first commit: a calling SDK over PJSIP, live in three months, rebuilt in SwiftUI as the company grew from 3 to 650 people.",
      },
    },
    {
      slug: slugs.async,
      title: 'Voice, done right',
      kind: 'From zero',
      context: 'at Async',
      years: '2022 — 23',
      summary: 'A voice-first messaging app, on iOS and the Node.js backend behind it.',
      lead: 'A voice-first messaging app built from scratch in SwiftUI, with its own recorder and player, and the Node.js backend behind it.',
      challenge: 'Build a messaging app where voice comes first, from an empty project to a working product, on the phone and on the server.',
      did: ['Built the iOS app from scratch in SwiftUI.', 'Wrote its own audio recorder and player.', 'Built the Node.js backend behind it.'],
      tags: ['SwiftUI', 'Audio', 'Node.js'],
      seo: {
        title: 'Async: a voice-first messaging app in SwiftUI',
        description:
          'How Kevin Budain built Async, a voice-first messaging app, from scratch in SwiftUI with its own recorder and player, and its Node.js backend.',
      },
    },
    {
      slug: slugs.swiftRouting,
      title: 'swift-routing',
      kind: 'Open source',
      years: '2025 — now',
      summary: 'Type-safe navigation for SwiftUI, born from a real need at Sorare.',
      lead: 'An open-source Swift package for type-safe navigation in SwiftUI. Born from a real need at Sorare.',
      challenge: 'As a SwiftUI app grows, its navigation gets hard to follow, to deep link into and to test.',
      did: [
        'Typed routes, with tab and split-view routers.',
        'Deep links.',
        'Test helpers for navigation flows.',
        'One router per NavigationStack.',
        'A TabRouter for a tab bar.',
        'Swift macros.',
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
          'swift-routing, an open-source Swift package by Kevin Budain: typed routes, tab and split-view routers, deep links and test helpers for SwiftUI navigation.',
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
    statement: 'I start with the person holding the phone. *Then* I build what lets a team ship for them.',
    body: 'Design and code at Gobelins, then eleven years of iOS, from three-person startups to scale-ups.',
    groups: [
      {
        title: 'How I work',
        items: [
          { label: 'User first', text: 'I start from the person holding the phone, then I write the code.' },
          { label: 'Fast, done properly', text: 'I ship quickly without breaking things: Aircall went live in three months.' },
          { label: 'For the team', text: 'From three-person startups to a 650-person scale-up, I build what lets a team ship.' },
          { label: "An athlete's discipline", text: 'Training for LA 2028 taught me to fall, get up and fix it properly.' },
        ],
      },
      {
        title: 'What I do',
        items: [
          { label: 'iOS', text: 'Swift 6, SwiftUI, Swift Concurrency, Combine.' },
          { label: 'Architecture', text: 'Modular apps, one codebase for many products, type-safe navigation.' },
          { label: 'From zero', text: 'I build apps from nothing to production.' },
          { label: 'Full stack', text: 'Node.js, TypeScript, monorepos and AI-agent workflows.' },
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
    text: "Outside the IDE, I'm an international judoka for Cameroon, training for the Olympics. On the mat as in a codebase: fall, get up, fix it properly.",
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
      title: 'Short iOS consulting',
      offers: ['Architecture audit', 'Swift 6 & SwiftUI migration', 'Navigation with swift-routing'],
      cta: { label: 'Ask about consulting →', href: profiles.linkedin },
    },
  },
  profiles,
  footer: { left: `© 2026 ${name}`, right: 'Paris' },
  llms: { projects: 'Projects', contact: 'Contact', otherLanguage: 'Version française' },
} as const satisfies Content);
