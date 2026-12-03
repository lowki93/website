import { describe, expect, test } from 'bun:test';
import { content } from './content.ts';
import type { Content } from './content.ts';
import { render } from './render.ts';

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
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

const sectionOf = (html: string, id: string) => {
  const match = html.match(new RegExp(`<section[^>]*id="${id}"[^>]*>([\\s\\S]*?)</section>`));
  return match?.[1] ?? '';
};

const meta = (html: string, key: 'name' | 'property', value: string) =>
  voidElements(html, 'meta').find((attributes) => attributes[key] === value)?.content;

const page = render(content);

describe('document head', () => {
  test('is an English document titled for a product builder and iOS tech lead', () => {
    expect(page).toContain('<html lang="en">');
    expect(text(elements(page, 'title')[0]?.inner ?? '')).toBe('Kevin Budain — Product Builder & iOS Tech Lead');
  });

  test('describes Kevin for search engines and link previews', () => {
    expect(meta(page, 'name', 'description')).toContain('product builder');
    expect(meta(page, 'property', 'og:title')).toBe('Kevin Budain — Product Builder &amp; iOS Tech Lead');
    expect(meta(page, 'property', 'og:description')).toContain('product builder');
    expect(meta(page, 'property', 'og:type')).toBe('website');
    expect(meta(page, 'name', 'twitter:card')).toBe('summary');
  });

  test('declares kevinbudain.fr as the canonical URL', () => {
    const canonical = voidElements(page, 'link').find((attributes) => attributes.rel === 'canonical');
    expect(canonical?.href).toBe('https://kevinbudain.fr/');
    expect(meta(page, 'property', 'og:url')).toBe('https://kevinbudain.fr/');
  });

  test('forbids scripts and third-party origins through a content security policy', () => {
    const policy = meta(page, 'http-equiv' as 'name', 'Content-Security-Policy') ?? '';
    expect(policy).toContain("script-src 'none'");
    expect(policy).not.toMatch(/https?:/);
  });

  test('links the stylesheet by a relative path', () => {
    const stylesheet = voidElements(page, 'link').find((attributes) => attributes.rel === 'stylesheet');
    expect(stylesheet?.href).toBe('styles.css');
  });

  test('ships no script element and no style attribute', () => {
    expect(page).not.toMatch(/<script/i);
    expect(page).not.toMatch(/\sstyle=/i);
  });
});

describe('hero and navigation', () => {
  test('has exactly one h1 reading "Product builder." with the eyebrow and subline', () => {
    const headings = elements(page, 'h1');
    expect(headings).toHaveLength(1);
    expect(text(headings[0]?.inner ?? '')).toBe('Product builder.');
    expect(text(page)).toContain('Kevin Budain · Paris');
    expect(text(page)).toContain(content.hero.subline);
  });

  test('primary button scrolls to the projects and secondary opens GitHub', () => {
    const links = elements(page, 'a');
    const primary = links.find((link) => text(link.inner).startsWith('See my projects'));
    const secondary = links.find((link) => text(link.inner) === 'GitHub ↗' && link.attributes.href === 'https://github.com/lowki93');
    expect(primary?.attributes.href).toBe('#projects');
    expect(secondary).toBeDefined();
  });

  test('top bar lists Projects, About, Writing and Contact anchors', () => {
    const nav = elements(page, 'nav')[0]?.inner ?? '';
    const links = elements(nav, 'a').map((link) => [text(link.inner), link.attributes.href]);
    expect(links).toEqual([
      ['01Projects', '#projects'],
      ['02About', '#about'],
      ['03Writing', '#writing'],
      ['04Contact', '#contact'],
    ]);
  });

  test('hides decorative elements from assistive technology', () => {
    expect(page).toMatch(/<div class="intro" aria-hidden="true">/);
    expect(page).toMatch(/<svg class="stamp"[^>]*aria-hidden="true"/);
  });
});

