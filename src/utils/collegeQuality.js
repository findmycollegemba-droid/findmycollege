/**
 * Shared SEO Quality & Verification Helpers
 * Single source of truth used by prerender-seo.mjs, generate-sitemap.mjs, and seoHelper.js
 */

export const SYNTHETIC_METRIC_CLUSTERS = new Set([
  '₹4.8 Lakhs|₹6.2 LPA|₹13.6 LPA',
  '₹2.2 Lakhs|₹6.8 LPA|₹15.0 LPA',
  '₹5.5 Lakhs|₹7.6 LPA|₹16.7 LPA',
  '₹1.8 Lakhs|₹9.2 LPA|₹20.2 LPA'
]);

/**
 * Returns true if the college record contains distinct, individually curated metrics
 * (rather than bulk-cloned placeholder fee/placement clusters).
 */
export function isVerifiedCollege(college) {
  if (!college) return false;
  if (college.nirfRank) return true;
  if (college.officialWebsite) return true;
  const key = `${college.fees || ''}|${college.avgSalary || ''}|${college.highestSalary || ''}`;
  return !SYNTHETIC_METRIC_CLUSTERS.has(key);
}

/**
 * Normalizes raw city names to canonical URL slugs.
 */
export function normalizeCitySlug(rawCity) {
  const raw = String(rawCity || '').toLowerCase().trim();
  const aliasMap = {
    'bangalore': 'bengaluru',
    'delhi': 'delhi-ncr',
    'new delhi': 'delhi-ncr',
    'gurgaon': 'gurugram',
    'trichy': 'tiruchirappalli',
    'cochin': 'kochi'
  };
  const mapped = aliasMap[raw] || raw;
  return mapped.replace(/\s+/g, '-');
}

/**
 * Computes verified-college counts per normalized city slug.
 */
export function getVerifiedCityCounts(colleges = []) {
  const counts = {};
  for (const col of colleges) {
    if (!col || !col.city || !isVerifiedCollege(col)) continue;
    const slug = normalizeCitySlug(col.city);
    counts[slug] = (counts[slug] || 0) + 1;
  }
  return counts;
}

/**
 * Determines whether a city hub has enough verified colleges (>= 3) or is an official featured/AIU hub.
 */
export function isHighValueCitySlug(citySlug, verifiedCityCounts, featuredCitySlugs = new Set(), aiuCitySlugs = new Set()) {
  const slug = normalizeCitySlug(citySlug);
  return (verifiedCityCounts[slug] || 0) >= 3 || featuredCitySlugs.has(slug) || aiuCitySlugs.has(slug);
}

/**
 * Truncates an SEO title cleanly at word boundaries to <= maxLen characters (default 60).
 */
export function clampSeoTitle(rawTitle, maxLen = 60) {
  let t = String(rawTitle || '').trim();
  if (t.length <= maxLen) return t;
  t = t.replace(/\s*\|\s*FMBS$/i, '').replace(/\s*\|\s*FindMyBSchool$/i, '').trim();
  if (t.length <= maxLen) return t;
  const cut = t.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 20 ? cut.slice(0, lastSpace) : cut).trim();
}

/**
 * Truncates an SEO meta description cleanly at word boundaries to <= maxLen characters (default 155).
 */
export function clampSeoDescription(rawDesc, maxLen = 155) {
  let d = String(rawDesc || '').trim();
  if (d.length <= maxLen) return d;
  const cut = d.slice(0, maxLen - 3);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim() + '...';
}
