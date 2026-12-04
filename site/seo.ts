import type { Content, Lang, Site } from './content.ts';
import { languageFolder, projectFolder } from './render.ts';

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export const robotsTxt = (siteUrl: string | undefined) =>
  siteUrl === undefined ? undefined : `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', siteUrl).href}\n`;

// paths are relative to the site URL: "" is the home page, "projects/sorare/" a project page.
export const sitemapXml = (siteUrl: string | undefined, paths: readonly string[] = ['']) =>
  siteUrl === undefined
    ? undefined
    : '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      paths.map((path) => `  <url><loc>${escapeXml(new URL(path, siteUrl).href)}</loc></url>\n`).join('') +
      '</urlset>\n';

// URL paths of every page of both languages, relative to the site URL.
export const sitePaths = (site: Site) =>
  (['fr', 'en'] as const).flatMap((lang) => [languageFolder(lang), ...site[lang].projects.map((project) => `${languageFolder(lang)}${projectFolder(project)}`)]);

// A plain-text summary for AI assistants and answer engines (llmstxt.org).
export const llmsTxt = (content: Content, otherLanguage: Lang) => {
  const { site } = content;
  if (site.url === undefined) return undefined;
  const folder = languageFolder(content.language.code);
  const absolute = (path: string) => new URL(`${folder}${path}`, site.url).href;
  const otherUrl = new URL(`${languageFolder(otherLanguage)}llms.txt`, site.url).href;
  return [
    `# ${content.person.name}`,
    '',
    `> ${site.description}`,
    '',
    content.about.body,
    '',
    `## ${content.llms.projects}`,
    '',
    ...content.projects.map((project) => `- [${project.title}](${absolute(projectFolder(project))}): ${project.seo.description}`),
    '',
    `## ${content.llms.contact}`,
    '',
    `- ${content.contact.note}`,
    ...(content.contact.consulting === undefined
      ? []
      : [`- ${content.contact.consulting.title}: ${content.contact.consulting.offers.join(', ')}`]),
    `- [LinkedIn](${content.profiles.linkedin})`,
    `- [GitHub](${content.profiles.github})`,
    `- [Medium](${content.profiles.medium})`,
    '',
    `- [${content.llms.otherLanguage}](${otherUrl})`,
    '',
  ].join('\n');
};
