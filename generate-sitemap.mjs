import fs from 'fs';
import path from 'path';

const BASE_URL = 'https://rajeshponnapureddy.vercel.app';
const PAGES = [
  { url: '/', changefreq: 'weekly', priority: 1.0 },
  { url: '/work', changefreq: 'weekly', priority: 0.9 },
  { url: '/work/ads-video-studio', changefreq: 'monthly', priority: 0.8 },
  { url: '/work/tecksodo-web-ecosystem', changefreq: 'monthly', priority: 0.8 },
  { url: '/work/akashavani-news-platform', changefreq: 'monthly', priority: 0.8 },
  { url: '/work/ai-instagram-email-agent', changefreq: 'monthly', priority: 0.8 },
  { url: '/work/satya-stores-commerce', changefreq: 'monthly', priority: 0.8 },
];

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(
  (page) => `  <url>
    <loc>${BASE_URL}${page.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
).join('\n')}
</urlset>`;

  const outputPath = path.join('dist', 'sitemap.xml');
  fs.writeFileSync(outputPath, sitemap);
  console.log(`Sitemap generated at ${outputPath}`);
}

generateSitemap();
