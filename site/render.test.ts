import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { content, site } from './content.ts';
import type { Content, Lang } from './content.ts';
import { pages, relativePath, render, renderProject, servedStylesheet, transitionStyles } from './render.ts';

interface Element {
  readonly tag: string;
  readonly attributes: Readonly<Record<string, string>>;
  readonly inner: string;
}

const attributePattern = /([a-z-]+)(?:="([^"]*)")?/g;

const elements = (html: string, tag: string): readonly Element[] =>
  [...html.matchAll(new RegExp(`<${tag}(\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'g'))].map((match) => ({
    tag,
    attributes: Object.fromEntries([...(match[1] ?? '').matchAll(attributePattern)].map((pair) => [pair[1], pair[2] ?? ''])),
    inner: match[2] ?? '',
  }));

const voidElements = (html: string, tag: string): readonly Record<string, string>[] =>
  [...html.matchAll(new RegExp(`<${tag}(\\s[^>]*)?>`, 'g'))].map((match) =>
    Object.fromEntries([...(match[1] ?? '').matchAll(attributePattern)].map((pair) => [pair[1], pair[2] ?? ''])),
  );

const text = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

const sectionOf = (html: string, id: string) => html.match(new RegExp(`<section[^>]*id="${id}"[^>]*>([\\s\\S]*?)</section>`))?.[1] ?? '';

const meta = (html: string, key: 'name' | 'property', value: string) =>
  voidElements(html, 'meta').find((attributes) => attributes[key] === value)?.content;

const canonical = (html: string) => voidElements(html, 'link').find((attributes) => attributes.rel === 'canonical')?.href;

const structuredData = (html: string) => {
  const blocks = elements(html, 'script').filter((script) => script.attributes.type === 'application/ld+json');
  expect(blocks).toHaveLength(1);
  return JSON.parse(blocks[0]?.inner ?? '{}') as Record<string, unknown>;
};

const links = (html: string) => elements(html, 'a').map((link) => [text(link.inner), link.attributes.href]);

// English variants of the content: the other language stays the real one.
const renderEn = (variant: Content) => render({ ...site, en: variant }, 'en');
const renderProjectEn = (variant: Content, index: number) => renderProject({ ...site, en: variant }, 'en', index);

const home = renderEn(content);
const projectPages = content.projects.map((_, index) => renderProjectEn(content, index));
const sorare = renderProjectEn(content, 0);
const swiftRouting = renderProjectEn(content, 3);
const allPages = [home, ...projectPages];
const frenchHome = render(site, 'fr');
const frenchProjects = site.fr.projects.map((_, index) => renderProject(site, 'fr', index));
const frenchSorare = frenchProjects[0] ?? '';
const everyPage = pages(site);

describe('pages', () => {
  test('are French at the root and English under en/, each page in its own folder', () => {
    expect(pages(site).map((page) => page.path)).toEqual([
      'index.html',
      'projects/sorare/index.html',
      'projects/aircall/index.html',
      'projects/async/index.html',
      'projects/swift-routing/index.html',
      'projects/harness/index.html',
      'en/index.html',
      'en/projects/sorare/index.html',
      'en/projects/aircall/index.html',
      'en/projects/async/index.html',
      'en/projects/swift-routing/index.html',
      'en/projects/harness/index.html',
    ]);
  });

  test('project slugs are unique and safe in a URL', () => {
    const slugs = content.projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });
});

describe('document head', () => {
  test('the home page is an English document titled for an iOS and backend product builder', () => {
    expect(home).toContain('<html lang="en">');
    expect(text(elements(home, 'title')[0]?.inner ?? '')).toBe('Kevin Budain — iOS & Backend Product Builder');
    expect(meta(home, 'name', 'description')).toContain('lead and product builder roles');
    expect(meta(home, 'property', 'og:type')).toBe('website');
    expect(meta(home, 'name', 'twitter:card')).toBe('summary');
  });

  test('a project page has its own title, description and article type', () => {
    expect(text(elements(sorare, 'title')[0]?.inner ?? '')).toBe('Sorare iOS: one codebase for every sport — Kevin Budain');
    expect(meta(sorare, 'name', 'description')).toBe(content.projects[0]?.seo.description.replaceAll("'", '&#39;'));
    expect(meta(sorare, 'property', 'og:type')).toBe('article');
  });

  test('every English page declares its own canonical URL under /en/', () => {
    expect(canonical(home)).toBe('https://kevinbudain.fr/en/');
    expect(meta(home, 'property', 'og:url')).toBe('https://kevinbudain.fr/en/');
    expect(canonical(sorare)).toBe('https://kevinbudain.fr/en/projects/sorare/');
    expect(meta(sorare, 'property', 'og:url')).toBe('https://kevinbudain.fr/en/projects/sorare/');
  });

  test('without a site URL no page declares a canonical URL', () => {
    const withoutUrl: Content = { ...content, site: { title: 'T', description: 'D' } };
    [renderEn(withoutUrl), renderProjectEn(withoutUrl, 0)].forEach((html) => {
      expect(canonical(html)).toBeUndefined();
      expect(meta(html, 'property', 'og:url')).toBeUndefined();
    });
  });

  test('forbids scripts and third-party origins through a content security policy', () => {
    allPages.forEach((html) => {
      const policy = meta(html, 'http-equiv' as 'name', 'Content-Security-Policy') ?? '';
      expect(policy).toContain("script-src 'none'");
      expect(policy).not.toMatch(/https?:/);
    });
  });

  test('links the stylesheet by a relative path from each page', () => {
    const stylesheet = (html: string) => voidElements(html, 'link').find((attributes) => attributes.rel === 'stylesheet')?.href;
    expect(stylesheet(frenchHome)).toBe('styles.css');
    expect(stylesheet(frenchSorare)).toBe('../../styles.css');
    expect(stylesheet(home)).toBe('../styles.css');
    expect(stylesheet(sorare)).toBe('../../../styles.css');
  });

  test('ships no executable script and no style attribute', () => {
    allPages.forEach((html) => {
      voidElements(html, 'script').forEach((script) => expect(script.type).toBe('application/ld+json'));
      expect(html).not.toMatch(/\sstyle=/i);
    });
  });
});

describe('structured data', () => {
  test('the home page describes Kevin as a person with his profiles', () => {
    const data = structuredData(home);
    expect(data['@type']).toBe('ProfilePage');
    expect(data.mainEntity).toMatchObject({
      '@type': 'Person',
      name: 'Kevin Budain',
      jobTitle: 'iOS Tech Lead',
      url: 'https://kevinbudain.fr/',
      sameAs: [content.profiles.linkedin, content.profiles.github, content.profiles.medium],
    });
  });

  test('a project page describes the work and its author', () => {
    const data = structuredData(sorare);
    expect(data).toMatchObject({ '@type': 'CreativeWork', name: 'Fantasy sports with officially licensed cards', url: 'https://kevinbudain.fr/en/projects/sorare/' });
    expect(data.author).toMatchObject({ '@type': 'Person', name: 'Kevin Budain' });
  });

  test('an open-source project is source code with its repository', () => {
    expect(structuredData(swiftRouting)).toMatchObject({
      '@type': 'SoftwareSourceCode',
      codeRepository: 'https://github.com/lowki93/swift-routing',
    });
  });

  test('text cannot close the data block', () => {
    const hostile: Content = { ...content, person: { ...content.person, name: '</script><script>alert(1)</script>' } };
    const html = renderEn(hostile);
    expect(html).not.toContain('<script>alert(1)');
    expect((structuredData(html).mainEntity as { name: string }).name).toBe('</script><script>alert(1)</script>');
  });
});

describe('home: hero and navigation', () => {
  test('has exactly one h1 reading "Product builder." with the status badge and subline', () => {
    const headings = elements(home, 'h1');
    expect(headings).toHaveLength(1);
    expect(text(headings[0]?.inner ?? '')).toBe('Product builder.');
    expect(text(home)).toContain('Open to lead & product builder roles');
    expect(text(home)).toContain(content.hero.subline);
  });

  test('the main button leads to contact and the secondary link to the work', () => {
    const hero = home.match(/<section class="hero w">([\s\S]*?)<\/section>/)?.[1] ?? '';
    expect(links(hero)).toEqual([
      ["Hiring? Let's talk →", '#contact'],
      ['See my work ↓', '#work'],
    ]);
  });

  test('top bar lists Work, About and Contact', () => {
    expect(links(elements(home, 'nav')[0]?.inner ?? '')).toEqual([
      ['Work', '#work'],
      ['About', '#about'],
      ['Contact', '#contact'],
    ]);
  });

  test('hides the intro curtain from assistive technology', () => {
    expect(home).toMatch(/<div class="intro" aria-hidden="true">/);
  });

  test('sections appear in the order hero, work, about, judo, contact, footer', () => {
    const order = ['class="hero w"', 'id="work"', 'id="about"', 'id="judo"', 'id="contact"', 'class="foot'].map((marker) => home.indexOf(marker));
    expect(order.every((position) => position >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((first, second) => first - second));
  });

  test('has no timeline or stats markup', () => {
    allPages.forEach((html) => expect(html).not.toMatch(/timeline|stats/i));
  });

  test('every page goes from h1 down without skipping a level', () => {
    allPages.forEach((html) => {
      const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((match) => Number(match[1]));
      expect(levels[0]).toBe(1);
      expect(levels.filter((level) => level === 1)).toHaveLength(1);
      levels.slice(1).forEach((level, index) => expect(level - (levels[index] ?? 0)).toBeLessThanOrEqual(1));
    });
  });
});

describe('home: work', () => {
  const rows = elements(sectionOf(home, 'work'), 'a');

  test('lists five numbered projects, the employer work first', () => {
    expect(rows.map((row) => text(elements(row.inner, 'h3')[0]?.inner ?? ''))).toEqual([
      'Fantasy sports with officially licensed cards',
      'The business phone system, in the cloud',
      'Talk by voice, at your own pace',
      'swift-routing',
      'Harness',
    ]);
    expect(rows.map((row) => text(elements(row.inner, 'span')[0]?.inner ?? ''))).toEqual(['01', '02', '03', '04', '05']);
    expect(text(sectionOf(home, 'work'))).toContain('5 projects');
  });

  test('each whole row links to its project page by a relative path', () => {
    expect(rows.map((row) => row.attributes.href)).toEqual([
      'projects/sorare/',
      'projects/aircall/',
      'projects/async/',
      'projects/swift-routing/',
      'projects/harness/',
    ]);
    rows.forEach((row) => expect(row.attributes.target).toBeUndefined());
  });

  test('a row shows the meta line and the one-line summary only', () => {
    expect(text(rows[0]?.inner ?? '')).toContain('Product · at Sorare · 2024 — 26');
    expect(text(rows[0]?.inner ?? '')).toContain("Collect, play and win with officially licensed digital cards of the world's best football, NBA and MLB players.");
    expect(text(rows[3]?.inner ?? '')).toContain('Open source · 2025 — now');
    expect(text(rows[0]?.inner ?? '')).not.toContain(content.projects[0]?.lead ?? '');
  });
});

describe('home: about, writing and judo', () => {
  const about = sectionOf(home, 'about');

  test('about holds the two-part statement, the background, the career link and both articles', () => {
    expect(text(about)).toContain(content.about.body);
    expect(text(elements(about, 'blockquote')[0]?.inner ?? '')).toBe(
      'I always start from what users need. Then I give the team what it takes to deliver it.',
    );
    expect(about).toContain('<em>Then</em>');
    expect(links(about)).toEqual([
      ['Full career on LinkedIn ↗', content.profiles.linkedin],
      ['Medium · Mar 2026Stop Fighting SwiftUI Navigation: A Type-Safe Approach with swift-routing ↗', content.profiles.medium],
      ['Medium · Mar 2026Two-Way Navigation in SwiftUI: The RouteContext Pattern ↗', content.profiles.medium],
    ]);
  });

  test('says how Kevin works and what he does, in two titled lists', () => {
    const groups = about.match(/<div class="qs">([\s\S]*?)<\/ul><\/div><\/div>/)?.[0] ?? '';
    expect(elements(groups, 'h3').map((heading) => text(heading.inner))).toEqual(['How I work', 'What I do']);
    expect(elements(groups, 'li')).toHaveLength(8);
    expect(text(groups)).toContain('Close to product. I work hand in hand with design and product, not just with the code.');
    expect(text(groups)).toContain('iOS. Swift 6, SwiftUI, Swift Concurrency, Combine.');
  });

  test('a group without items is hidden, and no groups means no lists', () => {
    const emptyOne = renderEn({ ...content, about: { ...content.about, groups: [{ title: 'Empty', items: [] }, ...content.about.groups] } });
    expect(text(sectionOf(emptyOne, 'about'))).not.toContain('Empty');
    expect(renderEn({ ...content, about: { ...content.about, groups: [] } })).not.toContain('class="qs"');
  });

  test('without a photo there is no image', () => {
    expect(about).not.toContain('<img');
  });

  test('a photo is shown with its description and size, from the images folder', () => {
    const photo = { src: 'kevin.jpg', alt: 'Kevin Budain, smiling', width: 800, height: 1000 };
    const html = renderEn({ ...content, about: { ...content.about, photo } });
    const image = voidElements(sectionOf(html, 'about'), 'img')[0];
    expect(image).toMatchObject({ src: '../images/kevin.jpg', alt: 'Kevin Budain, smiling', width: '800', height: '1000' });
    const french = render({ ...site, fr: { ...site.fr, about: { ...site.fr.about, photo } } }, 'fr');
    expect(voidElements(sectionOf(french, 'about'), 'img')[0]?.src).toBe('images/kevin.jpg');
    expect((structuredData(html).mainEntity as { image: string }).image).toBe('https://kevinbudain.fr/images/kevin.jpg');
  });

  test('an article with its own address links there instead of the Medium profile', () => {
    const withAddress: Content = { ...content, writing: [{ date: 'Mar 2026', title: 'Own', href: 'https://medium.com/@budainkevin/own' }] };
    expect(elements(sectionOf(renderEn(withAddress), 'about'), 'a').map((link) => link.attributes.href)).toContain('https://medium.com/@budainkevin/own');
  });

  test('without articles there is no reading list', () => {
    expect(renderEn({ ...content, writing: [] })).not.toContain('class="reads"');
  });

  test('judo reads "Road to LA 2028."', () => {
    const judo = sectionOf(home, 'judo');
    expect(text(elements(judo, 'h2')[0]?.inner ?? '')).toBe('Road to LA 2028.');
    expect(text(judo)).toContain('you fall, you get back up, you adjust.');
  });
});

describe('home: contact and footer', () => {
  const contact = sectionOf(home, 'contact');

  test('states the open roles and leads with hiring, to LinkedIn', () => {
    expect(text(contact)).toContain('Open to lead & product builder roles');
    const cta = elements(elements(contact, 'h2')[0]?.inner ?? '', 'a')[0];
    expect(text(cta?.inner ?? '')).toBe("Hiring a product builder? Let's talk →");
    expect(cta?.attributes.href).toBe(content.profiles.linkedin);
  });

  test('offers short consulting second, with its three offers', () => {
    const consulting = contact.match(/<div class="alt">([\s\S]*?)<\/div>/)?.[1] ?? '';
    expect(text(elements(consulting, 'h3')[0]?.inner ?? '')).toBe('Short iOS & backend consulting');
    expect(elements(consulting, 'li').map((item) => text(item.inner))).toEqual([
      'Architecture audit, from app to API',
      'Swift 6 & SwiftUI migration',
      'MVP launch, from app to backend',
    ]);
    expect(links(consulting)).toEqual([['Ask about consulting →', content.profiles.linkedin]]);
    expect(contact.indexOf('class="alt"')).toBeGreaterThan(contact.indexOf('<h2>'));
  });

  test('lists LinkedIn, GitHub and Medium', () => {
    const list = home.match(/<div class="links mono">([\s\S]*?)<\/div>/)?.[1] ?? '';
    expect(links(list)).toEqual([
      ['LinkedIn ↗', content.profiles.linkedin],
      ['GitHub ↗', content.profiles.github],
      ['Medium ↗', content.profiles.medium],
    ]);
  });

  test('footer shows the copyright and the city on every page', () => {
    allPages.forEach((html) => {
      const footer = html.match(/<footer class="foot[^"]*">([\s\S]*?)<\/footer>/)?.[1] ?? '';
      expect(text(footer)).toBe('© 2026 Kevin BudainParis');
    });
  });
});

describe('project page', () => {
  test('has the project title as its only h1, with its number, meta line and lead', () => {
    expect(elements(sorare, 'h1').map((heading) => text(heading.inner))).toEqual(['Fantasy sports with officially licensed cards']);
    expect(text(sorare)).toContain('01 · Product · at Sorare · 2024 — 26');
    expect(text(sorare)).toContain(content.projects[0]?.lead ?? 'missing');
  });

  test('tells the challenge and what Kevin brought', () => {
    const body = sorare.match(/<div class="body">([\s\S]*?)<\/div>/)?.[1] ?? '';
    expect(elements(body, 'h2').map((heading) => text(heading.inner))).toEqual(['The challenge', 'What I brought']);
    expect(elements(body, 'li').map((item) => text(item.inner))).toEqual([
      'Migrated the app to Swift 6 and Swift Concurrency.',
      'Shared the code: one codebase for all three sports.',
      'The architecture kept the product from navigating the way it wanted: I rebuilt navigation from scratch, and that became swift-routing.',
      'Moved the architecture to DDD (domain-driven design).',
    ]);
  });

  test('shows results only when there are some', () => {
    expect(text(sorare)).not.toContain('Results');
    const projects = content.projects.map((project, index) => (index === 0 ? { ...project, results: ['Crash-free sessions up to 99.9%.'] } : project));
    const html = renderProjectEn({ ...content, projects }, 0);
    expect(text(html)).toContain('Results Crash-free sessions up to 99.9%.');
  });

  test('lists context, years, keywords and the related project', () => {
    const facts = elements(sorare.match(/<dl[^>]*>([\s\S]*?)<\/dl>/)?.[0] ?? '', 'dt').map((term) => text(term.inner));
    expect(facts).toEqual(['Context', 'Years', 'Keywords', 'Related']);
    expect(text(sorare)).toContain('Fantasy sports · Digital collectibles · Swift 6');
    expect(links(sorare.match(/<aside>([\s\S]*?)<\/aside>/)?.[1] ?? '')).toEqual([['swift-routing →', '../swift-routing/']]);
  });

  test('an open-source project lists its links', () => {
    expect(links(swiftRouting.match(/<aside>([\s\S]*?)<\/aside>/)?.[1] ?? '')).toEqual([
      ['GitHub ↗', 'https://github.com/lowki93/swift-routing'],
      ['The story ↗', content.profiles.medium],
      ['Fantasy sports with officially licensed cards →', '../sorare/'],
    ]);
  });

  test('ends with hiring first, consulting second', () => {
    const cta = sorare.match(/<section class="cta">([\s\S]*?)<\/section>/)?.[1] ?? '';
    expect(links(cta)).toEqual([
      ["Hiring someone who ships like this? Let's talk →", content.profiles.linkedin],
      ['Ask about consulting →', content.profiles.linkedin],
    ]);
    expect(text(cta)).toContain('Same problem on your app?');
  });

  test('links to the next project, and the last one back to the first', () => {
    const next = (html: string) => elements(html, 'a').find((link) => link.attributes.class === 'next w');
    expect(next(sorare)?.attributes.href).toBe('../aircall/');
    expect(text(next(sorare)?.inner ?? '')).toBe('Next projectThe business phone system, in the cloud →');
    expect(next(projectPages.at(-1) ?? '')?.attributes.href).toBe('../sorare/');
  });

  test('top bar and back link lead to the home page sections', () => {
    expect(links(elements(sorare, 'nav')[0]?.inner ?? '')).toEqual([
      ['Work', '../../#work'],
      ['About', '../../#about'],
      ['Contact', '../../#contact'],
    ]);
    expect(links(sorare)).toContainEqual(['← All work', '../../#work']);
    expect(elements(sorare, 'a').find((link) => link.attributes.class === 'mark')?.attributes.href).toBe('../../#top');
  });

  test('brand link of every project page returns to the home top, so the intro does not replay', () => {
    projectPages.forEach((html) => {
      const brand = elements(html, 'a').find((link) => link.attributes.class === 'mark')?.attributes.href ?? '';
      expect(brand).toMatch(/^(\.\.\/)+#top$/);
    });
  });

  test('has no intro curtain', () => {
    projectPages.forEach((html) => expect(html).not.toContain('class="intro"'));
  });

  test('throws for a project that does not exist', () => {
    expect(() => renderProjectEn(content, content.projects.length)).toThrow(RangeError);
  });
});

describe('links', () => {
  test('every external link opens in a new tab with noopener', () => {
    allPages.forEach((html) => {
      const external = elements(html, 'a').filter((link) => /^https?:/.test(link.attributes.href ?? ''));
      expect(external.length).toBeGreaterThan(1);
      external.forEach((link) => {
        expect(link.attributes.target).toBe('_blank');
        expect(link.attributes.rel).toBe('noopener noreferrer');
      });
    });
  });

  test('internal links have neither target nor rel and never start with a slash', () => {
    allPages.forEach((html) => {
      const internal = elements(html, 'a').filter((link) => !/^(https?:|mailto:)/.test(link.attributes.href ?? ''));
      expect(internal.length).toBeGreaterThan(3);
      internal.forEach((link) => {
        expect(link.attributes.target).toBeUndefined();
        expect(link.attributes.rel).toBeUndefined();
        expect(link.attributes.href).not.toMatch(/^\//);
      });
    });
  });

  test('every anchor on the home page points at an element of the page', () => {
    elements(home, 'a')
      .map((link) => link.attributes.href ?? '')
      .filter((href) => href.startsWith('#'))
      .forEach((href) => expect(home).toContain(`id="${href.slice(1)}"`));
  });

  test('every internal link of all 12 pages resolves to a built file and none starts with a slash', () => {
    const photo = { src: 'kevin.jpg', alt: 'Kevin Budain, smiling', width: 800, height: 1000 };
    const withPhoto = { fr: { ...site.fr, about: { ...site.fr.about, photo } }, en: { ...site.en, about: { ...site.en.about, photo } } };
    const pagesWithPhoto = pages(withPhoto);
    const built = new Set([...pagesWithPhoto.map((page) => page.path), 'styles.css', 'images/kevin.jpg']);
    expect(pagesWithPhoto).toHaveLength(12);
    pagesWithPhoto.forEach((page) => {
      const internal = elements(page.html, 'a').map((link) => link.attributes.href ?? '').filter((href) => !/^(https?:|mailto:)/.test(href));
      const stylesheet = voidElements(page.html, 'link').find((attributes) => attributes.rel === 'stylesheet')?.href ?? '';
      const sources = voidElements(page.html, 'img').map((attributes) => attributes.src ?? '');
      if (page.path.endsWith('index.html') && !page.path.includes('projects/')) expect(sources).toHaveLength(1);
      [...internal, stylesheet, ...sources].forEach((href) => {
        expect(href).not.toMatch(/^\//);
        const url = new URL(href, `https://site.test/${page.path}`);
        const path = url.pathname.endsWith('/') ? `${url.pathname.slice(1)}index.html` : url.pathname.slice(1);
        expect(built.has(path)).toBe(true);
        if (url.hash !== '') {
          const target = everyPage.find((candidate) => candidate.path === path);
          expect(target?.html).toContain(`id="${url.hash.slice(1)}"`);
        }
      });
    });
  });
});

