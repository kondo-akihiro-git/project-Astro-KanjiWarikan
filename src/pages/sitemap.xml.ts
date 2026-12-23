import type { APIRoute } from 'astro';
import { SLUGS } from '../features/column';
import { HTML_LANG, isIndexed, langsFor, localePath } from '../i18n';

const localized = ['/', '/guide/', '/guide/calculation/', '/column/', '/faq/', '/about/', '/contact/', '/privacy/', '/terms/', ...SLUGS.map((s) => `/column/${s}/`)];
const jaOnly = ['/guide/tips/'];

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL('https://kanji-warikan.pages.dev')).toString().replace(/\/$/, '');
  const urls = localized.map((p) => {
    const ls = langsFor(p).filter((l) => isIndexed(l, p));
    const links = ls.length < 2 ? '' : ls.map((l) => `<xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${base}${localePath(l, p)}"/>`).join('') +
      `<xhtml:link rel="alternate" hreflang="x-default" href="${base}${p}"/>`;
    return ls.map((l) => `<url><loc>${base}${localePath(l, p)}</loc>${links}</url>`).join('\n');
  });
  const list = urls.filter(Boolean);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${list.join('\n')}\n${jaOnly.map((p) => `<url><loc>${base}${p}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
