import fs from 'node:fs';
import path from 'node:path';
import {
  buildStructuredDataGraph,
  getAllIndexableSitemapEntries,
  resolveRouteSeo,
  SITE_URL,
  type RouteSeoData,
} from '../src/lib/seo/seoConfig';

const repoRoot = process.cwd();
const publicDir = path.join(repoRoot, 'public');
const distDir = path.join(repoRoot, 'dist');

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateSitemapXml(): string {
  const entries = getAllIndexableSitemapEntries();
  const rows = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows}
</urlset>
`;
}

function generateRobotsTxt(): string {
  return `# Universe Facts (${SITE_URL}/) Crawler Directives
User-agent: *
Allow: /

# Exclude internal admin panels, APIs, and search/filter query combinations
Disallow: /admin
Disallow: /admin/
Disallow: /universefactcontrol
Disallow: /api/
Disallow: /*?*

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

function buildPrerenderBodyHtml(seo: RouteSeoData): string {
  const breadcrumbsHtml =
    seo.breadcrumbs.length > 0
      ? `<nav aria-label="Breadcrumb">${seo.breadcrumbs
          .map((c) => (c.path ? `<a href="${escapeHtml(c.path)}">${escapeHtml(c.name)}</a>` : `<span>${escapeHtml(c.name)}</span>`))
          .join(' &rsaquo; ')}</nav>`
      : '';

  const highlightsHtml =
    seo.highlights && seo.highlights.length > 0
      ? `<ul>${seo.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
      : '';

  const linksHtml =
    seo.internalLinks.length > 0
      ? `<nav aria-label="Explore Universe Facts">${seo.internalLinks
          .map((l) => `<a href="${escapeHtml(l.path)}">${escapeHtml(l.label)}</a>`)
          .join(' | ')}</nav>`
      : '';

  return `<div id="root"><article style="max-width:72rem;margin:0 auto;padding:6rem 1rem 3rem;color:#e2e8f0;font-family:system-ui,sans-serif">${breadcrumbsHtml}<h1 style="font-size:2rem;font-weight:700;margin:0.75rem 0">${escapeHtml(seo.h1)}</h1><p style="font-size:1.05rem;line-height:1.6;max-width:48rem">${escapeHtml(seo.lead)}</p>${highlightsHtml}<footer style="margin-top:2rem;padding-top:1rem;border-top:1px solid #1e293b">${linksHtml}<p style="font-size:0.85rem;color:#94a3b8;margin-top:0.75rem">Universe Facts (${SITE_URL}/) — Independent astronomy and natural science atlas cited from NASA, ESA, ISRO, JAXA, NOAA, and GBIF.</p></footer></article></div>`;
}

function injectRouteSeoIntoTemplate(templateHtml: string, seo: RouteSeoData): string {
  const robotsValue = seo.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';
  const jsonLd = JSON.stringify(buildStructuredDataGraph(seo)).replace(/</g, '\\u003c');

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="robots" content="${robotsValue}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:type" content="${seo.ogType}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(seo.canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(seo.image)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:image:alt" content="${escapeHtml(seo.imageAlt)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:url" content="${escapeHtml(seo.canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(seo.image)}" />`,
  );
  html = html.replace(
    /<script\s+id="uf-structured-data"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="uf-structured-data" type="application/ld+json">${jsonLd}</script>`,
  );
  html = html.replace(/<div id="root"><\/div>/i, buildPrerenderBodyHtml(seo));
  return html;
}

const sitemapXml = generateSitemapXml();
const robotsTxt = generateRobotsTxt();
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

if (!fs.existsSync(distDir) || !fs.existsSync(path.join(distDir, 'index.html'))) {
  console.log('SEO files updated in public/ (dist/ not present; skipping prerender).');
  process.exit(0);
}

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const entries = getAllIndexableSitemapEntries();
let prerenderedCount = 0;

for (const entry of entries) {
  const urlObj = new URL(entry.loc);
  const routePath = urlObj.pathname;
  const seo = resolveRouteSeo(routePath);
  const html = injectRouteSeoIntoTemplate(templateHtml, seo);

  if (routePath === '/' || routePath === '') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
  } else {
    const cleanRel = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
    const outPath = path.join(distDir, `${cleanRel}.html`);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
  }
  prerenderedCount += 1;
}

// Generate dedicated 404.html with noindex + helpful internal discovery links
const notFoundHtml = injectRouteSeoIntoTemplate(templateHtml, resolveRouteSeo('/__404__'));
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(`SEO_GENERATION_COMPLETE: ${entries.length} sitemap URLs, ${prerenderedCount} prerendered HTML routes + 404.html`);
