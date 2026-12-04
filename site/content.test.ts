import { describe, expect, test } from 'bun:test';
import { content, shared } from './content.ts';
import type { Content } from './content.ts';
import { french } from './content.fr.ts';

const en: Content = content;
const fr: Content = french(shared);

// Every string of a content object, with its path, so the tests can walk the whole tree.
const strings = (value: unknown, path = ''): readonly (readonly [string, string])[] => {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, index) => strings(item, `${path}[${index}]`));
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => strings(item, path ? `${path}.${key}` : key));
  }
  return [];
};

// Every href of a content object, with its path.
const hrefs = (value: Content) => strings(value).filter(([path]) => path.endsWith('href') || path.endsWith('.cta') || /profiles\./.test(path));

const lengths = (value: Content) => ({
  projects: value.projects.length,
  did: value.projects.map((project) => project.did.length),
  results: value.projects.map((project) => project.results?.length ?? 0),
  tags: value.projects.map((project) => project.tags.length),
  links: value.projects.map((project) => project.links?.length ?? 0),
  groups: value.about.groups.map((group) => group.items.length),
  writing: value.writing.length,
  contactLinks: value.contact.links.length,
  offers: value.contact.consulting?.offers.length ?? 0,
  knowsAbout: value.person.knowsAbout.length,
});

describe('French content parity with English', () => {
  test('same project slugs in the same order', () => {
    expect(fr.projects.map((project) => project.slug)).toEqual(en.projects.map((project) => project.slug));
  });

  test('identical hrefs everywhere', () => {
    expect(hrefs(fr)).toEqual(hrefs(en));
    expect(fr.writing.map((article) => article.href)).toEqual(en.writing.map((article) => article.href));
    expect(fr.projects.map((project) => project.related)).toEqual(en.projects.map((project) => project.related));
  });

  test('same item count in every list', () => {
    expect(lengths(fr)).toEqual(lengths(en));
    expect(fr.about.groups.length).toBe(en.about.groups.length);
  });

  test('same shared values', () => {
    expect(fr.site.url).toBe(en.site.url);
    expect(fr.person.name).toBe(en.person.name);
    expect(fr.hero.name).toBe(en.hero.name);
    expect(fr.hero.initials).toBe(en.hero.initials);
    expect(fr.contact.email).toBe(en.contact.email);
    expect(fr.about.photo?.src).toBe(en.about.photo?.src);
    expect(fr.about.photo?.width).toBe(en.about.photo?.width);
    expect(fr.about.photo?.height).toBe(en.about.photo?.height);
    expect(fr.profiles).toEqual(en.profiles);
  });

  test('language codes', () => {
    expect(fr.language.code).toBe('fr');
    expect(en.language.code).toBe('en');
  });
});

describe('French copy', () => {
  test('has no empty string and no bracketed placeholder', () => {
    for (const [path, text] of strings(fr)) {
      expect(text.trim(), path).not.toBe('');
      expect(text, path).not.toMatch(/\[[^\]]*\]/);
    }
  });

  test('keeps job titles in English', () => {
    expect(fr.hero.heading).toBe('Product builder.');
    expect(fr.person.jobTitle).toBe(en.person.jobTitle);
  });

  test('says the articles are on Medium, in English', () => {
    expect(fr.sections.writing.source).toContain('Medium');
    expect(fr.sections.writing.source).toContain('anglais');
  });

  test('points to the English version', () => {
    expect(fr.llms.otherLanguage).toBe('English version');
  });

  test('puts a non-breaking space before French double punctuation', () => {
    for (const [path, text] of strings(fr)) {
      expect(text, path).not.toMatch(/\S [:;?!»]/);
      expect(text, path).not.toMatch(/«(?!\u00a0)/);
    }
  });
});
