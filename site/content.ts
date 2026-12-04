export interface Link {
  readonly label: string;
  readonly href: string;
}

export interface Project {
  // Folder of the project page: projects/<slug>/. Lowercase letters, digits and hyphens.
  readonly slug: string;
  readonly title: string;
  readonly kind: string;
  readonly context?: string;
  readonly years: string;
  // One line on the home page row.
  readonly summary: string;
  // Opening paragraph of the project page.
  readonly lead: string;
  readonly challenge: string;
  readonly did: readonly string[];
  // Measured outcomes. Without any, the Results block is hidden.
  readonly results?: readonly string[];
  readonly tags: readonly string[];
  readonly links?: readonly Link[];
  // Slug of another project shown under "Related".
  readonly related?: string;
  readonly seo: {
    readonly title: string;
    readonly description: string;
  };
}

export interface Photo {
  // Path inside site/images/, copied to dist/images/ by the build.
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface Quality {
  readonly label: string;
  readonly text: string;
}

// A titled list in About: soft skills ("How I work") or know-how ("What I do").
export interface QualityGroup {
  readonly title: string;
  readonly items: readonly Quality[];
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
  readonly person: {
    readonly name: string;
    readonly jobTitle: string;
    readonly knowsAbout: readonly string[];
  };
  readonly hero: {
    readonly name: string;
    readonly initials: string;
    readonly place: string;
    // Spoken after the name in the brand link's accessible name.
    readonly brandHint: string;
    // What Kevin is looking for, shown as a badge above the heading.
    readonly status?: string;
    readonly heading: string;
    readonly subline: string;
    readonly primary: Link;
    readonly secondary?: Link;
  };
  readonly sections: {
    readonly work: { readonly title: string; readonly nav: string; readonly count: string };
    readonly about: { readonly title: string; readonly nav: string };
    readonly writing: { readonly source: string };
    readonly contact: { readonly nav: string; readonly fallbackCtaLabel: string };
    readonly project: {
      readonly back: string;
      readonly challenge: string;
      readonly did: string;
      readonly results: string;
      readonly context: string;
      readonly years: string;
      readonly keywords: string;
      readonly links: string;
      readonly related: string;
      readonly hire: string;
      readonly consultingPrompt: string;
      readonly next: string;
    };
  };
  readonly projects: readonly Project[];
  readonly about: {
    // Wrap the emphasised words in *asterisks*.
    readonly statement: string;
    readonly body: string;
    // Without a photo, the text takes the whole width.
    readonly photo?: Photo;
    readonly groups: readonly QualityGroup[];
    readonly career?: Link;
  };
  readonly writing: readonly Article[];
  readonly judo: {
    readonly heading: string;
    readonly text: string;
  };
  readonly contact: {
    readonly note: string;
    readonly cta?: Link;
    readonly email?: string;
    readonly links: readonly Link[];
    readonly consulting?: {
      readonly eyebrow: string;
      readonly title: string;
      readonly offers: readonly string[];
      readonly cta: Link;
    };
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
    title: 'Kevin Budain — iOS Tech Lead & Product Builder',
    description:
      'Kevin Budain is an iOS tech lead and product builder in Paris, open to Tech Lead and Head of Mobile roles: SwiftUI, Swift 6, architecture and full stack.',
    url: 'https://kevinbudain.fr/',
  },
  person: {
    name: 'Kevin Budain',
    jobTitle: 'iOS Tech Lead',
    knowsAbout: ['iOS', 'Swift', 'SwiftUI', 'Swift 6', 'Mobile architecture', 'Full stack'],
  },
  hero: {
    name: 'Kevin Budain',
    initials: 'KB',
    place: 'Paris',
    brandHint: 'home',
    status: 'Open to Tech Lead & Head of Mobile roles',
    heading: 'Product builder.',
    subline: 'iOS tech lead in Paris. I turn ideas into mobile products people use: SwiftUI, architecture, and now the full stack.',
    primary: { label: "Hiring? Let's talk", href: '#contact' },
    secondary: { label: 'See my work ↓', href: '#work' },
  },
  sections: {
    work: { title: 'Selected work', nav: 'Work', count: 'projects' },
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
      hire: "Hiring a Tech Lead who ships like this? Let's talk →",
      consultingPrompt: 'Same problem on your app?',
      next: 'Next project',
    },
  },
  projects: [
    {
      slug: 'sorare',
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
      ],
      tags: ['Fantasy sports', 'NFT cards', 'Swift 6'],
      related: 'swift-routing',
      seo: {
        title: 'Sorare iOS: one codebase for every sport',
        description:
          "How Kevin Budain rebuilt Sorare's iOS architecture so one codebase serves football, NBA and MLB, moved it to Swift 6 and rewrote its navigation.",
      },
    },
    {
      slug: 'aircall',
      title: 'A phone in your pocket',
      kind: 'From zero',
      context: 'at Aircall',
      years: '2015 — 22',
      summary: 'The iOS app from its first commit, while the company grew from 3 to 650 people.',
      lead: "Aircall's iOS app from its first commit: a calling app built from nothing, then grown with the company.",
      challenge: 'Ship a calling app on iOS from scratch, then keep it moving while the company grew from 3 to 650 people.',
      did: ['Built a calling SDK over PJSIP.', 'Took the app live in three months.', 'Rebuilt it in SwiftUI as the company grew.'],
      tags: ['VoIP', 'SwiftUI', 'Combine'],
      seo: {
        title: 'Aircall iOS: a calling app from the first commit',
        description:
          "How Kevin Budain built Aircall's iOS app from its first commit: a calling SDK over PJSIP, live in three months, rebuilt in SwiftUI as the company grew from 3 to 650 people.",
      },
    },
    {
      slug: 'async',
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
      slug: 'swift-routing',
      title: 'swift-routing',
      kind: 'Open source',
      years: '2025 — now',
      summary: 'Type-safe navigation for SwiftUI, born from a real need at Sorare.',
      lead: 'An open-source Swift package for type-safe navigation in SwiftUI. Born from a real need at Sorare.',
      challenge: 'As a SwiftUI app grows, its navigation gets hard to follow, to deep link into and to test.',
      did: ['Typed routes, with tab and split-view routers.', 'Deep links.', 'Test helpers for navigation flows.'],
      tags: ['Swift', 'SwiftUI', 'Deep links'],
      links: [
        { label: 'GitHub ↗', href: 'https://github.com/lowki93/swift-routing' },
        { label: 'The story ↗', href: profiles.medium },
      ],
      related: 'sorare',
      seo: {
        title: 'swift-routing: type-safe navigation for SwiftUI',
        description:
          'swift-routing, an open-source Swift package by Kevin Budain: typed routes, tab and split-view routers, deep links and test helpers for SwiftUI navigation.',
      },
    },
    {
      slug: 'harness',
      title: 'Harness',
      kind: 'Playground',
      years: '2026',
      summary: 'One product on four platforms, built with an AI-agent workflow.',
      lead: 'One product, four platforms. A monorepo where backend, web, iOS and Android are built together with an AI-agent workflow.',
      challenge: 'Build one product on backend, web, iOS and Android at the same time, from a single repository.',
      did: ['One monorepo for backend, web, iOS and Android.', 'An AI-agent workflow to build them together.'],
      tags: ['TypeScript', 'Monorepo', 'AI agents'],
      links: [{ label: 'GitHub ↗', href: 'https://github.com/lowki93/Harness' }],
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
          { label: 'From zero', text: 'First commit to a live app: VoIP over PJSIP, audio recording and playback.' },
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
    text: "Outside the IDE, I'm a professional judoka training for the Olympics. On the mat as in a codebase: fall, get up, fix it properly.",
  },
  contact: {
    note: 'Open to Tech Lead & Head of Mobile roles',
    cta: { label: "Hiring a Tech Lead? Let's talk →", href: profiles.linkedin },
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
  footer: { left: '© 2026 Kevin Budain', right: 'Paris' },
} as const satisfies Content;
