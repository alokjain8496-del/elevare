#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://www.elevares.ca';
const ROOT = process.cwd();
const OUTPUTS = [path.join(ROOT, 'sitemap.xml'), path.join(ROOT, 'public', 'sitemap.xml')];
const ROUTES = [
  '/',
  '/services',
  '/services/real-estate-photography-calgary',
  '/services/rms-measurement-calgary',
  '/services/360-virtual-tours-calgary',
  '/services/real-estate-floor-plans-calgary',
  '/services/virtual-staging-calgary',
  '/pricing',
  '/portfolio',
  '/blog',
  '/blog/rms-measurement-calgary-real-estate-listings',
  '/blog/pre-drywall-360-construction-scans-alberta',
  '/blog/iguide-vs-matterport-calgary-rms-scans',
  '/blog/calgary-listing-prep-checklist-rms-360-photography',
  '/about-us',
  '/contact',
  '/html/privacy-policy',
  '/html/terms-and-conditions',
];
const lastmod = new Date().toISOString().slice(0, 10);

const urls = ROUTES.map((route) => {
  const changefreq = route === '/' || route === '/blog' || route === '/services' || route === '/pricing' ? 'weekly' : 'monthly';
  const priority = route === '/' ? '1.0' : (route === '/services' || route === '/pricing' || route.startsWith('/services/')) ? '0.9' : '0.7';
  return `  <url>\n    <loc>${SITE_URL}${route === '/' ? '/' : route}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}).join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
fs.mkdirSync(path.join(ROOT, 'public'), { recursive: true });
for (const output of OUTPUTS) fs.writeFileSync(output, xml);
console.log(`Generated ${ROUTES.length} sitemap route(s): ${OUTPUTS.map((o) => path.relative(ROOT, o)).join(', ')}`);
