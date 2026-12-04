import type { Content } from './content.ts';
import { projectFolder } from './render.ts';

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

export const sitePaths = (content: Content) => ['', ...content.projects.map(projectFolder)];

// A plain-text summary for AI assistants and answer engines (llmstxt.org).
export const llmsTxt = (content: Content) => {
  const { site } = content;
  if (site.url === undefined) return undefined;
  const absolute = (path: string) => new URL(path, site.url).href;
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
  ].join('\n');
};
