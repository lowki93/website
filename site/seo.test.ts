import { describe, expect, test } from 'bun:test';
import { robotsTxt, sitemapXml } from './seo.ts';

describe('robotsTxt', () => {
  test('allows everything and points at the sitemap', () => {
    expect(robotsTxt('https://kevinbudain.fr/')).toBe(
      'User-agent: *\nAllow: /\nSitemap: https://kevinbudain.fr/sitemap.xml\n',
    );
  });

  test('is not produced without a site URL', () => {
    expect(robotsTxt(undefined)).toBeUndefined();
  });
});

describe('sitemapXml', () => {
  test('lists the site URL as the only entry', () => {
    expect(sitemapXml('https://kevinbudain.fr/')).toBe(
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        '  <url><loc>https://kevinbudain.fr/</loc></url>\n' +
        '</urlset>\n',
    );
  });

  test('escapes XML special characters in the URL', () => {
    expect(sitemapXml('https://example.com/?a=1&b=2')).toContain('<loc>https://example.com/?a=1&amp;b=2</loc>');
  });

  test('is not produced without a site URL', () => {
    expect(sitemapXml(undefined)).toBeUndefined();
  });
});
