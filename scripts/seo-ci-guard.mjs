import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { onRequest } from '../functions/[[path]].js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const sitemapIndexPath = path.resolve(rootDir, 'public/sitemap.xml');
const redirectsPath = path.resolve(rootDir, 'public/_redirects');

console.log('🛡️ Running Automated Technical SEO CI Guard...');

let exitCode = 0;
const errors = [];
const warnings = [];

// 1. Verify Sitemap Index & Sub-Sitemaps
if (!fs.existsSync(sitemapIndexPath)) {
  console.error('❌ Sitemap index missing at public/sitemap.xml');
  process.exit(1);
}

const sitemapLocs = [];
const sitemapIndexXml = fs.readFileSync(sitemapIndexPath, 'utf-8');
const subMatches = [...sitemapIndexXml.matchAll(/<loc>(https:\/\/findmybschool\.com\/(sitemap-[^<]+\.xml))<\/loc>/g)];

if (subMatches.length === 0) {
  errors.push('No sub-sitemaps found in sitemap.xml');
} else {
  for (const m of subMatches) {
    const subFilename = m[2];
    const subFilePath = path.resolve(rootDir, 'public', subFilename);
    if (!fs.existsSync(subFilePath)) {
      errors.push(`Sub-sitemap file missing: ${subFilename}`);
      continue;
    }
    const subXml = fs.readFileSync(subFilePath, 'utf-8');
    const locs = [...subXml.matchAll(/<loc>(https:\/\/findmybschool\.com[^<]*)<\/loc>/g)].map(x => x[1]);
    console.log(`  ✓ ${subFilename}: ${locs.length} URLs`);
    sitemapLocs.push(...locs);
  }
}

console.log(`📋 Total sitemap URLs to validate: ${sitemapLocs.length}`);

// Check for duplicates in sitemaps
const seenLocs = new Set();
const duplicateLocs = [];
for (const loc of sitemapLocs) {
  if (seenLocs.has(loc)) {
    duplicateLocs.push(loc);
  }
  seenLocs.add(loc);
}
if (duplicateLocs.length > 0) {
  errors.push(`Duplicate URLs in sitemaps: ${duplicateLocs.join(', ')}`);
}

// 2. Load Redirect Rules
const redirectRules = new Map();
if (fs.existsSync(redirectsPath)) {
  const lines = fs.readFileSync(redirectsPath, 'utf-8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const parts = trimmed.split(/\s+/);
    if (parts.length >= 2) {
      redirectRules.set(parts[0], parts[1]);
    }
  }
}

// 3. Validate every Sitemap URL
console.log('\n🔍 Verifying all sitemap URLs for HTTP 200, self-canonicals, and noindex absence...');

