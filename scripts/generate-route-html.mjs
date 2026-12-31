import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { seoRoutes } from '../src/data/siteData.js';
import { SERVICE_DETAIL_CONTENT } from '../src/pages/ServiceDetail/serviceDetailContent.js';

const SITE_ORIGIN = 'https://www.scalarow.com';
const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');
const templatePath = join(distDir, 'index.html');

function escapeHtmlAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaContent(html, attrRegex, nextContent) {
  const escaped = escapeHtmlAttr(nextContent);
  return html.replace(
    attrRegex,
    (_, prefix, suffix) => `${prefix}${escaped}${suffix}`
  );
}

function buildRouteHtml(baseHtml, { route, title, description }) {
  const canonicalUrl = route === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route}`;
  let html = baseHtml;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlAttr(title)}</title>`
  );

  html = replaceMetaContent(
    html,
    /(<meta\b[^>]*\bname="description"[^>]*\bcontent=")[^"]*(")/i,
    description
  );
  html = replaceMetaContent(
    html,
    /(<meta\b[^>]*\bproperty="og:title"[^>]*\bcontent=")[^"]*(")/i,
    title
  );
  html = replaceMetaContent(
    html,
    /(<meta\b[^>]*\bproperty="og:description"[^>]*\bcontent=")[^"]*(")/i,
    description
  );
  html = replaceMetaContent(
    html,
    /(<meta\b[^>]*\bname="twitter:title"[^>]*\bcontent=")[^"]*(")/i,
    title
  );
  html = replaceMetaContent(
    html,
    /(<meta\b[^>]*\bname="twitter:description"[^>]*\bcontent=")[^"]*(")/i,
    description
  );
  html = replaceMetaContent(
    html,
    /(<meta\b[^>]*\bproperty="og:url"[^>]*\bcontent=")[^"]*(")/i,
    canonicalUrl
  );
  html = replaceMetaContent(
    html,
    /(<link\b[^>]*\brel="canonical"[^>]*\bhref=")[^"]*(")/i,
    canonicalUrl
  );

  return html;
}

const baseHtml = readFileSync(templatePath, 'utf8');

if (!/rel="canonical"/i.test(baseHtml) || !/property="og:url"/i.test(baseHtml)) {
  throw new Error('dist/index.html is missing required canonical or og:url tag.');
}

const projectCaseStudyRoutes = [
  { slug: 'hutomate', title: 'Hutomate' },
  { slug: 'bexley-lifescience', title: 'Bexley LifeScience' },
  { slug: 'd-wings', title: 'D-Wings' },
].map(({ slug, title }) => ({
  route: `/work/${slug}`,
  title: `${title} — Case Study Coming Soon | SCALAROW`,
  description: `We're currently preparing a closer look at the thinking, design and engineering behind ${title}.`,
}));

const serviceRoutes = Object.entries(SERVICE_DETAIL_CONTENT).map(([slug, content]) => ({
  route: `/services/${slug}`,
  title: content.seo?.title || seoRoutes[`/services/${slug}`]?.title || seoRoutes['/'].title,
  description:
    content.seo?.description ||
    seoRoutes[`/services/${slug}`]?.description ||
    seoRoutes['/'].description,
}));

const routeEntries = [
  {
    route: '/',
    title: seoRoutes['/'].title,
    description: seoRoutes['/'].description,
  },
  ...serviceRoutes,
  {
    route: '/work',
    title: seoRoutes['/work'].title,
    description: seoRoutes['/work'].description,
  },
  {
    route: '/contact',
    title: seoRoutes['/contact'].title,
    description: seoRoutes['/contact'].description,
  },
  ...projectCaseStudyRoutes,
];

for (const entry of routeEntries) {
  const rendered = buildRouteHtml(baseHtml, entry);
  const outPath =
    entry.route === '/'
      ? templatePath
      : join(distDir, entry.route.replace(/^\/+/, ''), 'index.html');

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, rendered, 'utf8');
  console.log(`[canonical-html] ${entry.route} -> ${SITE_ORIGIN}${entry.route}`);
}