describe('sections', () => {
  test('appear in the order hero, projects, about, writing, judo, contact, footer', () => {
    const order = ['class="hero w"', 'id="projects"', 'id="about"', 'id="writing"', 'id="judo"', 'id="contact"', 'class="foot'].map((marker) =>
      page.indexOf(marker),
    );
    expect(order.every((position) => position >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((first, second) => first - second));
  });

  test('has no timeline or stats markup', () => {
    expect(page).not.toMatch(/timeline|stats/i);
  });

  test('goes from h1 to h2 to h3 without skipping a level', () => {
    const levels = [...page.matchAll(/<h([1-6])[\s>]/g)].map((match) => Number(match[1]));
    expect(levels[0]).toBe(1);
    levels.slice(1).forEach((level, index) => expect(level - (levels[index] ?? 0)).toBeLessThanOrEqual(1));
  });
});

describe('projects', () => {
  const projects = elements(sectionOf(page, 'projects'), 'article');

  test('lists five numbered projects in the approved order', () => {
    expect(projects.map((project) => text(elements(project.inner, 'h3')[0]?.inner ?? ''))).toEqual([
      'swift-routing',
      'Harness',
      'Fantasy sports, with cards you own',
      'A phone in your pocket',
      'Voice, done right',
    ]);
    expect(projects.map((project) => text(elements(project.inner, 'span')[0]?.inner ?? ''))).toEqual(['01', '02', '03', '04', '05']);
  });

  test('shows kind, context and years in the meta line', () => {
    expect(text(projects[0]?.inner ?? '')).toContain('Open source · 2025 — now');
    expect(text(projects[2]?.inner ?? '')).toContain('Product · at Sorare · 2024 — 26');
  });

  test('shows the description and tags of a project', () => {
    const sorare = projects[2]?.inner ?? '';
    expect(text(sorare)).toContain('rewrote its navigation.');
    expect(elements(sorare, 'span').filter((span) => span.attributes.class === 'tg').map((tag) => tag.inner)).toEqual([
      'Fantasy sports',
      'NFT cards',
      'Swift 6',
    ]);
  });

  test('swift-routing links to its repository and its story on the Medium profile', () => {
    const links = elements(projects[0]?.inner ?? '', 'a').map((link) => [text(link.inner), link.attributes.href]);
    expect(links).toEqual([
      ['GitHub ↗', 'https://github.com/lowki93/swift-routing'],
      ['The story ↗', 'https://medium.com/@budainkevin'],
    ]);
  });

  test('Harness links to its repository', () => {
    const links = elements(projects[1]?.inner ?? '', 'a').map((link) => link.attributes.href);
    expect(links).toEqual(['https://github.com/lowki93/Harness']);
  });

  test('a project without links shows no link row', () => {
    expect(elements(projects[2]?.inner ?? '', 'a')).toHaveLength(0);
  });
});

describe('about, writing and judo', () => {
  test('about holds the two-part statement and the career link', () => {
    const about = sectionOf(page, 'about');
    expect(text(elements(about, 'blockquote')[0]?.inner ?? '')).toBe(
      'I start with the person holding the phone. Then I build what lets a team ship for them.',
    );
    expect(about).toContain('<em>Then</em>');
    expect(elements(about, 'a').map((link) => [text(link.inner), link.attributes.href])).toEqual([
      ['Full career on LinkedIn ↗', 'https://www.linkedin.com/in/kevin-budain/'],
    ]);
  });

  test('writing lists both articles linking to the Medium profile', () => {
    const articles = elements(sectionOf(page, 'writing'), 'a');
    expect(articles.map((article) => text(elements(article.inner, 'h3')[0]?.inner ?? ''))).toEqual([
      'Stop Fighting SwiftUI Navigation: A Type-Safe Approach with swift-routing',
      'Two-Way Navigation in SwiftUI: The RouteContext Pattern',
    ]);
    expect(articles.map((article) => article.attributes.href)).toEqual(['https://medium.com/@budainkevin', 'https://medium.com/@budainkevin']);
    expect(text(articles[0]?.inner ?? '')).toContain('Medium · Mar 2026');
  });

  test('an article with its own address links there instead of the Medium profile', () => {
    const withAddress: Content = {
      ...content,
      writing: [{ date: 'Mar 2026', title: 'Own address', href: 'https://medium.com/@budainkevin/own-address' }],
    };
    const href = elements(sectionOf(render(withAddress), 'writing'), 'a')[0]?.attributes.href;
    expect(href).toBe('https://medium.com/@budainkevin/own-address');
  });

  test('judo reads "Road to LA 2028." and hides the decorative outline in both variants', () => {
    const judo = sectionOf(page, 'judo');
    expect(text(elements(judo, 'h2')[0]?.inner ?? '')).toBe('Road to LA 2028.');
    expect(text(judo)).toContain('fall, get up, fix it properly.');
    const outline = judo.match(/<span class="yr" aria-hidden="true">([\s\S]*?)<\/span><\/span>/)?.[1] ?? '';
    expect(outline).toContain('<span class="yr-d">LA 2028');
    expect(outline).toContain('<span class="yr-m">LA28');
  });
});

describe('contact and footer', () => {
  const contact = sectionOf(page, 'contact');

  test('states the open roles and leads with a call to action to LinkedIn', () => {
    expect(text(contact)).toContain('Open to Tech Lead & Head of Mobile roles');
    const cta = elements(elements(contact, 'h2')[0]?.inner ?? '', 'a')[0];
    expect(text(cta?.inner ?? '')).toBe('Got a product to build? →');
    expect(cta?.attributes.href).toBe('https://www.linkedin.com/in/kevin-budain/');
  });

  test('lists LinkedIn, GitHub and Medium', () => {
    const list = page.match(/<div class="links mono">([\s\S]*?)<\/div>/)?.[1] ?? '';
    expect(elements(list, 'a').map((link) => [text(link.inner), link.attributes.href])).toEqual([
      ['LinkedIn ↗', 'https://www.linkedin.com/in/kevin-budain/'],
      ['GitHub ↗', 'https://github.com/lowki93'],
      ['Medium ↗', 'https://medium.com/@budainkevin'],
    ]);
  });

  test('footer shows the copyright and the city', () => {
    const footer = page.match(/<footer class="foot[^"]*">([\s\S]*?)<\/footer>/)?.[1] ?? '';
    expect(text(footer)).toBe('© 2026 Kevin BudainParis');
  });
});

describe('links', () => {
  const links = elements(page, 'a');

  test('every external link opens in a new tab with noopener', () => {
    const external = links.filter((link) => /^https?:/.test(link.attributes.href ?? ''));
    expect(external.length).toBeGreaterThan(8);
    external.forEach((link) => {
      expect(link.attributes.target).toBe('_blank');
      expect(link.attributes.rel).toBe('noopener noreferrer');
    });
  });

  test('internal anchors have neither target nor rel', () => {
    const internal = links.filter((link) => (link.attributes.href ?? '').startsWith('#'));
    expect(internal.length).toBeGreaterThan(4);
    internal.forEach((link) => {
      expect(link.attributes.target).toBeUndefined();
      expect(link.attributes.rel).toBeUndefined();
    });
  });

  test('every internal anchor points at an element of the page', () => {
    const internal = links.map((link) => link.attributes.href ?? '').filter((href) => href.startsWith('#'));
    internal.forEach((href) => expect(page).toContain(`id="${href.slice(1)}"`));
  });
});

describe('placeholders', () => {
  test('rendered text never contains a bracketed placeholder', () => {
    expect(text(page)).not.toMatch(/\[[^\]]*\]/);
  });
});

