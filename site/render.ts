import type { Article, Content, Project } from './content.ts';

const escapeHtml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');

const contentSecurityPolicy =
  "default-src 'none'; script-src 'none'; style-src 'self'; font-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'";

const renderHead = (site: Content['site']) => {
  const title = escapeHtml(site.title);
  const description = escapeHtml(site.description);
  const canonical = site.url === undefined ? [] : [`<link rel="canonical" href="${escapeHtml(site.url)}">`];
  const ogUrl = site.url === undefined ? [] : [`<meta property="og:url" content="${escapeHtml(site.url)}">`];
  return [
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy}">`,
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    '<meta property="og:type" content="website">',
    ...ogUrl,
    '<meta name="twitter:card" content="summary">',
    ...canonical,
    '<link rel="stylesheet" href="styles.css">',
    // T2: add font preloads here if wanted.
    '</head>',
  ].join('\n');
};

const splitEyebrow = (eyebrow: string) => {
  const parts = eyebrow.split(' · ');
  return { name: parts[0] ?? eyebrow, place: parts.at(-1) ?? eyebrow };
};

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase();

const renderIntro = (hero: Content['hero']) => {
  const { name, place } = splitEyebrow(hero.eyebrow);
  const lines = hero.heading.split(' ').map((line) => `<b><span>${escapeHtml(line)}</span></b>`);
  return `<div class="intro" aria-hidden="true">${lines.join('')}<div class="bar"></div><div class="mono"><span>${escapeHtml(name)}</span><span>${escapeHtml(place)}</span></div></div>`;
};

