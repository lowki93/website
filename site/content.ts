import { english } from './content.en.ts';
import { french } from './content.fr.ts';

export type Lang = 'fr' | 'en';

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

export interface Language {
  readonly code: Lang;
  // Label of the switch link pointing at this language, e.g. "EN".
  readonly short: string;
  // Accessible name of that link, e.g. "English version".
  readonly name: string;
}

export interface Content {
  readonly language: Language;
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
    // Accessible name of the main navigation landmark.
    readonly nav: { readonly label: string };
    // `count` is a template: "{count}" is replaced by the number of projects, so each language sets its own word order.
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
  // Visitor-facing text of llms.txt.
  readonly llms: {
    readonly projects: string;
    readonly contact: string;
    // Label of the line linking to the other language's llms.txt.
    readonly otherLanguage: string;
  };
}

// Values every language shares: URLs, slugs, names. Defined once, so the copies cannot drift apart.
export interface Shared {
  readonly siteUrl: string;
  readonly name: string;
  readonly initials: string;
  readonly profiles: { readonly linkedin: string; readonly github: string; readonly medium: string };
  readonly slugs: {
    readonly sorare: 'sorare';
    readonly aircall: 'aircall';
    readonly async: 'async';
    readonly swiftRouting: 'swift-routing';
    readonly harness: 'harness';
  };
  readonly repositories: { readonly swiftRouting: string; readonly harness: string };
}

export const shared = {
  siteUrl: 'https://kevinbudain.fr/',
  name: 'Kevin Budain',
  initials: 'KB',
  profiles: {
    linkedin: 'https://www.linkedin.com/in/kevin-budain/',
    github: 'https://github.com/lowki93',
    medium: 'https://medium.com/@budainkevin',
  },
  slugs: { sorare: 'sorare', aircall: 'aircall', async: 'async', swiftRouting: 'swift-routing', harness: 'harness' },
  repositories: { swiftRouting: 'https://github.com/lowki93/swift-routing', harness: 'https://github.com/lowki93/Harness' },
} as const satisfies Shared;

export const content = english(shared);

// Both languages, keyed by code: the seam of render, pages and the SEO files.
export type Site = Readonly<Record<Lang, Content>>;

export const site = { fr: french(shared), en: content } satisfies Site;