describe('content as the single source', () => {
  test('changing a value in the content changes the rendered page', () => {
    const changed: Content = { ...content, hero: { ...content.hero, subline: 'A brand new subline.' } };
    expect(text(render(changed))).toContain('A brand new subline.');
    expect(text(render(changed))).not.toContain(content.hero.subline);
  });

  test('escapes markup and quotes in text and attribute values', () => {
    const hostile: Content = {
      ...content,
      site: { title: 'A <b>"quoted"</b> title', description: 'x" onload="alert(1)' },
      hero: { ...content.hero, subline: '<img src=x onerror=alert(1)>', primary: { label: 'Go', href: '#a" onclick="b' } },
      writing: [{ date: 'Mar <2026>', title: '"Quotes" & <tags>', href: 'https://example.com/?a=1&b="2"' }],
    };
    const html = render(hostile);
    expect(html).not.toContain('<img');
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
    hero: { ...content.hero, secondary: undefined },
    projects: content.projects.map((project) => ({ ...project, context: undefined, links: undefined, tags: [] })),
    about: { ...content.about, career: undefined },
    contact: { ...content.contact, cta: undefined, email: undefined },
  };
  const html = render(withoutOptionals);

  test('omits the secondary hero link, project links, tags, context and career link', () => {
    expect(elements(sectionOf(html, 'about'), 'a')).toHaveLength(0);
    expect(html).not.toContain('side-secondary');
    expect(html).not.toContain('class="pl');
    expect(html).not.toContain('class="tgs"');
    expect(text(html)).not.toContain('· at Sorare');
  });

  test('contact falls back to LinkedIn when there is no call to action and shows no email', () => {
    const cta = elements(elements(sectionOf(html, 'contact'), 'h2')[0]?.inner ?? '', 'a')[0];
    expect(cta?.attributes.href).toBe('https://www.linkedin.com/in/kevin-budain/');
    expect(html).not.toContain('mailto:');
  });

  test('never renders a bracketed placeholder or an empty link', () => {
    expect(text(html)).not.toMatch(/\[[^\]]*\]/);
    elements(html, 'a').forEach((link) => expect(text(link.inner)).not.toBe(''));
  });

  test('shows the email as a link when one is provided', () => {
    const withEmail = render({ ...content, contact: { ...content.contact, email: 'hello@example.com' } });
    expect(elements(sectionOf(withEmail, 'contact'), 'a').map((link) => link.attributes.href)).toContain('mailto:hello@example.com');
  });
});

