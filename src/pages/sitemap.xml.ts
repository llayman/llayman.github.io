// sitemap.xml: the three pages. The redirect pages and the not-found page are left out.
import type { APIRoute } from 'astro';

const pages = ['/', '/publications/', '/courses/'];

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://llayman.github.io');
  const urls = pages.map((path) => `  <url><loc>${new URL(path, origin).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