for (const fullUrl of sitemapLocs) {
  const parsed = new URL(fullUrl);
  const routePath = parsed.pathname;

  // A. Check for spaces or %20
  if (fullUrl.includes('%20') || fullUrl.includes(' ')) {
    errors.push(`Sitemap URL contains space or %20: ${fullUrl}`);
  }

  // B. Check if sitemap URL is listed in redirects
  if (redirectRules.has(routePath) || redirectRules.has(routePath + '/')) {
    errors.push(`Sitemap URL is redirected in _redirects: ${fullUrl}`);
  }

  // C. Check corresponding static HTML file in dist/
  const cleanPath = routePath === '/' ? 'index' : routePath.replace(/^\//, '').replace(/\/$/, '');
  const htmlFile = path.resolve(distDir, `${cleanPath}.html`);

  if (!fs.existsSync(htmlFile)) {
    errors.push(`Missing HTML file for sitemap URL: ${fullUrl} (expected ${htmlFile})`);
    continue;
  }

  const html = fs.readFileSync(htmlFile, 'utf-8');

  // D. Verify NO noindex directive in sitemap URL
  if (html.includes('content="noindex') || html.includes("content='noindex")) {
    errors.push(`Sitemap URL contains NOINDEX directive: ${fullUrl} (file: ${cleanPath}.html)`);
  }

  // E. Verify self-referencing canonical
  const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  if (!canonicalMatch) {
    errors.push(`Missing canonical tag in ${cleanPath}.html`);
  } else {
    const canonicalHref = canonicalMatch[1];
    if (canonicalHref !== fullUrl) {
      errors.push(`Canonical mismatch in ${cleanPath}.html: found "${canonicalHref}", expected "${fullUrl}"`);
    }
  }

  // F. Test Edge Request resolution
  const mockContext = {
    request: new Request(fullUrl, { headers: { host: 'findmybschool.com' } }),
    env: {
      ASSETS: {
        fetch: async () => ({ status: 200 })
      }
    },
    next: async () => new Response('static', { status: 200 })
  };

  const res = await onRequest(mockContext);
  if (res.status !== 200) {
    errors.push(`Sitemap URL does not return HTTP 200 at edge: ${fullUrl} returned HTTP ${res.status} [Location: ${res.headers.get('location') || 'NONE'}]`);
  }
}

// 4. Validate Redirects for 0 Chains, 0 Loops, and Valid Targets
console.log('\n🔄 Verifying all redirect rules for single-hop resolution and valid targets...');

for (const [sourcePath, targetPath] of redirectRules) {
  if (sourcePath.includes('*') || sourcePath.startsWith('/admin')) continue;

  const testUrl = `https://findmybschool.com${sourcePath}`;
  const mockContext = {
    request: new Request(testUrl, { headers: { host: 'findmybschool.com' } }),
    env: {
      ASSETS: {
        fetch: async (req) => {
          const u = new URL(req.url);
          const p = u.pathname.replace(/^\//, '');
          const f = path.resolve(distDir, p);
          if (fs.existsSync(f)) return { status: 200 };
          return { status: 404 };
        }
      }
    },
    next: async () => new Response('static', { status: 200 })
  };

  const res = await onRequest(mockContext);
  if (res.status !== 301) {
    warnings.push(`Redirect rule ${sourcePath} returned HTTP ${res.status} instead of 301`);
  } else {
    const loc = res.headers.get('location');
    const locUrl = new URL(loc);
    const finalPath = locUrl.pathname;

    // Check if target redirects again (chain detection)
    const secondMockContext = {
      request: new Request(loc, { headers: { host: 'findmybschool.com' } }),
      env: {
        ASSETS: {
          fetch: async () => ({ status: 200 })
        }
      },
      next: async () => new Response('static', { status: 200 })
    };
    const secondRes = await onRequest(secondMockContext);
    if (secondRes.status === 301 || secondRes.status === 302) {
      errors.push(`Redirect chain detected: ${sourcePath} -> ${loc} -> ${secondRes.headers.get('location')}`);
    }

    // Check if target is a 404
    const targetFile = finalPath === '/' ? 'index.html' : `${finalPath.replace(/^\//, '')}.html`;
    const fullTargetFile = path.resolve(distDir, targetFile);
    if (!fs.existsSync(fullTargetFile)) {
      errors.push(`Redirect points to non-existent HTML file (404): ${sourcePath} -> ${loc}`);
    }
  }
}

// 5. Output Summary
console.log('\n================ CI GUARD SUMMARY ================');
console.log(`Total Sitemap URLs Validated: ${sitemapLocs.length}`);
console.log(`Total Redirect Rules Validated: ${redirectRules.size}`);
console.log(`Errors Found: ${errors.length}`);
console.log(`Warnings Found: ${warnings.length}`);

if (errors.length > 0) {
  console.error('\n❌ SEO CI GUARD FAILED WITH THE FOLLOWING ERRORS:');
  errors.forEach(e => console.error(`  - ${e}`));
  process.exit(1);
} else {
  console.log('\n✅ ALL TECHNICAL SEO CHECKS PASSED:');
  console.log('  ✓ 100% of sitemap URLs return HTTP 200 directly at edge');
  console.log('  ✓ 100% of sitemap URLs have matching self-referencing canonical tags');
  console.log('  ✓ 0 sitemap URLs contain noindex directives');
  console.log('  ✓ 0 sitemap URLs have redirects, %20, or spaces');
  console.log('  ✓ 0 redirect chains or loops detected');
  console.log('  ✓ 0 redirects point to 404 pages');
  process.exit(0);
}
