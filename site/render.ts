import type { Article, Content, Link, Photo, Project, QualityGroup } from './content.ts';

export interface Page {
  // Path inside dist/, e.g. "index.html" or "projects/sorare/index.html".
  readonly path: string;
  readonly html: string;
}

const escapeHtml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');

// JSON-LD sits in a <script> data block: "<" is escaped so no text can close the element.
const jsonLd = (data: unknown) => `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`;

const contentSecurityPolicy =
  "default-src 'none'; script-src 'none'; style-src 'self'; font-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'";

export const projectFolder = (project: Pick<Project, 'slug'>) => `projects/${project.slug}/`;

interface Head {
  readonly title: string;
  readonly description: string;
  readonly type: 'website' | 'article';
  // Relative path back to the site root: "" on the home page, "../../" on a project page.
  readonly root: string;
  readonly url?: string;
  readonly data: unknown;
}

const renderHead = (head: Head) => {
  const title = escapeHtml(head.title);
  const description = escapeHtml(head.description);
  const url = head.url === undefined ? undefined : escapeHtml(head.url);
  return [
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy}">`,
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:type" content="${head.type}">`,
    ...(url === undefined ? [] : [`<meta property="og:url" content="${url}">`]),
    '<meta name="twitter:card" content="summary">',
    ...(url === undefined ? [] : [`<link rel="canonical" href="${url}">`]),
    `<link rel="stylesheet" href="${head.root}styles.css">`,
    jsonLd(head.data),
    '</head>',
  ].join('\n');
};

const pageUrl = (site: Content['site'], path: string) => (site.url === undefined ? undefined : new URL(path, site.url).href);

const person = (content: Content) => ({
  '@type': 'Person',
  name: content.person.name,
  jobTitle: content.person.jobTitle,
  ...(content.site.url === undefined ? {} : { url: content.site.url }),
  address: { '@type': 'PostalAddress', addressLocality: content.hero.place },
  ...(content.about.photo === undefined || content.site.url === undefined
    ? {}
    : { image: new URL(`images/${content.about.photo.src}`, content.site.url).href }),
  knowsAbout: content.person.knowsAbout,
  sameAs: [content.profiles.linkedin, content.profiles.github, content.profiles.medium],
});

const counter = (index: number) => String(index + 1).padStart(2, '0');

const renderIntro = (hero: Content['hero']) => {
  const lines = hero.heading.split(' ').map((line) => `<b><span>${escapeHtml(line)}</span></b>`);
  return `<div class="intro" aria-hidden="true">${lines.join('')}<div class="bar"></div><div class="mono"><span>${escapeHtml(hero.name)}</span><span>${escapeHtml(hero.place)}</span></div></div>`;
};

const renderHeader = (content: Content, root: string) => {
  const { hero, sections } = content;
  const links = [
    ['work', sections.work.nav],
    ['about', sections.about.nav],
    ['contact', sections.contact.nav],
  ].map(([id, label]) => `<a href="${root}#${id}">${escapeHtml(label ?? '')}</a>`);
  const brandLabel = escapeHtml(`${hero.name}, ${hero.brandHint}`);
  const brandHref = root === '' ? '#top' : root;
  return [
    '<header class="top">',
    '<div class="w">',
    `<a class="mark" href="${brandHref}" aria-label="${brandLabel}"><b aria-hidden="true">${escapeHtml(hero.initials)}</b><span>${escapeHtml(hero.name)}</span></a>`,
    `<nav aria-label="${escapeHtml(sections.nav.label)}" class="mono">${links.join('')}</nav>`,
    '</div>',
    '</header>',
  ].join('\n');
};

const renderHeading = (heading: string) => {
  const words = heading.split(' ');
  const lines = words.map((word, index) => {
    const isLast = index === words.length - 1;
    if (isLast && word.endsWith('.')) {
      return `<span class="ln"><span>${escapeHtml(word.slice(0, -1))}<span class="o">.</span></span></span>`;
    }
    return `<span class="ln"><span>${escapeHtml(word)}</span></span>`;
  });
  return lines.join(' ');
};

const isExternal = (href: string) => /^https?:\/\//.test(href);

const renderLink = (link: Link, className: string, inner = escapeHtml(link.label)) => {
  const external = isExternal(link.href) ? ' target="_blank" rel="noopener noreferrer"' : '';
  const classAttribute = className === '' ? '' : ` class="${className}"`;
  return `<a${classAttribute} href="${escapeHtml(link.href)}"${external}>${inner}</a>`;
};

const renderHero = (hero: Content['hero']) => {
  const status = hero.status === undefined ? '' : `<p class="status mono">${escapeHtml(hero.status)}</p>`;
  const secondary = hero.secondary === undefined ? '' : renderLink(hero.secondary, 'u mono');
  return [
    '<section class="hero w">',
    status,
    `<h1 class="nm">${renderHeading(hero.heading)}</h1>`,
    '<div class="rule" aria-hidden="true"></div>',
    '<div class="row">',
    `<p class="role">${escapeHtml(hero.subline)}</p>`,
    `<div class="side">${renderLink(hero.primary, 'btn', `${escapeHtml(hero.primary.label)} <span aria-hidden="true">→</span>`)}${secondary}</div>`,
    '</div>',
    '</section>',
  ].join('\n');
};

