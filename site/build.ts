import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { site } from './content.ts';
import { pages, transitionStyles } from './render.ts';
import { llmsTxt, robotsTxt, sitePaths, sitemapXml } from './seo.ts';

const outputDirectory = resolve(import.meta.dir, '../dist');

rmSync(outputDirectory, { recursive: true, force: true });
mkdirSync(outputDirectory, { recursive: true });

for (const page of pages(site)) {
  const target = join(outputDirectory, page.path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, page.html);
}

const seoFiles = [
  ['robots.txt', robotsTxt(site.fr.site.url)],
  ['sitemap.xml', sitemapXml(site.fr.site.url, sitePaths(site))],
  ['llms.txt', llmsTxt(site.fr, 'en')],
  ['en/llms.txt', llmsTxt(site.en, 'fr')],
] as const;
for (const [name, body] of seoFiles) {
  if (body !== undefined) writeFileSync(join(outputDirectory, name), body);
}

const stylesheet = readFileSync(join(import.meta.dir, 'styles.css'), 'utf8');
writeFileSync(join(outputDirectory, 'styles.css'), `${stylesheet}\n${transitionStyles(site.fr.projects.map((project) => project.slug))}`);
cpSync(join(import.meta.dir, 'fonts'), join(outputDirectory, 'fonts'), { recursive: true });
const images = join(import.meta.dir, 'images');
if (existsSync(images)) cpSync(images, join(outputDirectory, 'images'), { recursive: true });

console.log(`Wrote ${pages(site).length} pages to ${outputDirectory}`);
