import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const redirectsPath = path.resolve(rootDir, 'public/_redirects');

console.log('📊 Exporting SEO URL Categorization for Google Search Console Comparison...');

// 1. Load Redirects
const redirects = [];
if (fs.existsSync(redirectsPath)) {
  const lines = fs.readFileSync(redirectsPath, 'utf-8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const parts = trimmed.split(/\s+/);
    if (parts.length >= 2) {
      redirects.push({
        source: parts[0],
        target: parts[1],
        code: parts[2] || '301',
        fullSource: `https://findmybschool.com${parts[0]}`,
        fullTarget: parts[1].startsWith('http') ? parts[1] : `https://findmybschool.com${parts[1]}`
      });
    }
  }
}

// 2. Load Noindexed URLs from dist/
const noindexed = [];
function walkHtml(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'assets') walkHtml(fullPath);
    } else if (entry.name.endsWith('.html')) {
      const content = fs.readFileSync(fullPath, 'utf-8');
      if (content.includes('content="noindex') || content.includes("content='noindex")) {
        const rel = path.relative(distDir, fullPath);
        const route = rel === 'index.html' ? '/' : '/' + rel.replace(/\.html$/, '');
        noindexed.push({
          file: rel,
          route,
          fullUrl: `https://findmybschool.com${route}`,
          reason: rel === '404.html' ? 'Custom 404 error page' : (rel === 'ai-chat.html' ? 'Private interactive utility' : 'Thin micro-city hub (< 3 colleges) to preserve crawl budget')
        });
      }
    }
  }
}
walkHtml(distDir);

// 3. Load Sitemap URLs
const sitemapSubfiles = [
  'sitemap-main.xml',
  'sitemap-colleges.xml',
  'sitemap-cities.xml',
  'sitemap-exams.xml',
  'sitemap-blogs.xml',
  'sitemap-scholarships.xml',
  'sitemap-mock-tests.xml'
];
const sitemaps = {};
let totalSitemapCount = 0;
for (const sf of sitemapSubfiles) {
  const sfPath = path.resolve(rootDir, 'public', sf);
  if (fs.existsSync(sfPath)) {
    const content = fs.readFileSync(sfPath, 'utf-8');
    const locs = [...content.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    sitemaps[sf] = locs;
    totalSitemapCount += locs.length;
  }
}

// 4. Output Markdown Report & JSON Export
const report = {
  timestamp: new Date().toISOString(),
  summary: {
    totalSitemapUrls: totalSitemapCount,
    totalRedirectRules: redirects.length,
    totalNoindexedUrls: noindexed.length,
    breakdownBySitemap: Object.fromEntries(Object.entries(sitemaps).map(([k, v]) => [k, v.length]))
  },
  redirects,
  noindexed,
  sitemaps
};

fs.writeFileSync(path.resolve(rootDir, 'seo-audit-export.json'), JSON.stringify(report, null, 2), 'utf-8');

console.log('\n================ EXPORT COMPLETE ================');
console.log(`✓ Saved detailed JSON export to seo-audit-export.json`);
console.log(`- 301 Redirect Rules: ${redirects.length}`);
console.log(`- Noindexed Pages (Crawl-budget preserved): ${noindexed.length}`);
console.log(`- Clean Canonical Sitemap URLs: ${totalSitemapCount}`);
console.log('=================================================');
