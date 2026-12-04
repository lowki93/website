import { describe, expect, test } from 'bun:test';
import { content, site } from './content.ts';
import { llmsTxt, robotsTxt, sitePaths, sitemapXml } from './seo.ts';

describe('robotsTxt', () => {
  test('allows everything and points at the sitemap', () => {
    expect(robotsTxt('https://kevinbudain.fr/')).toBe('User-agent: *\nAllow: /\nSitemap: https://kevinbudain.fr/sitemap.xml\n');
  });

  test('is not produced without a site URL', () => {
    expect(robotsTxt(undefined)).toBeUndefined();
  });
});

describe('sitemapXml', () => {
  test('lists the home page by default', () => {
    expect(sitemapXml('https://kevinbudain.fr/')).toBe(
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        '  <url><loc>https://kevinbudain.fr/</loc></url>\n' +
        '</urlset>\n',
    );
  });

  test('lists the 12 pages of both languages', () => {
    const xml = sitemapXml('https://kevinbudain.fr/', sitePaths(site)) ?? '';
    expect([...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1])).toEqual([
      'https://kevinbudain.fr/',
      'https://kevinbudain.fr/projects/sorare/',
      'https://kevinbudain.fr/projects/aircall/',
      'https://kevinbudain.fr/projects/async/',
      'https://kevinbudain.fr/projects/swift-routing/',
      'https://kevinbudain.fr/projects/harness/',
      'https://kevinbudain.fr/en/',
      'https://kevinbudain.fr/en/projects/sorare/',
      'https://kevinbudain.fr/en/projects/aircall/',
      'https://kevinbudain.fr/en/projects/async/',
      'https://kevinbudain.fr/en/projects/swift-routing/',
      'https://kevinbudain.fr/en/projects/harness/',
    ]);
  });

  test('escapes XML special characters in the URL', () => {
    expect(sitemapXml('https://example.com/?a=1&b=2')).toContain('<loc>https://example.com/?a=1&amp;b=2</loc>');
  });

  test('is not produced without a site URL', () => {
    expect(sitemapXml(undefined)).toBeUndefined();
  });
});

describe('llmsTxt', () => {
  const llms = llmsTxt(content, 'fr') ?? '';

  test('opens with the name and the site description', () => {
    expect(llms.startsWith(`# Kevin Budain\n\n> ${content.site.description}\n`)).toBe(true);
  });

  test('links every English project page under /en/ with its description', () => {
    content.projects.forEach((project) =>
      expect(llms).toContain(`- [${project.title}](https://kevinbudain.fr/en/projects/${project.slug}/): ${project.seo.description}`),
    );
  });

  test('French text links the root pages and points at the English llms.txt', () => {
    const french = llmsTxt(site.fr, 'en') ?? '';
    site.fr.projects.forEach((project) => expect(french).toContain(`(https://kevinbudain.fr/projects/${project.slug}/)`));
    expect(french).not.toContain('/en/projects/');
    expect(french).toContain('- [English version](https://kevinbudain.fr/en/llms.txt)');
  });

  test('English text points at the root French llms.txt', () => {
    expect(llms).toContain(`- [${content.llms.otherLanguage}](https://kevinbudain.fr/llms.txt)`);
  });

  test('states the open roles, the consulting offers and the profiles', () => {
    expect(llms).toContain('- Open to lead & product builder roles');
    expect(llms).toContain('- Short iOS & backend consulting: Architecture audit, from app to API, Swift 6 & SwiftUI migration, MVP launch, from app to backend');
    expect(llms).toContain(`- [LinkedIn](${content.profiles.linkedin})`);
  });

  test('section headings come from content', () => {
    const other = { ...content, llms: { ...content.llms, projects: 'Réalisations', contact: 'Me joindre' } };
    const text = llmsTxt(other, 'fr') ?? '';
    expect(text).toContain('\n## Réalisations\n');
    expect(text).toContain('\n## Me joindre\n');
    expect(text).not.toContain('## Projects');
    expect(llms).toContain('\n## Projects\n');
    expect(llms).toContain('\n## Contact\n');
  });

  test('is not produced without a site URL', () => {
    expect(llmsTxt({ ...content, site: { title: 'T', description: 'D' } }, 'fr')).toBeUndefined();
  });
});
