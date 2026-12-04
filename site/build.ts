import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { content } from './content.ts';
import { pages } from './render.ts';
import { llmsTxt, robotsTxt, sitePaths, sitemapXml } from './seo.ts';

const outputDirectory = resolve(import.meta.dir, '../dist');

rmSync(outputDirectory, { recursive: true, force: true });
mkdirSync(outputDirectory, { recursive: true });

for (const page of pages(content)) {
  const target = join(outputDirectory, page.path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, page.html);
}

const seoFiles = [
  ['robots.txt', robotsTxt(content.site.url)],
  ['sitemap.xml', sitemapXml(content.site.url, sitePaths(content))],
  ['llms.txt', llmsTxt(content)],
] as const;
for (const [name, body] of seoFiles) {
  if (body !== undefined) writeFileSync(join(outputDirectory, name), body);
}

cpSync(join(import.meta.dir, 'styles.css'), join(outputDirectory, 'styles.css'));
cpSync(join(import.meta.dir, 'fonts'), join(outputDirectory, 'fonts'), { recursive: true });
const images = join(import.meta.dir, 'images');
if (existsSync(images)) cpSync(images, join(outputDirectory, 'images'), { recursive: true });

console.log(`Wrote ${pages(content).length} pages to ${outputDirectory}`);
