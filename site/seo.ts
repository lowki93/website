const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export const robotsTxt = (siteUrl: string | undefined) =>
  siteUrl === undefined ? undefined : `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', siteUrl).href}\n`;

export const sitemapXml = (siteUrl: string | undefined) =>
  siteUrl === undefined
    ? undefined
    : '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      `  <url><loc>${escapeXml(siteUrl)}</loc></url>\n` +
      '</urlset>\n';
