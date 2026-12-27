/**
 * Cloudflare Pages Function Middleware
 * Handles:
 * 1. Single-hop 301 Permanent Redirects:
 *    - HTTP -> HTTPS (via cf-visitor, x-forwarded-proto, and url.protocol)
 *    - WWW -> non-WWW (findmybschool.com)
 *    - Uppercase path normalization to lowercase (e.g. /Colleges -> /colleges)
 *    - Trailing slash removal (e.g. /colleges/iim-ahmedabad/ -> /colleges/iim-ahmedabad, except root /)
 *    - Legacy query-string parameters:
 *      * /?page=colleges&id=<slug> -> /colleges/<slug>
 *      * /?page=exams&exam=<x> -> /exams/<x>
 *      * /?page=blog&id=<slug> -> /blog/<slug>
 *      * /?page=programs&sub=<x> -> /programs/<x>
 *      * /?page=scholarships&id=<slug> -> /scholarships/<slug>
 *      * /?page=mock-test&id=<slug> -> /mock-test/<slug>
 *      * /?page=tools&sub=xat -> /tools/xat-percentile-calculator
 *      * /?page=tools -> /tools/cat-college-predictor
 *      * /colleges?id=<slug> -> /colleges/<slug>
 *      * /exams?exam=<x> -> /exams/<x>
 *      * /blog?id=<slug> -> /blog/<slug>
 *    - Duplicate college slugs and aliases:
 *      * /colleges/imi-delhi -> /colleges/imi-new-delhi
 *      * /colleges/indus-business-academy-bangalore -> /colleges/iba-bangalore
 *      * /colleges/upes-dehradun -> /colleges/upes-school-of-business-dehradun
 *      * /colleges/noida-institute-of-engineering-technology -> /colleges/niet-greater-noida
 *      * /colleges/lovely-professional-phagwara -> /colleges/lpu-mittal-school-of-business
 *      * /colleges/maharishi-markandeshwar-ambala -> /colleges/maharishi-markandeshwar-university-ambala
 *      * /colleges/sjmsom-iit-bombay -> /colleges/iit-bombay-sjmsom
 *      * /colleges/k-j-somaiya-mumbai -> /colleges/kj-somaiya-mumbai
 *      * /colleges/city/delhi -> /colleges/city/delhi-ncr
 *    - Legacy calculator & utility routes:
 *      * /cat-score-calculator, /tools/cat-score-calculator -> /tools/cat-college-predictor
 *      * /scholarship -> /scholarships, /free-mock-test -> /mock-test, /search -> /colleges
 * 2. Flat .html asset resolution from ASSETS returning 200 OK without trailing-slash redirects.
 * 3. Enforces X-Robots-Tag: noindex, nofollow on all 404 responses.
 */

