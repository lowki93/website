export interface Link {
  readonly label: string;
  readonly href: string;
}

export interface Project {
  readonly title: string;
  readonly kind: string;
  readonly context?: string;
  readonly years: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly links?: readonly Link[];
}

export interface Article {
  readonly date: string;
  readonly title: string;
  readonly href?: string;
}

export interface Content {
  readonly site: {
    readonly title: string;
    readonly description: string;
    readonly url?: string;
  };
  readonly hero: {
    readonly name: string;
    readonly initials: string;
    readonly place: string;
    // Spoken after the name in the brand link's accessible name.
    readonly brandHint: string;
    readonly heading: string;
    readonly subline: string;
    readonly primary: Link;
    readonly secondary?: Link;
    readonly stamp: string;
  };
  readonly sections: {
    readonly projects: { readonly title: string; readonly nav: string };
    readonly about: { readonly title: string; readonly nav: string };
    readonly writing: {
      readonly title: string;
      readonly nav: string;
      readonly source: string;
      readonly readLabel: string;
    };
    readonly contact: { readonly nav: string; readonly fallbackCtaLabel: string };
  };
  readonly projects: readonly Project[];
  readonly about: {
    // Wrap the emphasised words in *asterisks*.
    readonly statement: string;
    readonly body: string;
    readonly career?: Link;
  };
  readonly writing: readonly Article[];
  readonly judo: {
    // A "\n" in the heading becomes a line break.
    readonly heading: string;
    readonly text: string;
    readonly outline: string;
    readonly outlineShort: string;
  };
  readonly contact: {
    readonly note: string;
    readonly cta?: Link;
    readonly email?: string;
    readonly links: readonly Link[];
  };
  readonly profiles: {
    readonly linkedin: string;
    readonly github: string;
    readonly medium: string;
  };
  readonly footer: {
    readonly left: string;
    readonly right: string;
  };
}

const profiles = {
  linkedin: 'https://www.linkedin.com/in/kevin-budain/',
  github: 'https://github.com/lowki93',
  medium: 'https://medium.com/@budainkevin',
} as const;

export const content = {
  site: {
    title: 'Kevin Budain — Product Builder & iOS Tech Lead',
    description:
      'Kevin Budain is a product builder and iOS tech lead in Paris: iOS, SwiftUI, architecture and full stack, turning ideas into mobile products people use.',
    url: 'https://kevinbudain.fr/',
  },
  hero: {
    name: 'Kevin Budain',
    initials: 'KB',
    place: 'Paris',
    brandHint: 'back to top',
    heading: 'Product builder.',
    subline: 'I turn ideas into mobile products people use: iOS, SwiftUI, architecture, and now the full stack.',
    primary: { label: 'See my projects', href: '#projects' },
    secondary: { label: 'GitHub ↗', href: profiles.github },
    stamp: 'IOS · SWIFTUI · ARCHITECTURE · FULL STACK ·',
  },
  sections: {
    projects: { title: "Things I've built", nav: 'Projects' },
    about: { title: 'About', nav: 'About' },
    writing: { title: 'Writing', nav: 'Writing', source: 'Medium', readLabel: 'Read ↗' },
    contact: { nav: 'Contact', fallbackCtaLabel: 'Say hello on LinkedIn →' },
  },
  projects: [
    {
      title: 'swift-routing',
      kind: 'Open source',
      years: '2025 — now',
      description:
        'Type-safe navigation for SwiftUI: typed routes, tab and split-view routers, deep links, and test helpers for your navigation flows. Born from a real need at Sorare.',
      tags: ['Swift', 'SwiftUI', 'Deep links'],
      links: [
        { label: 'GitHub ↗', href: 'https://github.com/lowki93/swift-routing' },
        { label: 'The story ↗', href: profiles.medium },
      ],
    },
    {
      title: 'Harness',
      kind: 'Playground',
      years: '2026',
      description:
        'One product, four platforms. A monorepo where backend, web, iOS and Android are built together with an AI-agent workflow.',
      tags: ['TypeScript', 'Monorepo', 'AI agents'],
      links: [{ label: 'GitHub ↗', href: 'https://github.com/lowki93/Harness' }],
    },
    {
      title: 'Fantasy sports, with cards you own',
      kind: 'Product',
      context: 'at Sorare',
      years: '2024 — 26',
      description:
        "Sorare's iOS app, where millions of fans collect, trade and line up digital player cards for football, NBA and MLB. I rebuilt its architecture so one codebase serves every sport, moved it to Swift 6 and rewrote its navigation.",
      tags: ['Fantasy sports', 'NFT cards', 'Swift 6'],
    },
    {
      title: 'A phone in your pocket',
      kind: 'From zero',
      context: 'at Aircall',
      years: '2015 — 22',
      description:
        "Aircall's iOS app from its first commit: a calling SDK over PJSIP, live in three months, rebuilt in SwiftUI as the company grew from 3 to 650 people.",
      tags: ['VoIP', 'SwiftUI', 'Combine'],
    },
    {
      title: 'Voice, done right',
      kind: 'From zero',
      context: 'at Async',
      years: '2022 — 23',
      description:
        'A voice-first messaging app built from scratch in SwiftUI, with its own recorder and player, and the Node.js backend behind it.',
      tags: ['SwiftUI', 'Audio', 'Node.js'],
    },
  ],
  about: {
    statement: 'I start with the person holding the phone. *Then* I build what lets a team ship for them.',
    body: 'Design and code at Gobelins, then eleven years of iOS, from three-person startups to scale-ups. Fast, and without breaking things.',
    career: { label: 'Full career on LinkedIn ↗', href: profiles.linkedin },
  },
  writing: [
    { date: 'Mar 2026', title: 'Stop Fighting SwiftUI Navigation: A Type-Safe Approach with swift-routing' },
    { date: 'Mar 2026', title: 'Two-Way Navigation in SwiftUI: The RouteContext Pattern' },
  ],
  judo: {
    heading: 'Road to\nLA 2028.',
    text: "Outside the IDE, I'm a professional judoka training for the Olympics. On the mat as in a codebase: fall, get up, fix it properly.",
    outline: 'LA 2028',
    outlineShort: 'LA28',
  },
  contact: {
    note: 'Open to Tech Lead & Head of Mobile roles',
    cta: { label: 'Got a product to build? →', href: profiles.linkedin },
    links: [
      { label: 'LinkedIn ↗', href: profiles.linkedin },
      { label: 'GitHub ↗', href: profiles.github },
      { label: 'Medium ↗', href: profiles.medium },
    ],
  },
  profiles,
  footer: { left: '© 2026 Kevin Budain', right: 'Paris' },
} as const satisfies Content;
