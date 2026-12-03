import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { content } from './content.ts';
import { render } from './render.ts';
import { robotsTxt, sitemapXml } from './seo.ts';

const outputDirectory = resolve(import.meta.dir, '../dist');

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, 'index.html'), render(content));

const seoFiles = [
  ['robots.txt', robotsTxt(content.site.url)],
  ['sitemap.xml', sitemapXml(content.site.url)],
] as const;
for (const [name, body] of seoFiles) {
  if (body !== undefined) writeFileSync(join(outputDirectory, name), body);
}

cpSync(join(import.meta.dir, 'styles.css'), join(outputDirectory, 'styles.css'));
cpSync(join(import.meta.dir, 'fonts'), join(outputDirectory, 'fonts'), { recursive: true });

console.log(`Wrote ${join(outputDirectory, 'index.html')}`);