const renderSectionHead = (title: string, aside: string) =>
  `<div class="hd rv"><h2>${escapeHtml(title)}</h2><span class="mono mut">${escapeHtml(aside)}</span></div>`;

const projectMeta = (project: Project) =>
  [project.kind, project.context, project.years].filter((part): part is string => part !== undefined).map(escapeHtml).join(' · ');

const renderProjectRow = (project: Project, index: number) =>
  [
    `<a class="pj rv" href="${escapeHtml(projectFolder(project))}">`,
    `<span class="n">${counter(index)}</span>`,
    `<span class="pt"><span class="mono mut">${projectMeta(project)}</span><h3>${escapeHtml(project.title)}</h3></span>`,
    `<span class="ps">${escapeHtml(project.summary)}</span>`,
    '<span class="go" aria-hidden="true">→</span>',
    '</a>',
  ].join('');

const renderWork = (content: Content) =>
  [
    '<section id="work" class="sec w">',
    renderSectionHead(content.sections.work.title, content.sections.work.count.replace('{count}', String(content.projects.length))),
    ...content.projects.map(renderProjectRow),
    '</section>',
  ].join('\n');

const renderEmphasis = (statement: string) =>
  statement
    .split(/\*([^*]+)\*/)
    .map((part, index) => (index % 2 === 1 ? `<em>${escapeHtml(part)}</em>` : escapeHtml(part)))
    .join('');

const renderArticle = (article: Article, content: Content) =>
  `<a href="${escapeHtml(article.href ?? content.profiles.medium)}" target="_blank" rel="noopener noreferrer"><span class="mono mut">${escapeHtml(content.sections.writing.source)} · ${escapeHtml(article.date)}</span>${escapeHtml(article.title)} ↗</a>`;

const renderPhoto = (photo: Photo) =>
  `<figure class="pic"><img src="images/${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></figure>`;

const renderGroups = (groups: readonly QualityGroup[]) => {
  const filled = groups.filter((group) => group.items.length > 0);
  if (filled.length === 0) return '';
  const lists = filled.map(
    (group) =>
      `<div><h3>${escapeHtml(group.title)}</h3><ul>${group.items.map((item) => `<li><b>${escapeHtml(item.label)}.</b> ${escapeHtml(item.text)}</li>`).join('')}</ul></div>`,
  );
  return `<div class="qs">${lists.join('')}</div>`;
};

const renderAbout = (content: Content) => {
  const { about } = content;
  const career = about.career === undefined ? '' : renderLink(about.career, 'u mono');
  const reads = content.writing.length === 0 ? '' : `<div class="reads">${content.writing.map((article) => renderArticle(article, content)).join('')}</div>`;
  return [
    '<section id="about" class="sec w">',
    renderSectionHead(content.sections.about.title, content.hero.place),
    '<div class="ab rv">',
    about.photo === undefined ? '' : renderPhoto(about.photo),
    '<div class="txt">',
    `<blockquote>${renderEmphasis(about.statement)}</blockquote>`,
    `<p>${escapeHtml(about.body)}</p>`,
    renderGroups(about.groups),
    career,
    '</div>',
    '</div>',
    reads,
    '</section>',
  ].join('\n');
};

const renderJudo = (judo: Content['judo']) =>
  ['<section id="judo" class="judo">', '<div class="w">', `<h2>${escapeHtml(judo.heading)}</h2>`, `<p>${escapeHtml(judo.text)}</p>`, '</div>', '</section>'].join('\n');

const contactCta = (content: Content): Link => content.contact.cta ?? { label: content.sections.contact.fallbackCtaLabel, href: content.profiles.linkedin };

const renderConsulting = (consulting: Content['contact']['consulting']) =>
  consulting === undefined
    ? ''
    : [
        '<div class="alt">',
        `<p class="mono mut">${escapeHtml(consulting.eyebrow)}</p>`,
        `<h3>${escapeHtml(consulting.title)}</h3>`,
        `<ul>${consulting.offers.map((offer) => `<li>${escapeHtml(offer)}</li>`).join('')}</ul>`,
        renderLink(consulting.cta, 'u mono'),
        '</div>',
      ].join('');

const renderContact = (content: Content) => {
  const { contact } = content;
  const email = contact.email === undefined ? [] : [`<a class="u" href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a>`];
  return [
    '<section id="contact" class="end w">',
    '<div class="ct">',
    '<div class="main">',
    `<p class="end-note mono mut">${escapeHtml(contact.note)}</p>`,
    `<h2>${renderLink(contactCta(content), '')}</h2>`,
    `<div class="links mono">${[...contact.links.map((link) => renderLink(link, 'u')), ...email].join('\n')}</div>`,
    '</div>',
    renderConsulting(contact.consulting),
    '</div>',
    '</section>',
  ].join('\n');
};

const renderFooter = (footer: Content['footer']) =>
  `<footer class="foot w mono mut"><span>${escapeHtml(footer.left)}</span><span>${escapeHtml(footer.right)}</span></footer>`;