const EXACT_REDIRECTS = {
  // Duplicate / alias college slugs
  '/colleges/imi-delhi': '/colleges/imi-new-delhi',
  '/colleges/iift-new-delhi': '/colleges/iift-delhi',
  '/colleges/sjmsom-iit-bombay': '/colleges/iit-bombay-sjmsom',
  '/colleges/k-j-somaiya-mumbai': '/colleges/kj-somaiya-mumbai',
  '/colleges/city': '/colleges',
  '/colleges/exam': '/exams',
  '/colleges/city/delhi': '/colleges/city/delhi-ncr',
  '/colleges/city/new-delhi': '/colleges/city/delhi-ncr',
  '/colleges/city/bangalore': '/colleges/city/bengaluru',
  '/colleges/city/gurgaon': '/colleges/city/gurugram',
  '/colleges/city/trichy': '/colleges/city/tiruchirappalli',
  '/colleges/city/cochin': '/colleges/city/kochi',
  '/colleges/indus-business-academy-bangalore': '/colleges/iba-bangalore',
  '/colleges/upes-dehradun': '/colleges/upes-school-of-business-dehradun',
  '/colleges/noida-institute-of-engineering-technology': '/colleges/niet-greater-noida',
  '/colleges/lovely-professional-phagwara': '/colleges/lpu-mittal-school-of-business',
  '/colleges/maharishi-markandeshwar-ambala': '/colleges/maharishi-markandeshwar-university-ambala',

  // Calculator & tools redirects
  '/tools': '/tools/cat-college-predictor',
  '/tools/cat': '/tools/cat-college-predictor',
  '/cat-score-calculator': '/tools/cat-college-predictor',
  '/tools/cat-score-calculator': '/tools/cat-college-predictor',
  '/cat-percentile-calculator': '/tools/cat-college-predictor',
  '/tools/cat-percentile-calculator': '/tools/cat-college-predictor',
  '/cat-response-sheet-calculator': '/tools/cat-college-predictor',
  '/cat-calculator': '/tools/cat-college-predictor',
  '/tools/xat': '/tools/xat-percentile-calculator',
  '/tools/xat-score-calculator': '/tools/xat-percentile-calculator',
  '/xat-percentile-calculator': '/tools/xat-percentile-calculator',
  '/xat-score-calculator': '/tools/xat-percentile-calculator',
  '/xat-response-sheet-calculator': '/tools/xat-percentile-calculator',
  '/xlri-cutoff-predictor': '/tools/xat-percentile-calculator',
  '/xat-calculator': '/tools/xat-percentile-calculator',
  '/tools/cmat': '/tools/cmat-percentile-calculator',
  '/tools/cmat-score-calculator': '/tools/cmat-percentile-calculator',
  '/tools/snap': '/tools/snap-score-calculator',
  '/tools/snap-percentile-calculator': '/tools/snap-score-calculator',
  '/tools/nmat': '/tools/nmat-score-predictor',
  '/tools/nmat-score-calculator': '/tools/nmat-score-predictor',

  // Core aliases & legacy paths
  '/programs/all': '/programs',
  '/scholarship': '/scholarships',
  '/free-mock-test': '/mock-test',
  '/mock-test/dec-mat-mock-test-free': '/mock-test/feb-mat-mock-test-free',
  '/free-mock-test/mat': '/mock-test/feb-mat-mock-test-free',
  '/free-mock-test/mat-2026': '/mock-test/feb-mat-mock-test-free',
  '/mock-test/mat': '/mock-test/feb-mat-mock-test-free',
  '/mock-test/mat-2026': '/mock-test/feb-mat-mock-test-free',
  '/dec-mat-mock-test-free': '/mock-test/feb-mat-mock-test-free',
  '/terms-and-conditions': '/terms',
  '/privacy-policy': '/privacy',
  '/aiu-approved-colleges': '/aiu-approved-campuses',
  '/aiu-approved-campus': '/aiu-approved-campuses',
  '/aiu-approved-campuses/all': '/aiu-approved-campuses',
  '/aiu-approved-campuses/pan-india': '/aiu-approved-campuses',
  '/aiu-approved-colleges/delhi': '/aiu-approved-campuses/delhi-ncr',
  '/aiu-approved-campuses/delhi': '/aiu-approved-campuses/delhi-ncr',
  '/aiu-approved-colleges/new-delhi': '/aiu-approved-campuses/delhi-ncr',
  '/aiu-approved-campuses/new-delhi': '/aiu-approved-campuses/delhi-ncr',
  '/aiu-approved-colleges/gurgaon': '/aiu-approved-campuses/delhi-ncr',
  '/aiu-approved-campuses/gurgaon': '/aiu-approved-campuses/delhi-ncr',
  '/aiu-approved-colleges/noida': '/aiu-approved-campuses/delhi-ncr',
  '/aiu-approved-campuses/noida': '/aiu-approved-campuses/delhi-ncr',
  '/aiu-approved-colleges/bengaluru': '/aiu-approved-campuses/bangalore',
  '/aiu-approved-campuses/bengaluru': '/aiu-approved-campuses/bangalore',
  '/aiu-approved-colleges/bangalore': '/aiu-approved-campuses/bangalore',
  '/search': '/colleges'
};

