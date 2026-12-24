import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { featured, slugify, caseStudies } from '../data/profile';

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://kshyatisekhar-panda.vercel.app');
  const posts = (await getCollection('blog')).filter((post) => !post.data.draft);

  const urls = [
    { path: '/', lastmod: undefined as string | undefined },
    { path: '/resume', lastmod: undefined },
    { path: '/blog', lastmod: undefined },
    { path: '/hobbies', lastmod: undefined },
    { path: '/now', lastmod: undefined },
    ...caseStudies.map((c) => ({ path: `/case-studies/${c.slug}`, lastmod: undefined as string | undefined })),
    ...featured.map((p) => ({ path: `/work/${slugify(p.title)}`, lastmod: undefined as string | undefined })),
    ...posts.map((post) => ({ path: `/blog/${post.id}`, lastmod: post.data.date })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url><loc>${new URL(u.path, base).href}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