const document = (head: Head, body: readonly string[]) =>
  ['<!doctype html>', '<html lang="en">', renderHead(head), '<body>', '<div class="dj">', ...body, '</div>', '</body>', '</html>', ''].join('\n');

export const render = (content: Content) => {
  const url = pageUrl(content.site, '');
  return document(
    {
      title: content.site.title,
      description: content.site.description,
      type: 'website',
      root: '',
      ...(url === undefined ? {} : { url }),
      data: { '@context': 'https://schema.org', '@type': 'ProfilePage', ...(url === undefined ? {} : { url }), mainEntity: person(content) },
    },
    [
      renderIntro(content.hero),
      renderHeader(content, ''),
      '<main id="top">',
      renderHero(content.hero),
      renderWork(content),
      renderAbout(content),
      renderJudo(content.judo),
      renderContact(content),
      '</main>',
      renderFooter(content.footer),
    ],
  );
};

const renderList = (items: readonly string[]) => `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;

const renderFacts = (content: Content, project: Project) => {
  const labels = content.sections.project;
  const related = content.projects.find((other) => other.slug === project.related && other.slug !== project.slug);
  const facts: [string, string][] = [
    ...(project.context === undefined ? [] : [[labels.context, escapeHtml(project.context)] as [string, string]]),
    [labels.years, escapeHtml(project.years)],
    ...(project.tags.length === 0 ? [] : [[labels.keywords, project.tags.map(escapeHtml).join(' · ')] as [string, string]]),
    ...(project.links === undefined || project.links.length === 0
      ? []
      : [[labels.links, project.links.map((link) => renderLink(link, 'u')).join(' ')] as [string, string]]),
    ...(related === undefined
      ? []
      : [[labels.related, renderLink({ label: `${related.title} →`, href: `../${related.slug}/` }, 'u')] as [string, string]]),
  ];
  return `<dl class="mono">${facts.map(([term, value]) => `<dt class="mut">${escapeHtml(term)}</dt><dd>${value}</dd>`).join('')}</dl>`;
};

export const renderProject = (content: Content, index: number) => {
  const project = content.projects[index];
  if (project === undefined) throw new RangeError(`No project at index ${index}`);
  const labels = content.sections.project;
  const root = '../../';
  const next = content.projects[(index + 1) % content.projects.length];
  const url = pageUrl(content.site, projectFolder(project));
  const results = project.results === undefined || project.results.length === 0 ? [] : [`<h2>${escapeHtml(labels.results)}</h2>`, renderList(project.results)];
  const consulting = content.contact.consulting;
  const repository = project.links?.find((link) => link.href.startsWith(content.profiles.github));
  return document(
    {
      title: `${project.seo.title} — ${content.person.name}`,
      description: project.seo.description,
      type: 'article',
      root,
      ...(url === undefined ? {} : { url }),
      data: {
        '@context': 'https://schema.org',
        '@type': repository === undefined ? 'CreativeWork' : 'SoftwareSourceCode',
        name: project.title,
        headline: project.seo.title,
        description: project.seo.description,
        ...(url === undefined ? {} : { url }),
        ...(repository === undefined ? {} : { codeRepository: repository.href }),
        keywords: project.tags,
        author: person(content),
      },
    },
    [
      renderHeader(content, root),
      '<main id="top">',
      '<section class="ph w">',
      `<a class="back mono mut" href="${root}#work">${escapeHtml(labels.back)}</a>`,
      `<p class="mono mut">${counter(index)} · ${projectMeta(project)}</p>`,
      `<h1>${escapeHtml(project.title)}</h1>`,
      `<p class="lead">${escapeHtml(project.lead)}</p>`,
      '<div class="cs">',
      '<div class="body">',
      `<h2>${escapeHtml(labels.challenge)}</h2>`,
      `<p>${escapeHtml(project.challenge)}</p>`,
      `<h2>${escapeHtml(labels.did)}</h2>`,
      renderList(project.did),
      ...results,
      '</div>',
      `<aside>${renderFacts(content, project)}</aside>`,
      '</div>',
      '</section>',
      '<section class="cta">',
      '<div class="w">',
      `<h2>${renderLink({ label: labels.hire, href: contactCta(content).href }, '')}</h2>`,
      consulting === undefined ? '' : `<div class="sm"><p>${escapeHtml(labels.consultingPrompt)}</p>${renderLink(consulting.cta, 'u mono')}</div>`,
      '</div>',
      '</section>',
      next === undefined || next.slug === project.slug
        ? ''
        : `<a class="next w" href="../${escapeHtml(next.slug)}/"><span class="mono mut">${escapeHtml(labels.next)}</span><b>${escapeHtml(next.title)} →</b></a>`,
      '</main>',
      renderFooter(content.footer),
    ],
  );
};

export const pages = (content: Content): readonly Page[] => [
  { path: 'index.html', html: render(content) },
  ...content.projects.map((project, index) => ({ path: `${projectFolder(project)}index.html`, html: renderProject(content, index) })),
];