export async function onRequest(context) {
  const url = new URL(context.request.url);

  // Never redirect or rewrite API routes (301 redirects convert POST into GET -> 405)
  if (url.pathname.toLowerCase().startsWith('/api/')) {
    return context.next();
  }

  // Handle /admin proxy redirects (since worker runs first on /*)
  const lowerAdminPath = url.pathname.toLowerCase().replace(/\/+$/, '');
  if (lowerAdminPath === '/admin') {
    return Response.redirect('https://crm-admin.findmycollege-mba.workers.dev/admin', 302);
  }
  if (lowerAdminPath.startsWith('/admin/')) {
    const splat = url.pathname.slice('/admin/'.length);
    return Response.redirect(`https://crm-admin.findmycollege-mba.workers.dev/admin/${splat}`, 302);
  }

  let redirectNeeded = false;

  // 1. Force HTTPS (prefer authoritative cf-visitor scheme to avoid proxy self-redirect loops)
  let cfScheme = null;
  const cfVisitor = context.request.headers.get('cf-visitor');
  if (cfVisitor) {
    try {
      const parsed = JSON.parse(cfVisitor);
      if (parsed && typeof parsed.scheme === 'string') {
        cfScheme = parsed.scheme.toLowerCase();
      }
    } catch (_) {}
  }
  const xForwardedProto = (context.request.headers.get('x-forwarded-proto') || '').split(',')[0].trim().toLowerCase();
  const isHttp = cfScheme ? cfScheme === 'http' : (url.protocol === 'http:' || xForwardedProto === 'http');
  if (isHttp) {
    url.protocol = 'https:';
    redirectNeeded = true;
  }

  // 2. Force non-www host (findmybschool.com)
  if (url.hostname.startsWith('www.')) {
    url.hostname = url.hostname.replace(/^www\./, '');
    redirectNeeded = true;
  }

  // 3. Normalize uppercase path to lowercase (paths only, preserving query strings)
  if (url.pathname !== url.pathname.toLowerCase()) {
    url.pathname = url.pathname.toLowerCase();
    redirectNeeded = true;
  }

  // 3b. Collapse multiple consecutive slashes (e.g. /colleges//iim-ahmedabad -> /colleges/iim-ahmedabad)
  if (/\/{2,}/.test(url.pathname)) {
    url.pathname = url.pathname.replace(/\/{2,}/g, '/');
    redirectNeeded = true;
  }

  // 4. Trailing slash normalization for paths (except root /)
  if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
    url.pathname = url.pathname.replace(/\/+$/, '');
    redirectNeeded = true;
  }

  // 4b. Direct .html extension normalization to clean canonical URL (e.g. /colleges.html -> /colleges, /colleges/index.html -> /colleges)
  if (url.pathname.endsWith('/index.html')) {
    url.pathname = url.pathname.slice(0, -'/index.html'.length) || '/';
    redirectNeeded = true;
  } else if (url.pathname.endsWith('.html') && url.pathname !== '/404.html') {
    url.pathname = url.pathname.replace(/\.html$/, '');
    if (url.pathname === '/index') url.pathname = '/';
    redirectNeeded = true;
  }

  // 4c. Direct space & percent-encoded normalization to clean kebab-case (e.g. /colleges/city/cooch%20behar -> /colleges/city/cooch-behar)
  if (url.pathname.includes('%20') || url.pathname.includes(' ')) {
    url.pathname = url.pathname
      .replace(/(?:%20|\s)+(?=\/|$)/g, '')
      .replace(/(?:%20|\s)+/g, '-') || '/';
    redirectNeeded = true;
  }

  // 5. Handle legacy query-string redirects (?page=... and /section?id=...)
  if (url.searchParams.has('page')) {
    const page = (url.searchParams.get('page') || '').toLowerCase().trim();
    const id = url.searchParams.get('id');
    const exam = url.searchParams.get('exam');
    const sub = url.searchParams.get('sub');
    const tool = url.searchParams.get('tool');
    const city = url.searchParams.get('city');
    const type = url.searchParams.get('type');

    const toSlug = (val) => encodeURIComponent(String(val).trim().replace(/^\/+|\/+$/g, '').toLowerCase().replace(/\s+/g, '-'));

    if (page === 'home' || page === 'index' || page === '') {
      url.pathname = '/';
    } else if (page === 'colleges') {
      if (id) {
        url.pathname = `/colleges/${toSlug(id)}`;
      } else if (city) {
        url.pathname = `/colleges/city/${toSlug(city)}`;
      } else if (exam) {
        url.pathname = `/colleges/exam/${toSlug(exam)}`;
      } else if (type && (type.toLowerCase() === 'mba' || type.toLowerCase() === 'pgdm')) {
        url.pathname = `/colleges/${type.toLowerCase()}`;
      } else {
        url.pathname = '/colleges';
      }
    } else if (page === 'exams') {
      const examTarget = exam || id;
      if (examTarget) {
        url.pathname = `/exams/${toSlug(examTarget)}`;
      } else {
        url.pathname = '/exams';
      }
    } else if (page === 'blog') {
      if (id) {
        url.pathname = `/blog/${toSlug(id)}`;
      } else {
        url.pathname = '/blog';
      }
    } else if (page === 'programs') {
      if (sub) {
        url.pathname = `/programs/${toSlug(sub)}`;
      } else {
        url.pathname = '/programs';
      }
    } else if (page === 'scholarships' || page === 'scholarship') {
      if (id) {
        url.pathname = `/scholarships/${toSlug(id)}`;
      } else {
        url.pathname = '/scholarships';
      }
    } else if (page === 'mock-test' || page === 'free-mock-test') {
      if (id) {
        const cleanId = id.trim().replace(/^\/+|\/+$/g, '').toLowerCase().replace(/\s+/g, '-');
        if (cleanId === 'mat' || cleanId === 'mat-2026' || cleanId === 'dec-mat-mock-test-free') {
          url.pathname = '/mock-test/feb-mat-mock-test-free';
        } else {
          url.pathname = `/mock-test/${encodeURIComponent(cleanId)}`;
        }
      } else {
        url.pathname = '/mock-test';
      }
    } else if (page === 'tools') {
      const t = (sub || tool || '').toLowerCase().trim();
      if (t === 'xat') {
        url.pathname = '/tools/xat-percentile-calculator';
      } else if (t === 'cmat') {
        url.pathname = '/tools/cmat-percentile-calculator';
      } else if (t === 'snap') {
        url.pathname = '/tools/snap-score-calculator';
      } else if (t === 'nmat') {
        url.pathname = '/tools/nmat-score-predictor';
      } else {
        url.pathname = '/tools/cat-college-predictor';
      }
    } else if (page === 'aiu-approved-campuses' || page === 'aiu-approved-colleges') {
      const aiuCity = city || sub;
      if (aiuCity) {
        url.pathname = `/aiu-approved-campuses/${toSlug(aiuCity)}`;
      } else {
        url.pathname = '/aiu-approved-campuses';
      }
    } else if (page === 'contact') {
      url.pathname = '/contact';
    } else if (page === 'terms' || page === 'terms-and-conditions') {
      url.pathname = '/terms';
    } else if (page === 'privacy' || page === 'privacy-policy') {
      url.pathname = '/privacy';
    } else if (page === 'ai-chat') {
      url.pathname = '/ai-chat';
    } else if (/^[a-z0-9-]+$/i.test(page)) {
      url.pathname = `/${page.toLowerCase()}`;
    } else {
      url.pathname = '/';
    }

    // Strip legacy parameters
    url.searchParams.delete('page');
    url.searchParams.delete('id');
    url.searchParams.delete('exam');
    url.searchParams.delete('sub');
    url.searchParams.delete('tool');
    url.searchParams.delete('city');
    url.searchParams.delete('type');
    redirectNeeded = true;
  } else if (url.pathname === '/colleges' && url.searchParams.has('id')) {
    const id = url.searchParams.get('id');
    if (id) {
      url.pathname = `/colleges/${encodeURIComponent(id.trim().replace(/^\/+|\/+$/g, '').toLowerCase().replace(/\s+/g, '-'))}`;
      url.searchParams.delete('id');
      redirectNeeded = true;
    }
  } else if (url.pathname === '/colleges' && url.searchParams.has('city')) {
    const city = url.searchParams.get('city');
    if (city) {
      url.pathname = `/colleges/city/${encodeURIComponent(city.trim().replace(/^\/+|\/+$/g, '').toLowerCase().replace(/\s+/g, '-'))}`;
      url.searchParams.delete('city');
      redirectNeeded = true;
    }
  } else if (url.pathname === '/colleges' && url.searchParams.has('type')) {
    const type = url.searchParams.get('type');
    if (type && (type.toLowerCase() === 'mba' || type.toLowerCase() === 'pgdm')) {
      url.pathname = `/colleges/${type.toLowerCase()}`;
      url.searchParams.delete('type');
      redirectNeeded = true;
    }
  } else if (url.pathname === '/exams' && (url.searchParams.has('exam') || url.searchParams.has('id'))) {
    const ex = url.searchParams.get('exam') || url.searchParams.get('id');
    if (ex) {
      url.pathname = `/exams/${encodeURIComponent(ex.trim().replace(/^\/+|\/+$/g, '').toLowerCase().replace(/\s+/g, '-'))}`;
      url.searchParams.delete('exam');
      url.searchParams.delete('id');
      redirectNeeded = true;
    }
  } else if (url.pathname === '/blog' && url.searchParams.has('id')) {
    const bId = url.searchParams.get('id');
    if (bId) {
      url.pathname = `/blog/${encodeURIComponent(bId.trim().replace(/^\/+|\/+$/g, '').toLowerCase().replace(/\s+/g, '-'))}`;
      url.searchParams.delete('id');
      redirectNeeded = true;
    }
  }

  // 6. Multi-hop chain collapsing & path redirects (resolves all chains in a single hop)
  for (let hop = 0; hop < 3; hop++) {
    let changed = false;
    if (EXACT_REDIRECTS[url.pathname]) {
      url.pathname = EXACT_REDIRECTS[url.pathname];
      redirectNeeded = true;
      changed = true;
    } else if (url.pathname.startsWith('/free-mock-test/')) {
      url.pathname = url.pathname.replace('/free-mock-test/', '/mock-test/');
      redirectNeeded = true;
      changed = true;
    } else if (url.pathname.startsWith('/aiu-approved-colleges/')) {
      url.pathname = url.pathname.replace('/aiu-approved-colleges/', '/aiu-approved-campuses/');
      redirectNeeded = true;
      changed = true;
    } else if (url.pathname.startsWith('/terms-and-conditions/')) {
      url.pathname = '/terms';
      redirectNeeded = true;
      changed = true;
    } else if (url.pathname.startsWith('/privacy-policy/')) {
      url.pathname = '/privacy';
      redirectNeeded = true;
      changed = true;
    } else if (url.pathname.startsWith('/search/')) {
      url.pathname = '/colleges';
      redirectNeeded = true;
      changed = true;
    }
    if (!changed) break;
  }

  // Perform single consolidated 301 Permanent Redirect if any normalization was needed (guard against self-redirects)
  if (redirectNeeded && url.toString() !== context.request.url) {
    return Response.redirect(url.toString(), 301);
  }

  // Enforce HTTP 404 + noindex on direct requests to /404 or /404.html
  if ((url.pathname === '/404' || url.pathname === '/404.html') && context.env && context.env.ASSETS) {
    try {
      const notFoundRes = await context.env.ASSETS.fetch(new Request(new URL('/404.html', url.origin), {
        method: context.request.method === 'HEAD' ? 'HEAD' : 'GET',
        headers: context.request.headers
      }));
      const headers = new Headers(notFoundRes.headers);
      headers.set('X-Robots-Tag', 'noindex, nofollow');
      return new Response(notFoundRes.body, {
        status: 404,
        statusText: 'Not Found',
        headers
      });
    } catch (_) {}
  }

  const isSearchQuery = (url.pathname === '/colleges' || url.pathname === '/') && (url.searchParams.has('search') || url.searchParams.has('q'));

  // 7. Direct flat .html asset resolution for clean routes:
  // Fetches /cleanPath.html directly from ASSETS to return 200 OK directly
  if (context.env && context.env.ASSETS && !url.pathname.includes('.')) {
    try {
      const cleanPath = url.pathname === '/' ? '/index' : url.pathname;
      const assetUrl = new URL(`${cleanPath}.html`, url.origin);
      const assetReq = new Request(assetUrl, {
        method: context.request.method === 'HEAD' ? 'HEAD' : 'GET',
        headers: context.request.headers
      });
      const assetRes = await context.env.ASSETS.fetch(assetReq);
      if (assetRes && assetRes.status === 200) {
        if (url.pathname === '/ai-chat' || isSearchQuery) {
          const newHeaders = new Headers(assetRes.headers);
          newHeaders.set('X-Robots-Tag', 'noindex, follow');
          return new Response(assetRes.body, {
            status: 200,
            statusText: assetRes.statusText,
            headers: newHeaders
          });
        }
        return assetRes;
      }
    } catch (e) {
      // Fall through to context.next() if asset fetch fails
    }
  }

  // Pass through to static assets
  const response = await context.next();

  // 8. If 404, enforce strict X-Robots-Tag: noindex, nofollow and return 404 status
  if (response.status === 404) {
    const newHeaders = new Headers(response.headers);
    newHeaders.set('X-Robots-Tag', 'noindex, nofollow');
    return new Response(response.body, {
      status: 404,
      statusText: response.statusText,
      headers: newHeaders
    });
  }

  // 9. Enforce X-Robots-Tag: noindex, follow on private utility pages like /ai-chat
  if (url.pathname === '/ai-chat') {
    const newHeaders = new Headers(response.headers);
    newHeaders.set('X-Robots-Tag', 'noindex, follow');
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: newHeaders
    });
  }

  return response;
}