const renderHeader = (hero: Content['hero']) => {
  const { name } = splitEyebrow(hero.eyebrow);
  const links = [
    ['#projects', '01', 'Projects'],
    ['#about', '02', 'About'],
    ['#writing', '03', 'Writing'],
    ['#contact', '04', 'Contact'],
  ].map(([href, number, label]) => `<a href="${href}"><i>${number}</i>${label}</a>`);
  return [
    '<header class="top">',
    '<div class="w">',
    `<a class="mark" href="#top"><b aria-hidden="true">${escapeHtml(initials(name))}</b><span>${escapeHtml(name)}</span></a>`,
    `<nav aria-label="Main" class="mono">${links.join('')}</nav>`,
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

const renderLink = (link: { readonly label: string; readonly href: string }, className: string, inner = escapeHtml(link.label)) => {
  const external = isExternal(link.href) ? ' target="_blank" rel="noopener noreferrer"' : '';
  const classAttribute = className === '' ? '' : ` class="${className}"`;
  return `<a${classAttribute} href="${escapeHtml(link.href)}"${external}>${inner}</a>`;
};

const renderHero = (hero: Content['hero']) => {
  const secondary =
    hero.secondary === undefined ? '' : `<div class="side-secondary">${renderLink(hero.secondary, 'u mono')}</div>`;
  return [
    '<section class="hero w">',
    '<svg class="stamp" viewBox="0 0 150 150" aria-hidden="true">',
    '<defs><path id="circ" d="M75,75 m-60,0 a60,60 0 1,1 120,0 a60,60 0 1,1 -120,0"></path></defs>',
    `<text><textPath href="#circ">${escapeHtml(hero.stamp)}</textPath></text>`,
    '</svg>',
    '<span class="dot" aria-hidden="true"></span>',
    `<p class="eyebrow mono mut">${escapeHtml(hero.eyebrow)}</p>`,
    `<h1 class="nm">${renderHeading(hero.heading)}</h1>`,
    '<div class="rule" aria-hidden="true"></div>',
    '<div class="row">',
    `<p class="role">${escapeHtml(hero.subline)}</p>`,
    `<div class="side">${renderLink(hero.primary, 'btn', `${escapeHtml(hero.primary.label)} <span aria-hidden="true">→</span>`)}${secondary}</div>`,
    '</div>',
    '</section>',
  ].join('\n');
};

const renderSectionHead = (title: string, counter: string) =>
  `<div class="hd rv"><h2>${escapeHtml(title)}</h2><span class="mono mut">${counter}</span></div>`;

const renderProject = (project: Project, index: number) => {
  const meta = [project.kind, project.context, project.years].filter((part): part is string => part !== undefined).map(escapeHtml);
  const tags = project.tags.length === 0 ? '' : `<div class="tgs">${project.tags.map((tag) => `<span class="tg">${escapeHtml(tag)}</span>`).join('')}</div>`;
  const links =
    project.links === undefined || project.links.length === 0
      ? ''
      : `<div class="pl mono">${project.links.map((link) => renderLink(link, 'u')).join('')}</div>`;
  return [
    '<article class="pj rv">',
    `<span class="n">${String(index + 1).padStart(2, '0')}</span>`,
    `<div><span class="mono mut">${meta.join(' · ')}</span><h3>${escapeHtml(project.title)}</h3></div>`,
    `<div><p>${escapeHtml(project.description)}</p>${tags}${links}</div>`,
    '</article>',
  ].join('');
};

const renderProjects = (projects: Content['projects']) =>
  [
    '<section id="projects" class="sec w">',
    renderSectionHead('Things I\'ve built', '01 / 04'),
    ...projects.map(renderProject),
    '</section>',
  ].join('\n');

const renderEmphasis = (statement: string) =>
  statement
    .split(/\*([^*]+)\*/)
    .map((part, index) => (index % 2 === 1 ? `<em>${escapeHtml(part)}</em>` : escapeHtml(part)))
    .join('');

const renderAbout = (about: Content['about']) => {
  const career = about.career === undefined ? '' : renderLink(about.career, 'u mono');
  return [
    '<section id="about" class="sec w">',
    renderSectionHead('About', '02 / 04'),
    '<div class="about rv">',
    `<blockquote>${renderEmphasis(about.statement)}</blockquote>`,
    `<div><p>${escapeHtml(about.body)}</p>${career}</div>`,
    '</div>',
    '</section>',
  ].join('\n');
};

const renderArticle = (article: Article, mediumProfile: string) =>
  `<a class="art rv" href="${escapeHtml(article.href ?? mediumProfile)}" target="_blank" rel="noopener noreferrer"><span class="mono mut">Medium · ${escapeHtml(article.date)}</span><h3>${escapeHtml(article.title)}</h3><span class="u mono">Read ↗</span></a>`;

const renderWriting = (writing: Content['writing'], mediumProfile: string) =>
  [
    '<section id="writing" class="sec w">',
    renderSectionHead('Writing', '03 / 04'),
    `<div class="arts">${writing.map((article) => renderArticle(article, mediumProfile)).join('\n')}</div>`,
    '</section>',
  ].join('\n');

const renderJudo = (judo: Content['judo']) =>
  [
    '<section id="judo" class="judo">',
    '<div class="w">',
    `<h2 class="rv">${judo.heading.split('\n').map(escapeHtml).join(' <br>')}</h2>`,
    `<p class="rv">${escapeHtml(judo.text)}</p>`,
    '</div>',
    `<span class="yr" aria-hidden="true"><span class="yr-d">${escapeHtml(judo.outline)}</span><span class="yr-m">${escapeHtml(judo.outlineShort)}</span></span>`,
    '</section>',
  ].join('\n');

const renderContact = (contact: Content['contact'], linkedin: string) => {
  const cta = contact.cta ?? { label: 'Say hello on LinkedIn →', href: linkedin };
  const email = contact.email === undefined ? [] : [`<a class="u" href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a>`];
  return [
    '<section id="contact" class="end w">',
    `<p class="end-note mono mut">04 / 04 — ${escapeHtml(contact.note)}</p>`,
    `<h2>${renderLink(cta, '')}</h2>`,
    `<div class="links mono">${[...contact.links.map((link) => renderLink(link, 'u')), ...email].join('\n')}</div>`,
    '</section>',
  ].join('\n');
};

const renderFooter = (footer: Content['footer']) =>
  `<footer class="foot w mono mut"><span>${escapeHtml(footer.left)}</span><span>${escapeHtml(footer.right)}</span></footer>`;

export const render = (content: Content) =>
  [
    '<!doctype html>',
    '<html lang="en">',
    renderHead(content.site),
    '<body>',
    '<div class="dj">',
    renderIntro(content.hero),
    renderHeader(content.hero),
    '<main id="top">',
    renderHero(content.hero),
    renderProjects(content.projects),
    renderAbout(content.about),
    renderWriting(content.writing, content.profiles.medium),
    renderJudo(content.judo),
    renderContact(content.contact, content.profiles.linkedin),
    '</main>',
    renderFooter(content.footer),
    '</div>',
    '</body>',
    '</html>',
    '',
  ].join('\n');