describe('intro curtain', () => {
  test('stylesheet finishes the intro instantly when the page is opened on an anchor', () => {
    const css = readFileSync(join(import.meta.dir, 'styles.css'), 'utf8');
    expect(css).toMatch(
      /\.dj:has\(:target\)\s+\.intro,\s*\.dj:has\(:target\)\s+\.intro\s+\*\s*\{\s*animation-delay:\s*0s;\s*animation-duration:\s*0s/,
    );
    expect(css).not.toMatch(/:has\(:target\)[^{]*\.intro[^{]*\{[^}]*display:\s*none/);
  });

  test('stylesheet drops the hero reveal delays when the page is opened on an anchor', () => {
    const css = readFileSync(join(import.meta.dir, 'styles.css'), 'utf8');
    expect(css).toMatch(/\.dj:has\(:target\)\s+:is\(\.nm \.ln span,\s*\.rule,\s*\.role,\s*\.side\)\s*\{\s*animation-delay:\s*0s/);
  });
});

describe('relativePath', () => {
  test('goes up to the common folder and down to the target', () => {
    expect(relativePath('index.html', 'en/index.html')).toBe('en/');
    expect(relativePath('en/index.html', 'index.html')).toBe('../');
    expect(relativePath('projects/sorare/index.html', 'en/projects/sorare/index.html')).toBe('../../en/projects/sorare/');
    expect(relativePath('en/projects/sorare/index.html', 'projects/sorare/index.html')).toBe('../../../projects/sorare/');
    expect(relativePath('en/projects/sorare/index.html', 'en/index.html')).toBe('../../');
    expect(relativePath('en/index.html', 'en/index.html')).toBe('');
    expect(relativePath('en/projects/sorare/index.html', 'styles.css')).toBe('../../../styles.css');
    expect(relativePath('index.html', 'styles.css')).toBe('styles.css');
  });
});

describe('placeholders', () => {
  test('rendered text never contains a bracketed placeholder', () => {
    allPages.forEach((html) => expect(text(html)).not.toMatch(/\[[^\]]*\]/));
  });
});

describe('content as the single source', () => {
  test('changing a value in the content changes the rendered page', () => {
    const changed: Content = { ...content, hero: { ...content.hero, subline: 'A brand new subline.' } };
    expect(text(renderEn(changed))).toContain('A brand new subline.');
    expect(text(renderEn(changed))).not.toContain(content.hero.subline);
  });

  test('labels of the project page follow content', () => {
    const labels = { ...content.sections.project, challenge: 'Problem', did: 'Done', next: 'Then' };
    const html = renderProjectEn({ ...content, sections: { ...content.sections, project: labels } }, 0);
    expect(text(html)).toContain('Problem');
    expect(text(html)).toContain('Done');
    expect(text(html)).toContain('Then');
    expect(text(html)).not.toContain('The challenge');
  });

  test('escapes markup and quotes in text and attribute values', () => {
    const hostile: Content = {
      ...content,
      site: { title: 'A <b>"quoted"</b> title', description: 'x" onload="alert(1)' },
      hero: { ...content.hero, subline: '<img src=x onerror=alert(1)>', primary: { label: 'Go', href: '#a" onclick="b' } },
      writing: [{ date: 'Mar <2026>', title: '"Quotes" & <tags>', href: 'https://example.com/?a=1&b="2"' }],
      projects: content.projects.map((project) => ({ ...project, title: '<i>x</i>', challenge: '<img src=y>' })),
    };
    const html = renderEn(hostile);
    const page = renderProjectEn(hostile, 0);
    expect(html).not.toContain('<img');
    expect(page).not.toContain('<img');
    expect(page).not.toContain('<i>x</i>');
    expect(html).not.toContain('<b>"quoted');
    expect(html).not.toContain('onload="alert');
    expect(html).not.toContain('onclick="b');
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;');
    expect(html).toContain('href="https://example.com/?a=1&amp;b=&quot;2&quot;"');
    expect(text(html)).toContain('"Quotes" & <tags>');
  });
});

describe('missing optional content', () => {
  const withoutOptionals: Content = {
    ...content,
    hero: { ...content.hero, status: undefined, secondary: undefined },
    projects: content.projects.map((project) => ({ ...project, context: undefined, links: undefined, related: undefined, tags: [] })),
    about: { ...content.about, career: undefined },
    contact: { ...content.contact, cta: undefined, email: undefined, consulting: undefined },
  };
  const html = renderEn(withoutOptionals);
  const page = renderProjectEn(withoutOptionals, 0);

  test('omits the status badge, secondary hero link, career link and consulting', () => {
    expect(html).not.toContain('class="status');
    expect(links(html.match(/<section class="hero w">([\s\S]*?)<\/section>/)?.[1] ?? '')).toHaveLength(1);
    expect(text(html)).not.toContain('Full career on LinkedIn');
    expect(html).not.toContain('class="alt"');
    expect(page).not.toContain('class="sm"');
  });

  test('a project page keeps only the facts it has', () => {
    const facts = elements(page.match(/<dl[^>]*>([\s\S]*?)<\/dl>/)?.[0] ?? '', 'dt').map((term) => text(term.inner));
    expect(facts).toEqual(['Years']);
    expect(text(page)).not.toContain('· at Sorare');
  });

  test('contact falls back to LinkedIn when there is no call to action, on every page', () => {
    const cta = elements(elements(sectionOf(html, 'contact'), 'h2')[0]?.inner ?? '', 'a')[0];
    expect(text(cta?.inner ?? '')).toBe("Let's talk on LinkedIn →");
    expect(cta?.attributes.href).toBe(content.profiles.linkedin);
    expect(links(page.match(/<section class="cta">([\s\S]*?)<\/section>/)?.[1] ?? '')[0]?.[1]).toBe(content.profiles.linkedin);
    expect(html).not.toContain('mailto:');
  });

  test('never renders a bracketed placeholder or an empty link', () => {
    [html, page].forEach((output) => {
      expect(text(output)).not.toMatch(/\[[^\]]*\]/);
      elements(output, 'a').forEach((link) => expect(text(link.inner)).not.toBe(''));
    });
  });

  test('shows the email as a link when one is provided', () => {
    const withEmail = renderEn({ ...content, contact: { ...content.contact, email: 'hello@example.com' } });
    expect(elements(sectionOf(withEmail, 'contact'), 'a').map((link) => link.attributes.href)).toContain('mailto:hello@example.com');
  });

  test('a single project links to no next project', () => {
    const single = renderProjectEn({ ...content, projects: content.projects.slice(0, 1) }, 0);
    expect(single).not.toContain('class="next');
  });
});

describe('all page copy comes from content', () => {
  const edited: Content = {
    ...content,
    hero: { ...content.hero, name: 'Ada Lovelace', initials: 'AL', place: 'London', brandHint: 'to the top' },
    sections: {
      ...content.sections,
      work: { title: 'Things', nav: 'Things nav', count: '{count} items' },
      about: { title: 'Me', nav: 'Me nav' },
      writing: { source: 'Dev.to' },
      contact: { nav: 'Hi nav', fallbackCtaLabel: 'Ping me' },
    },
    contact: { ...content.contact, cta: undefined },
  };
  const html = renderEn(edited);

  test('section titles, counts and nav labels follow content', () => {
    expect(text(elements(sectionOf(html, 'work'), 'h2')[0]?.inner ?? '')).toBe('Things');
    expect(text(sectionOf(html, 'work'))).toContain('5 items');
    expect(text(elements(sectionOf(html, 'about'), 'h2')[0]?.inner ?? '')).toBe('Me');
    expect(links(elements(html, 'nav')[0]?.inner ?? '').map(([label]) => label)).toEqual(['Things nav', 'Me nav', 'Hi nav']);
  });

  test('article source and fallback call to action follow content', () => {
    expect(text(sectionOf(html, 'about'))).toContain('Dev.to · Mar 2026');
    expect(text(elements(sectionOf(html, 'contact'), 'h2')[0]?.inner ?? '')).toBe('Ping me');
  });

  test('brand name, initials and place come from explicit fields', () => {
    expect(text(elements(html, 'header')[0]?.inner ?? '')).toContain('AL');
    expect(text(elements(html, 'header')[0]?.inner ?? '')).toContain('Ada Lovelace');
    expect(html).toContain('<span>London</span>');
  });
});

describe('brand link accessible name', () => {
  const mark = (html: string) => elements(html, 'a').find((link) => link.attributes.class === 'mark');

  test('carries an aria-label so it stays named when its text is hidden by CSS', () => {
    expect(mark(home)?.attributes['aria-label']).toBe('Kevin Budain, home');
    expect(mark(sorare)?.attributes['aria-label']).toBe('Kevin Budain, home');
  });

  test('escapes the label', () => {
    const html = renderEn({ ...content, hero: { ...content.hero, name: 'A "B" <C>' } });
    expect(html).toContain('aria-label="A &quot;B&quot; &lt;C&gt;, home"');
  });
});

describe('visitor-facing strings come from content', () => {
  const other = {
    ...content,
    sections: { ...content.sections, nav: { label: 'Principal' }, work: { ...content.sections.work, count: '{count} réalisations' } },
  } as unknown as Content;

  test('the nav landmark name is the content value', () => {
    const navs = [renderEn(other), renderProjectEn(other, 0)].map((html) => elements(html, 'nav')[0]?.attributes['aria-label']);
    expect(navs).toEqual(['Principal', 'Principal']);
    expect(elements(home, 'nav')[0]?.attributes['aria-label']).toBe('Main');
  });

  test('the project count is composed by the content template, not by render', () => {
    expect(text(sectionOf(renderEn(other), 'work'))).toContain('5 réalisations');
    expect(text(sectionOf(home, 'work'))).toContain('5 projects');
  });
});

describe('language of each page', () => {
  test('root pages are French documents, /en/ pages English ones', () => {
    [frenchHome, ...frenchProjects].forEach((html) => expect(html).toContain('<html lang="fr">'));
    allPages.forEach((html) => expect(html).toContain('<html lang="en">'));
  });

  test('the French home page speaks French', () => {
    expect(text(frenchHome)).toContain('Vous recrutez ? Parlons-en');
    expect(links(elements(frenchHome, 'nav')[0]?.inner ?? '').map(([label]) => label)).toEqual([
      site.fr.sections.work.nav,
      site.fr.sections.about.nav,
      site.fr.sections.contact.nav,
    ]);
    expect(elements(frenchHome, 'nav')[0]?.attributes['aria-label']).toBe(site.fr.sections.nav.label);
  });

  test('French project pages use French copy', () => {
    expect(text(elements(frenchSorare, 'h1')[0]?.inner ?? '')).toBe(site.fr.projects[0]?.title ?? '');
    expect(links(frenchSorare)).toContainEqual([site.fr.sections.project.back, '../../#work']);
  });
});

describe('language switch', () => {
  const switches = (html: string) => elements(html, 'a').filter((link) => (link.attributes.class ?? '').split(' ').includes('lang'));
  const all: readonly (readonly [Lang, string, string])[] = [
    ['fr', 'index.html', frenchHome],
    ...frenchProjects.map((html, index) => ['fr', `projects/${site.fr.projects[index]?.slug}/index.html`, html] as const),
    ['en', 'en/index.html', home],
    ...projectPages.map((html, index) => ['en', `en/projects/${site.en.projects[index]?.slug}/index.html`, html] as const),
  ];

  test('French pages show EN labelled "English version", English pages FR labelled "Version française"', () => {
    all.forEach(([lang, , html]) => {
      const [link, ...rest] = switches(html);
      expect(rest).toHaveLength(0);
      const target = lang === 'fr' ? 'en' : 'fr';
      expect(link?.attributes.class).toBe('lang mono');
      expect(text(link?.inner ?? '')).toBe(site[target].language.short);
      expect(link?.attributes['aria-label']).toBe(`${site[target].language.short}, ${site[target].language.name}`);
      expect(link?.attributes.hreflang).toBe(target);
      expect(link?.attributes.lang).toBe(target);
    });
    expect(text(switches(frenchHome)[0]?.inner ?? '')).toBe('EN');
    expect(switches(frenchHome)[0]?.attributes['aria-label']).toBe('EN, English version');
    expect(text(switches(home)[0]?.inner ?? '')).toBe('FR');
    expect(switches(home)[0]?.attributes['aria-label']).toBe('FR, Version française');
  });

  test('sits after the nav, in the same wrapper', () => {
    all.forEach(([, , html]) => expect(html).toMatch(/<div class="tr"><nav [^>]*>[\s\S]*?<\/nav><a class="lang mono"/));
  });

  test('its href resolves to the same page in the other language', () => {
    all.forEach(([lang, path, html]) => {
      const href = switches(html)[0]?.attributes.href ?? '';
      expect(href.endsWith('#top')).toBe(true);
      const url = new URL(href, `https://site.test/${path}`);
      const resolved = `${url.pathname.slice(1)}index.html`;
      const twin = lang === 'fr' ? `en/${path}` : path.replace(/^en\//, '');
      expect(resolved).toBe(twin);
    });
  });
});

describe('alternates and canonical on French pages', () => {
  const alternates = (html: string) =>
    Object.fromEntries(voidElements(html, 'link').filter((attributes) => attributes.rel === 'alternate').map((attributes) => [attributes.hreflang, attributes.href]));

  test('French pages are canonical at the root with fr, en and x-default alternates', () => {
    expect(canonical(frenchHome)).toBe('https://kevinbudain.fr/');
    expect(meta(frenchHome, 'property', 'og:url')).toBe('https://kevinbudain.fr/');
    expect(canonical(frenchSorare)).toBe('https://kevinbudain.fr/projects/sorare/');
    expect(alternates(frenchSorare)).toEqual({
      fr: 'https://kevinbudain.fr/projects/sorare/',
      en: 'https://kevinbudain.fr/en/projects/sorare/',
      'x-default': 'https://kevinbudain.fr/projects/sorare/',
    });
    expect(structuredData(frenchSorare).url).toBe('https://kevinbudain.fr/projects/sorare/');
  });

  test('English pages carry the same alternates, x-default pointing at French', () => {
    expect(alternates(home)).toEqual({
      fr: 'https://kevinbudain.fr/',
      en: 'https://kevinbudain.fr/en/',
      'x-default': 'https://kevinbudain.fr/',
    });
  });

  test('without a site URL there is no alternate', () => {
    const withoutUrl = { fr: { ...site.fr, site: { title: 'T', description: 'D' } }, en: { ...site.en, site: { title: 'T', description: 'D' } } };
    [render(withoutUrl, 'fr'), renderProject(withoutUrl, 'en', 0)].forEach((html) => {
      expect(voidElements(html, 'link').filter((attributes) => attributes.rel === 'alternate')).toHaveLength(0);
    });
  });
});

describe('article titles', () => {
  test('are marked as English on French pages and left plain on English ones', () => {
    const articles = elements(sectionOf(frenchHome, 'about'), 'span').filter((span) => span.attributes.lang === 'en');
    expect(articles.map((span) => text(span.inner))).toEqual(site.fr.writing.map((article) => article.title));
    expect(elements(sectionOf(home, 'about'), 'span').filter((span) => span.attributes.lang !== undefined)).toHaveLength(0);
  });
});

describe('project rows on touch screens', () => {
  test('do not sweep a colour fill while scrolling', () => {
    const css = readFileSync(join(import.meta.dir, 'styles.css'), 'utf8');
    expect(css).not.toContain('fillrow');
    expect(css).not.toContain('@media (hover:none)');
  });

  test('do not flash the browser tap highlight on links', () => {
    const css = readFileSync(join(import.meta.dir, 'styles.css'), 'utf8');
    expect(css).toMatch(/(^|\n)a\{[^}]*-webkit-tap-highlight-color:transparent/);
  });

  test('fill a pressed row amber at once, like hover', () => {
    const css = readFileSync(join(import.meta.dir, 'styles.css'), 'utf8');
    expect(css).toContain('.pj:hover,.pj:focus-visible,.pj:active{background-size:100% 100%;color:#141210}');
    expect(css).toContain('.pj:active,.pj:active .n{transition:none}');
    expect(css).toContain('.next:is(:hover,:active) b{color:#ffb340}');
  });
});

describe('project title transition', () => {
  const transitionClasses = (html: string) => [...html.matchAll(/class="([^"]*)"/g)].flatMap((match) => (match[1] ?? '').split(/\s+/)).filter((name) => name.startsWith('vt-'));
  const slugs = content.projects.map((project) => project.slug);
  const css = readFileSync(join(import.meta.dir, 'styles.css'), 'utf8');

  test.each([
    ['french', frenchHome],
    ['english', home],
  ])('%s home gives each project row title its own vt class', (_name, html) => {
    const rows = elements(sectionOf(html, 'work'), 'a').filter((row) => row.attributes.class?.startsWith('pj'));
    expect(rows.map((row) => elements(row.inner, 'h3')[0]?.attributes.class)).toEqual(slugs.map((slug) => `vt-${slug}`));
    const classes = transitionClasses(html);
    expect(new Set(classes).size).toBe(classes.length);
  });

  test('project page names only its own h1; the next project title gets a hover-only vn class', () => {
    const own = content.projects[0]?.slug;
    const next = content.projects[1]?.slug;
    expect(elements(sorare, 'h1')[0]?.attributes.class).toBe(`vt-${own}`);
    const link = elements(sorare, 'a').find((anchor) => anchor.attributes.class?.startsWith('next'));
    expect(elements(link?.inner ?? '', 'span').find((span) => span.attributes.class === `vn-${next}`)?.inner).toBe(content.projects[1]?.title);
    expect(transitionClasses(sorare)).toEqual([`vt-${own}`]);
  });

  test('transitionStyles holds one view-transition-name rule per slug', () => {
    expect(transitionStyles(['sorare', 'swift-routing'])).toBe(
      '.vt-sorare,.next:is(:hover,:focus-visible,:active) .vn-sorare{view-transition-name:pj-sorare}\n' +
        '.vt-swift-routing,.next:is(:hover,:focus-visible,:active) .vn-swift-routing{view-transition-name:pj-swift-routing}\n',
    );
    expect(transitionStyles([])).toBe('');
  });

  test('served stylesheet is the source plus one view-transition-name rule per project, with the opt-in and reduced-motion off switch', () => {
    const served = servedStylesheet(css, slugs);
    expect(served).toContain('@view-transition{navigation:auto}');
    const reduced = served.match(/@media \(prefers-reduced-motion:reduce\)\{([\s\S]*?)\n\}/)?.[1] ?? '';
    expect(reduced).toContain('@view-transition{navigation:none}');
    expect(served.startsWith(css)).toBe(true);
    for (const slug of slugs) expect(served.split(`view-transition-name:pj-${slug}}`).length - 1).toBe(1);
    expect(served.match(/view-transition-name:pj-/g)?.length).toBe(slugs.length);
  });

  test('the next project title and its arrow share a flex row, so the arrow stays on the last line of a wrapped title', () => {
    expect(css).toMatch(/\.next b\{[^}]*display:flex;align-items:flex-end;justify-content:flex-end;gap:\.25em/);
  });

  test('morphing titles hug their text, so old and new snapshot boxes have matching shapes', () => {
    expect(css).toMatch(/\.ph h1\{[^}]*width:fit-content/);
    expect(css).toMatch(/\.pj h3\{[^}]*width:fit-content/);
  });

  test('the sticky header and the intro curtain get their own groups so they paint above the titles', () => {
    const served = servedStylesheet(css, slugs);
    expect(served).toMatch(/\.top\{view-transition-name:top\}/);
    expect(served).toMatch(/\.intro\{view-transition-name:intro\}/);
    expect(served).toMatch(/::view-transition-new\(intro\)\{animation:none\}/);
    expect(served).toMatch(/::view-transition-group\(top\)\{z-index:1\}/);
    expect(served).toMatch(/::view-transition-group\(intro\)\{z-index:2\}/);
  });

  test('leaving a project page for a home section other than the list does not morph the title', () => {
    expect(css).toContain(
      'body:has(a[href^="../../#"]:not([href$="#work"]):is(:hover,:focus-visible,:active)) .ph h1{view-transition-name:none}',
    );
    const links = elements(sorare, 'a').map((anchor) => anchor.attributes.href ?? '');
    const homeLinks = links.filter((href) => href.startsWith('../../#'));
    expect(homeLinks.filter((href) => !href.endsWith('#work')).length).toBeGreaterThan(0);
    expect(homeLinks.filter((href) => href.endsWith('#work')).length).toBeGreaterThan(0);
  });
});
