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

  test('uses the approved natural About and judo wording', () => {
    expect(fr.about.statement).toBe('Je pars toujours des besoins de l’utilisateur. *Ensuite*, je donne à l’équipe les moyens d’y répondre.');
    expect(fr.about.body).toBe('Après une formation en design et en code aux Gobelins, j’ai passé onze ans à développer des apps iOS, de la petite startup à la scale-up.');
    const labels = fr.about.groups.flatMap((group) => group.items.map((item) => item.label));
    expect(labels).toContain('Proche du produit');
    expect(labels).toContain('Vite et bien');
    expect(labels).toContain('De l’idée à la prod');
    expect(fr.judo.text.endsWith('on se relève, on corrige le tir.')).toBe(true);
  });

  test('presents the home page as iOS and backend, not iOS only', () => {
    expect(fr.site.title).toBe('Kevin Budain — Product Builder iOS & backend');
    expect(fr.site.description).toContain('backends en Node.js et TypeScript');
    expect(fr.person.knowsAbout).toContain('Backend Node.js');
    expect(fr.hero.subline).toContain('le backend qui la fait tourner');
    expect(fr.sections.work.title).toBe('Ce que j’ai construit');
    const labels = fr.about.groups.flatMap((group) => group.items.map((item) => item.label));
    expect(labels).toContain('Backend');
    expect(labels).not.toContain('Full stack');
    expect(fr.contact.consulting?.title).toBe('Missions courtes de conseil, iOS et backend');
    expect(fr.contact.consulting?.offers).toContain('Lancer un MVP, de l’app au backend');
  });

  test('describes each product first, and what I brought on its page', () => {
    expect(fr.sections.project.did).toBe('Ce que j’ai apporté');
    const titles = Object.fromEntries(fr.projects.map((project) => [project.slug, project.title]));
    expect(titles[shared.slugs.sorare]).toBe('Le fantasy sport avec des cartes officielles');
    expect(titles[shared.slugs.aircall]).toBe('La téléphonie d’entreprise dans le cloud');
    expect(titles[shared.slugs.async]).toBe('Échanger par la voix, à son rythme');
  });

  test('lists what Kevin brought to Sorare, in his order', () => {
    const sorare = fr.projects.find((project) => project.slug === shared.slugs.sorare);
    expect(sorare?.did).toEqual([
      'J’ai migré l’app vers Swift 6 et Swift Concurrency.',
      'J’ai mutualisé le code : une seule base de code pour les trois sports.',
      'L’architecture empêchait le produit de naviguer comme il le voulait\u00a0: j’ai repris la navigation de zéro, ce qui a donné swift-routing.',
      'J’ai migré l’architecture vers le DDD (Domain-Driven Design).',
    ]);
  });

  test('lists what Kevin brought to Aircall, without the headcount', () => {
    const aircall = fr.projects.find((project) => project.slug === shared.slugs.aircall);
    expect(aircall?.challenge).toBe('Donner aux équipes une app iOS pour passer et recevoir leurs appels pro, en partant de zéro, puis la faire évoluer avec le produit.');
    expect(aircall?.did).toEqual([
      'J’ai livré une première version en trois mois.',
      'J’ai refait toute la stack d’appel côté backend, en Ruby, autour d’une machine à états.',
      'J’ai monté une équipe iOS de cinq personnes.',
      'J’ai réécrit toute l’app en SwiftUI et Combine.',
      'J’ai mis en place le DDD (Domain-Driven Design).',
    ]);
    expect(aircall?.seo.description).not.toContain('650');
    expect(aircall?.seo.description).not.toContain('PJSIP');
  });

  test('tells the Async story without tech in the lead', () => {
    const async = fr.projects.find((project) => project.slug === shared.slugs.async);
    expect(async?.lead).toBe('Une messagerie où l’on échange par la voix\u00a0: chacun enregistre ses messages et les écoute quand il veut, sans avoir à se caler sur un appel.');
    expect(async?.challenge).toBe('Lancer une messagerie vocale en partant de zéro, de l’app iOS jusqu’au serveur.');
    expect(async?.did).toEqual([
      'J’ai construit l’app iOS de zéro.',
      'J’ai créé l’enregistreur et le lecteur audio.',
      'J’ai contribué au backend\u00a0: système de paiement, envoi de fichiers, optimisation des requêtes et architecture.',
    ]);
  });

  test('lists what swift-routing offers, in natural French', () => {
    const routing = fr.projects.find((project) => project.slug === shared.slugs.swiftRouting);
    expect(routing?.challenge).toBe('Plus une app SwiftUI grandit, plus sa navigation devient difficile à suivre, à tester et à ouvrir depuis un deep link.');
    expect(routing?.did).toEqual([
      'Des routes typées.',
      'Un routeur par NavigationStack.',
      'Un TabRouter pour gérer une tab bar.',
      'La gestion des deep links.',
      'Des macros Swift.',
      'Une bibliothèque de test associée.',
    ]);
  });

  test('puts a non-breaking space before French double punctuation', () => {
    for (const [path, text] of strings(fr)) {
      expect(text, path).not.toMatch(/\S [:;?!»]/);
      expect(text, path).not.toMatch(/«(?!\u00a0)/);
    }
  });
});
