import type { APIRoute } from 'astro';
import { site } from '../data/site';

const pages = [
  { path: '/', priority: '1.0' },
  { path: '/book', priority: '0.9' },
  { path: '/privacy', priority: '0.2' },
  { path: '/terms', priority: '0.2' },
];

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${new URL(p.path, site.url)}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
