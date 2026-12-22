import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { PortfolioLayout } from './WorkIndexApp';
import { canonicalUrl, getPageMeta, getStructuredData, loadPortfolioPage, pages, siteName, siteOrigin } from './portfolioPages';

export const publicPaths = ['/', ...Object.keys(pages)];

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]!);

export async function renderPage(path: string) {
  const meta = getPageMeta(path);
  const canonical = canonicalUrl(path);
  const initialPage = await loadPortfolioPage(path);
  const body = renderToString(
    <StaticRouter location={path}>
      <PortfolioLayout initialPage={initialPage} />
    </StaticRouter>,
  );

  const head = [
    `<meta name="description" content="${escapeHtml(meta.description)}">`,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    `<meta property="og:type" content="${meta.caseStudy ? 'article' : 'website'}">`,
    `<meta property="og:site_name" content="${escapeHtml(siteName)}">`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}">`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}">`,
    `<meta property="og:url" content="${escapeHtml(canonical)}">`,
    `<meta property="og:image" content="${escapeHtml(siteOrigin + meta.image)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<script id="portfolio-structured-data" type="application/ld+json">${getStructuredData(path)}</script>`,
  ].join('\n    ');

  return { title: escapeHtml(meta.title), head, body };
}

export const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...publicPaths.map(path => `  <url><loc>${canonicalUrl(path)}</loc></url>`),
  '</urlset>',
  '',
].join('\n');

export const robots = `User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`;