describe('all page copy comes from content', () => {
  const edited: Content = {
    ...content,
    hero: { ...content.hero, name: 'Ada Lovelace', initials: 'AL', place: 'London', brandHint: 'to the top' },
    sections: {
      projects: { title: 'Work', nav: 'Work nav' },
      about: { title: 'Me', nav: 'Me nav' },
      writing: { title: 'Posts', nav: 'Posts nav', source: 'Dev.to', readLabel: 'Open' },
      contact: { nav: 'Hi nav', fallbackCtaLabel: 'Ping me' },
    },
    contact: { ...content.contact, cta: undefined },
  };
  const html = render(edited);

  test('section titles follow content', () => {
    expect(text(elements(sectionOf(html, 'projects'), 'h2')[0]?.inner ?? '')).toBe('Work');
    expect(text(elements(sectionOf(html, 'about'), 'h2')[0]?.inner ?? '')).toBe('Me');
    expect(text(elements(sectionOf(html, 'writing'), 'h2')[0]?.inner ?? '')).toBe('Posts');
  });

  test('nav labels follow content', () => {
    const nav = elements(html, 'nav')[0]?.inner ?? '';
    expect(elements(nav, 'a').map((link) => text(link.inner))).toEqual(['01Work nav', '02Me nav', '03Posts nav', '04Hi nav']);
  });

  test('article source and read label follow content', () => {
    const writing = sectionOf(html, 'writing');
    expect(text(writing)).toContain('Dev.to · Mar 2026');
    expect(text(writing)).toContain('Open');
    expect(text(writing)).not.toContain('Read ↗');
  });

  test('fallback call to action label follows content', () => {
    const cta = elements(elements(sectionOf(html, 'contact'), 'h2')[0]?.inner ?? '', 'a')[0];
    expect(text(cta?.inner ?? '')).toBe('Ping me');
  });

  test('brand name, initials and place come from explicit fields', () => {
    expect(text(elements(html, 'header')[0]?.inner ?? '')).toContain('AL');
    expect(text(elements(html, 'header')[0]?.inner ?? '')).toContain('Ada Lovelace');
    expect(text(html)).toContain('Ada Lovelace · London');
    expect(html).toContain('<span>London</span>');
  });
});

describe('brand link accessible name', () => {
  const mark = (html: string) => elements(html, 'a').find((link) => link.attributes.class === 'mark');

  test('carries an aria-label so it stays named when its text is hidden by CSS', () => {
    expect(mark(page)?.attributes['aria-label']).toBe('Kevin Budain, back to top');
  });

  test('escapes the label', () => {
    const html = render({ ...content, hero: { ...content.hero, name: 'A "B" <C>' } });
    expect(html).toContain('aria-label="A &quot;B&quot; &lt;C&gt;, back to top"');
  });
});
