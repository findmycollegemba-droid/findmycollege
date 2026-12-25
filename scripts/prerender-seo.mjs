import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { COLLEGES_DATA } from '../src/data/collegesData.js';
import { EXAMS_DATA } from '../src/data/examsData.js';
import { BLOGS_DATA } from '../src/data/blogsData.js';
import { SCHOLARSHIPS_DATA } from '../src/data/scholarshipsData.js';
import { MOCK_TESTS } from '../src/data/mockTestsData.js';
import { CITY_INFOGRAPHICS_DATA } from '../src/data/cityInfographicsData.js';
import { AIU_OFFICIAL_LIST } from '../src/data/aiuOfficialData.js';
import { parseMarkdown } from '../src/pages/blog.js';
import {
  isVerifiedCollege,
  normalizeCitySlug,
  getVerifiedCityCounts,
  isHighValueCitySlug
} from '../src/utils/collegeQuality.js';
import {
  COMMON_HEADER,
  COMMON_FOOTER,
  generateExamBodyHtml,
  generateMbaCollegesBodyHtml,
  generatePgdmCollegesBodyHtml,
  generateProgramsMbaBodyHtml,
  generateProgramsPgdmBodyHtml,
  generateProgramsOnlineMbaBodyHtml,
  generateProgramsCompareBodyHtml,
  generateExamsDirectoryBodyHtml,
  generateXatCalculatorBodyHtml,
  generateCmatCalculatorBodyHtml,
  generateSnapCalculatorBodyHtml,
  generateNmatPredictorBodyHtml,
  generateCollegesDirectoryBodyHtml,
  generateScholarshipsDirectoryBodyHtml,
  generateMockTestsDirectoryBodyHtml,
  generateAiuCampusesDirectoryBodyHtml,
  generateProgramsIndexBodyHtml,
  generateProgramsSpecializationsBodyHtml,
  generateProgramsRoiBodyHtml,
  generateContactBodyHtml,
  generateTermsBodyHtml,
  generatePrivacyBodyHtml,
  generateHomepageBodyHtml,
  generateBlogsDirectoryBodyHtml
} from './prerender-helpers.mjs';
import {
  COMPARISON_PAIRS,
  EXAM_CLUSTER_CONFIGS,
  generateAdmissions2027HubBodyHtml,
  generateCatPercentileHubBodyHtml,
  generateLowFeesMbaBodyHtml,
  generateLowPercentileMbaBodyHtml,
  generateExamCollegesLandingBodyHtml,
  generateCompareHubBodyHtml,
  generateCollegeComparisonBodyHtml
} from './prerender-growth-helpers.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const templatePath = path.resolve(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('❌ dist/index.html does not exist. Please run "vite build" first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf-8');
const BASE_URL = 'https://findmybschool.com';
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.png`;

const cityTitles = {
  'all': 'AIU Approved MBA Campuses in India (2027-29) | FMBS',
  'pan-india': 'All 121 AIU Approved MBA Colleges in India | FMBS',
  'delhi-ncr': 'AIU Approved MBA Colleges in Delhi NCR (2027-29) | FMBS',
  'pune': 'AIU Approved MBA Colleges in Pune: Fees & Cutoff | FMBS',
  'mumbai': 'AIU Approved MBA Colleges in Mumbai & Navi Mumbai | FMBS',
  'bangalore': 'AIU Approved MBA Colleges in Bangalore: Cutoffs | FMBS',
  'jaipur': 'AIU Approved MBA Colleges in Jaipur: Fees & Cutoffs',
  'kolkata': 'AIU Approved MBA Colleges in Kolkata: Fees & Placements',
  'dehradun': 'AIU Approved MBA Colleges in Dehradun: Fees & Ranking',
  'lucknow': 'AIU Approved MBA Colleges in Lucknow: Fees & Cutoffs',
  'indore': 'AIU Approved MBA Colleges in Indore: Fees & Placements'
};

const cityDescs = {
  'all': 'Explore verified business schools with official AIU MBA equivalence across Delhi NCR, Pune, Mumbai, Bangalore and Pan-India on FindMyBSchool.',
  'pan-india': 'Explore all 121 institutions holding official AIU MBA Equivalence across India, verified from the statutory AIU Gazette on FindMyBSchool.',
  'delhi-ncr': 'Compare 35 AIU-approved PGDM & 100+ MBA colleges in Delhi NCR (Noida, Gurgaon). Audited tuition fees, CAT/XAT cutoffs, and recent placement packages.',
  'pune': 'Explore 14 AIU-equivalent management institutes and 50+ colleges in Pune. Compare SIBM, Balaji, NIA, NIBM, fees, entrance cutoffs, and campus placements.',
  'mumbai': 'Find verified AIU-approved business schools and top colleges in Mumbai and Navi Mumbai. Audited 2-year fees, cutoff percentiles, and placement statistics.',
  'bangalore': 'Top AIU approved PGDM and MBA colleges in Bangalore. Tech, analytics, and consulting placement data, audited tuition fees, and admission criteria on FMBS.',
  'jaipur': 'AIU approved management colleges in Jaipur, Rajasthan. Compare Jaipuria Jaipur, IIHMR, IRM, audited fees, and pooled placement reports on FindMyBSchool.',
  'kolkata': 'Best AIU approved PGDM institutes and leading MBA colleges in Kolkata. Audited fees, cutoffs, and average salary packages across West Bengal.',
  'dehradun': 'Top business schools in Dehradun conferring statutory UGC MBA degrees. Compare UPES, Graphic Era, DIT, residential campus fees, and placements.',
  'lucknow': 'Explore top AIU approved management colleges in Lucknow. IIM Lucknow, Jaipuria Lucknow, university MBA fees, and placement reports on FMBS.',
  'indore': 'Verified AIU approved MBA & PGDM colleges in Indore. Compare IIM Indore, Jaipuria Indore, cutoffs, and placement packages on FindMyBSchool.'
};

const CITY_GEO_MAPPING = {
  'delhi-ncr': { region: 'IN-DL', placename: 'New Delhi, India', position: '28.6139;77.2090' },
  'new delhi': { region: 'IN-DL', placename: 'New Delhi, India', position: '28.6139;77.2090' },
  'delhi': { region: 'IN-DL', placename: 'New Delhi, India', position: '28.6139;77.2090' },
  'noida': { region: 'IN-UP', placename: 'Noida, Uttar Pradesh, India', position: '28.5355;77.3910' },
  'greater noida': { region: 'IN-UP', placename: 'Greater Noida, Uttar Pradesh, India', position: '28.4744;77.5040' },
  'gurgaon': { region: 'IN-HR', placename: 'Gurugram, Haryana, India', position: '28.4595;77.0266' },
  'gurugram': { region: 'IN-HR', placename: 'Gurugram, Haryana, India', position: '28.4595;77.0266' },
  'ghaziabad': { region: 'IN-UP', placename: 'Ghaziabad, Uttar Pradesh, India', position: '28.6692;77.4538' },
  'faridabad': { region: 'IN-HR', placename: 'Faridabad, Haryana, India', position: '28.4089;77.3178' },
  'mumbai': { region: 'IN-MH', placename: 'Mumbai, Maharashtra, India', position: '19.0760;72.8777' },
  'navi mumbai': { region: 'IN-MH', placename: 'Navi Mumbai, Maharashtra, India', position: '19.0330;73.0297' },
  'pune': { region: 'IN-MH', placename: 'Pune, Maharashtra, India', position: '18.5204;73.8567' },
  'bangalore': { region: 'IN-KA', placename: 'Bangalore, Karnataka, India', position: '12.9716;77.5946' },
  'bengaluru': { region: 'IN-KA', placename: 'Bangalore, Karnataka, India', position: '12.9716;77.5946' },
  'ahmedabad': { region: 'IN-GJ', placename: 'Ahmedabad, Gujarat, India', position: '23.0225;72.5714' },
  'kolkata': { region: 'IN-WB', placename: 'Kolkata, West Bengal, India', position: '22.5726;88.3639' },
  'jaipur': { region: 'IN-RJ', placename: 'Jaipur, Rajasthan, India', position: '26.9124;75.7873' },
  'lucknow': { region: 'IN-UP', placename: 'Lucknow, Uttar Pradesh, India', position: '26.8467;80.9462' },
  'indore': { region: 'IN-MP', placename: 'Indore, Madhya Pradesh, India', position: '22.7196;75.8577' },
  'dehradun': { region: 'IN-UT', placename: 'Dehradun, Uttarakhand, India', position: '30.3165;78.0322' },
  'hyderabad': { region: 'IN-TG', placename: 'Hyderabad, Telangana, India', position: '17.3850;78.4867' },
  'chennai': { region: 'IN-TN', placename: 'Chennai, Tamil Nadu, India', position: '13.0827;80.2707' },
  'chandigarh': { region: 'IN-CH', placename: 'Chandigarh, India', position: '30.7333;76.7794' },
  'bhubaneswar': { region: 'IN-OR', placename: 'Bhubaneswar, Odisha, India', position: '20.2961;85.8245' },
  'jamshedpur': { region: 'IN-JH', placename: 'Jamshedpur, Jharkhand, India', position: '22.8046;86.2029' },
  'ranchi': { region: 'IN-JH', placename: 'Ranchi, Jharkhand, India', position: '23.3441;85.3096' },
  'raipur': { region: 'IN-CT', placename: 'Raipur, Chhattisgarh, India', position: '21.2514;81.6296' },
  'nagpur': { region: 'IN-MH', placename: 'Nagpur, Maharashtra, India', position: '21.1458;79.0882' },
  'coimbatore': { region: 'IN-TN', placename: 'Coimbatore, Tamil Nadu, India', position: '11.0168;76.9558' },
  'trichy': { region: 'IN-TN', placename: 'Tiruchirappalli, Tamil Nadu, India', position: '10.7905;78.7047' },
  'tiruchirappalli': { region: 'IN-TN', placename: 'Tiruchirappalli, Tamil Nadu, India', position: '10.7905;78.7047' },
  'kozhikode': { region: 'IN-KL', placename: 'Kozhikode, Kerala, India', position: '11.2588;75.7804' },
  'cochin': { region: 'IN-KL', placename: 'Kochi, Kerala, India', position: '9.9312;76.2673' },
  'kochi': { region: 'IN-KL', placename: 'Kochi, Kerala, India', position: '9.9312;76.2673' },
  'shillong': { region: 'IN-ML', placename: 'Shillong, Meghalaya, India', position: '25.5788;91.8933' },
  'guwahati': { region: 'IN-AS', placename: 'Guwahati, Assam, India', position: '26.1445;91.7362' },
  'udaipur': { region: 'IN-RJ', placename: 'Udaipur, Rajasthan, India', position: '24.5854;73.7125' },
  'bhopal': { region: 'IN-MP', placename: 'Bhopal, Madhya Pradesh, India', position: '23.2599;77.4126' },
  'gwalior': { region: 'IN-MP', placename: 'Gwalior, Madhya Pradesh, India', position: '26.2183;78.1828' },
  'varanasi': { region: 'IN-UP', placename: 'Varanasi, Uttar Pradesh, India', position: '25.3176;82.9739' },
  'kanpur': { region: 'IN-UP', placename: 'Kanpur, Uttar Pradesh, India', position: '26.4499;80.3319' },
  'patna': { region: 'IN-BR', placename: 'Patna, Bihar, India', position: '25.5941;85.1376' },
  'goa': { region: 'IN-GA', placename: 'Goa, India', position: '15.2993;74.1240' }
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Base Schemas present in every graph (SEO, GEO, AEO)
const baseWebSiteSchema = {
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  'url': `${BASE_URL}/`,
  'name': 'FindMyBSchool',
  'alternateName': ['FMBS', 'Find My B-School India'],
  'description': 'India’s transparent MBA & PGDM college search engine, cutoffs, audited tuition fees, and percentile calculators.',
  'potentialAction': {
    '@type': 'SearchAction',
    'target': {
      '@type': 'EntryPoint',
      'urlTemplate': `${BASE_URL}/colleges?search={search_term_string}`
    },
    'query-input': 'required name=search_term_string'
  },
  'inLanguage': 'en-IN'
};

const baseOrgSchema = {
  '@type': 'EducationalOrganization',
  '@id': `${BASE_URL}/#organization`,
  'name': 'FindMyBSchool',
  'url': `${BASE_URL}/`,
  'logo': `${BASE_URL}/favicon.svg`,
  'description': 'Verified business school admissions guidance portal helping aspirants compare 600+ MBA & PGDM colleges with audited fees and placement data.',
  'address': {
    '@type': 'PostalAddress',
    'streetAddress': 'Connaught Place',
    'addressLocality': 'New Delhi',
    'addressRegion': 'Delhi',
    'postalCode': '110001',
    'addressCountry': 'IN'
  },
  'contactPoint': [
    {
      '@type': 'ContactPoint',
      'contactType': 'admissions and founder desk',
      'telephone': '+91-8800126446',
      'email': 'founder@findmybschool.com',
      'availableLanguage': ['English', 'Hindi']
    }
  ],
  'sameAs': [
    'https://www.linkedin.com/company/findmybschool',
    'https://www.youtube.com/@findmybschool',
    'https://www.instagram.com/findmybschool'
  ]
};

function generatePageHtml(meta, bodyHtml) {
  let html = template;

  // Enforce strict SERP limits: Title <= 60 chars, Description <= 155 chars (including HTML entity lengths)
  let pageTitle = (meta.title || '').trim();
  while (escapeHtml(pageTitle).length > 60 && pageTitle.length > 10) {
    if (pageTitle.endsWith(' | FMBS')) {
      pageTitle = pageTitle.slice(0, -7).trim();
      continue;
    }
    if (pageTitle.includes(': Fees & Cutoffs')) {
      pageTitle = pageTitle.replace(': Fees & Cutoffs', ' 2027');
      continue;
    }
    if (pageTitle.includes(': Fees & Cutoff')) {
      pageTitle = pageTitle.replace(': Fees & Cutoff', ' 2027');
      continue;
    }
    if (pageTitle.includes(': Fees & Placements')) {
      pageTitle = pageTitle.replace(': Fees & Placements', ' 2027');
      continue;
    }
    if (pageTitle.includes(' Admission 2027')) {
      pageTitle = pageTitle.replace(' Admission 2027', ' 2027');
      continue;
    }
    if (pageTitle.includes(' Admission & Fees 2027')) {
      pageTitle = pageTitle.replace(' Admission & Fees 2027', ' 2027');
      continue;
    }
    const lastSpace = pageTitle.lastIndexOf(' ');
    if (lastSpace > 10) {
      pageTitle = pageTitle.slice(0, lastSpace).trim();
    } else {
      pageTitle = pageTitle.slice(0, pageTitle.length - 1).trim();
    }
  }

  let pageDesc = (meta.description || '').trim();
  while (escapeHtml(pageDesc).length > 155 && pageDesc.length > 20) {
    const lastSpace = pageDesc.lastIndexOf(' ');
    if (lastSpace > 60) {
      pageDesc = pageDesc.slice(0, lastSpace).trim();
    } else {
      pageDesc = pageDesc.slice(0, pageDesc.length - 1).trim();
    }
  }

  // Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(pageTitle)}</title>`);

  // Replace Meta title
  html = html.replace(/<meta name="title" content=".*?" \/>/i, `<meta name="title" content="${escapeHtml(pageTitle)}" />`);

  // Replace Meta description
  html = html.replace(/<meta name="description" content=".*?" \/>/i, `<meta name="description" content="${escapeHtml(pageDesc)}" />`);

  // Replace Meta keywords if provided
  if (meta.keywords) {
    html = html.replace(/<meta name="keywords" content=".*?" \/>/i, `<meta name="keywords" content="${escapeHtml(meta.keywords)}" />`);
  }

  // Replace Canonical Link (self-referencing canonical to eliminate Search Console errors)
  html = html.replace(/<link rel="canonical" href=".*?" \/>/i, `<link rel="canonical" href="${meta.canonical}" />`);

  // Handle GEO meta tags (avoid false New Delhi tags on colleges/cities outside Delhi)
  const geoBlockRegex = /\s*<!-- GEO \/ Local Search Optimization Tags -->[\s\S]*?<meta name="ICBM" content=".*?" \/>/i;
  if (meta.geo) {
    const geoReplacement = `\n    <!-- GEO / Local Search Optimization Tags -->\n    <meta name="geo.region" content="${escapeHtml(meta.geo.region)}" />\n    <meta name="geo.placename" content="${escapeHtml(meta.geo.placename)}" />\n    <meta name="geo.position" content="${escapeHtml(meta.geo.position)}" />\n    <meta name="ICBM" content="${escapeHtml(meta.geo.position.replace(';', ', '))}" />`;
    html = html.replace(geoBlockRegex, geoReplacement);
  } else if (meta.canonical && !meta.canonical.endsWith('/contact') && meta.canonical !== `${BASE_URL}/` && !meta.canonical.includes('delhi')) {
    html = html.replace(geoBlockRegex, '');
  }

  // Robots directive (noindex for utility / private tools, index, follow for public pages)
  if (meta.noindex) {
    html = html.replace(/<meta name="robots" content=".*?" \/>/i, '<meta name="robots" content="noindex, follow" />');
  } else {
    html = html.replace(/<meta name="robots" content=".*?" \/>/i, '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />');
  }

  // Open Graph
  const ogImg = meta.image || DEFAULT_OG_IMAGE;
  html = html.replace(/<meta property="og:url" content=".*?" \/>/i, `<meta property="og:url" content="${meta.canonical}" />`);
  html = html.replace(/<meta property="og:title" content=".*?" \/>/i, `<meta property="og:title" content="${escapeHtml(pageTitle)}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/i, `<meta property="og:description" content="${escapeHtml(pageDesc)}" />`);
  html = html.replace(/<meta property="og:image" content=".*?" \/>/i, `<meta property="og:image" content="${ogImg}" />`);

  // Twitter Cards
  html = html.replace(/<meta name="twitter:url" content=".*?" \/>/i, `<meta name="twitter:url" content="${meta.canonical}" />`);
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/i, `<meta name="twitter:title" content="${escapeHtml(pageTitle)}" />`);
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/i, `<meta name="twitter:description" content="${escapeHtml(pageDesc)}" />`);
  html = html.replace(/<meta name="twitter:image" content=".*?" \/>/i, `<meta name="twitter:image" content="${ogImg}" />`);

  // Replace Schema JSON-LD if provided
  if (meta.schema) {
    const schemaJson = JSON.stringify(meta.schema, null, 2);
    html = html.replace(
      /<script id="schemaStructuredData" type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script id="schemaStructuredData" type="application/ld+json">\n${schemaJson}\n    </script>`
    );
  }

  // Replace <div id="app"> body content
  if (bodyHtml) {
    html = html.replace(/<div id="app">[\s\S]*?<\/div>\s*<\/body>/i, `<div id="app">\n${bodyHtml}\n    </div>\n  </body>`);
  }

  return html;
}

function writeStaticRoute(routePath, htmlContent) {
  const cleanPath = routePath.replace(/^\//, '').replace(/\/$/, '');
  
  if (!cleanPath) {
    // Root homepage: / -> dist/index.html
    fs.writeFileSync(path.resolve(distDir, 'index.html'), htmlContent, 'utf-8');
    return;
  }

  // Cloudflare Pages clean URLs standard:
  // Write flat .html files (e.g. dist/colleges.html, dist/colleges/iim-ahmedabad.html).
  // Cloudflare Pages serves [name].html cleanly as /[name] with HTTP 200 OK without
  // directory trailing-slash 307/308 redirects.
  const targetFile = path.resolve(distDir, `${cleanPath}.html`);
  const targetDir = path.dirname(targetFile);

  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  fs.writeFileSync(targetFile, htmlContent, 'utf-8');
}

console.log('🚀 Starting Pre-rendering for SEO, GEO, AEO, AIO & SXO Optimization...');
let count = 0;

// Remove stale duplicate/deprecated HTML files from dist if present
const staleFiles = [
  'colleges/indus-business-academy-bangalore.html',
  'colleges/upes-dehradun.html',
  'colleges/noida-institute-of-engineering-technology.html',
  'colleges/lovely-professional-phagwara.html',
  'colleges/maharishi-markandeshwar-ambala.html',
  'colleges/city/bangalore.html',
  'colleges/city/cooch%20behar.html',
  'colleges/city/fatehgarh%20sahib.html',
  'colleges/city/mandi%20gobindgarh.html',
  'colleges/city/sri%20ganganagar.html',
  'colleges/city/srinagar%20garhwal.html'
];
for (const sf of staleFiles) {
  const p = path.resolve(distDir, sf);
  if (fs.existsSync(p)) {
    fs.unlinkSync(p);
  }
}

// Initialize City Directory
const addedCities = new Set();
const allCities = [];

CITY_INFOGRAPHICS_DATA.forEach(c => {
  const raw = c.cityName.toLowerCase().trim();
  const cName = raw === 'bangalore' ? 'bengaluru' : raw;
  if (!addedCities.has(cName)) {
    addedCities.add(cName);
    allCities.push(cName === 'bengaluru' ? 'Bengaluru' : c.cityName);
  }
});

COLLEGES_DATA.forEach(col => {
  if (col.city) {
    const raw = col.city.toLowerCase().trim();
    const cName = raw === 'bangalore' ? 'bengaluru' : raw;
    if (!addedCities.has(cName)) {
      addedCities.add(cName);
      allCities.push(cName === 'bengaluru' ? 'Bengaluru' : col.city.trim());
    }
  }
});

// ==========================================
// 1. Core Landing & Directory Pages
// ==========================================
const coreRoutes = [
  {
    path: '/',
    title: 'FindMyBSchool: Top MBA Colleges, Fees & Cutoffs',
    description: 'Find your dream MBA & PGDM business school with FindMyBSchool. Compare 600+ verified B-schools, cutoffs, tuition fees, and placements with 0% scrapers.',
    h1: 'Find Top MBA & PGDM Colleges, Fees, Cutoffs, Scholarships & Exam Predictors',
    lead: 'FindMyBSchool helps MBA and PGDM aspirants evaluate 600+ verified Indian business schools with audited 2-year tuition fees, real CAT/XAT/CMAT cutoffs, and recent placement reports with 0% scrapers.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema
      ]
    }
  },
  {
    path: '/colleges',
    title: 'Explore 600+ Top MBA & PGDM Colleges in India | FMBS',
    description: 'Filter and compare 600+ top Indian business schools for 2027-29 admission by fees, NIRF rank, average CTC packages, CAT/XAT cutoffs, and city locations.',
    h1: 'Explore 600+ Verified MBA & PGDM Colleges in India',
    lead: 'Compare top management institutes by audited fees, placements, entrance exam cutoffs, and NIRF rankings with 0% scrapers.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/colleges#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Colleges Directory', 'item': `${BASE_URL}/colleges` }
          ]
        },
        {
          '@type': 'CollectionPage',
          '@id': `${BASE_URL}/colleges#collection`,
          'name': 'Directory of Verified MBA & PGDM Colleges in India',
          'url': `${BASE_URL}/colleges`,
          'description': 'Search and filter over 600 verified business schools across India by fees, cutoffs, and audited placements.'
        }
      ]
    }
  },
  {
    path: '/colleges/mba',
    title: 'Top University MBA Colleges in India: Fees & Cutoff | FMBS',
    description: 'Explore statutory UGC university MBA programs in India including FMS Delhi, JBIMS Mumbai, and top universities with audited fees and placements.',
    h1: 'Top University MBA Colleges in India',
    lead: 'Compare statutory UGC university MBA programs including FMS Delhi, JBIMS Mumbai, and top central universities.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/colleges/mba#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Colleges', 'item': `${BASE_URL}/colleges` },
            { '@type': 'ListItem', 'position': 3, 'name': 'University MBA Colleges', 'item': `${BASE_URL}/colleges/mba` }
          ]
        }
      ]
    }
  },
  {
    path: '/colleges/pgdm',
    title: 'Top Autonomous PGDM Colleges in India: Fees & Cutoffs',
    description: 'Compare premier AICTE approved autonomous PGDM institutes in India (XLRI, SPJIMR, MDI, IMT) with audited tuition fees and placement packages.',
    h1: 'Top Autonomous PGDM Colleges in India',
    lead: 'Explore premier AICTE-approved autonomous business schools offering industry-driven PGDM diplomas with AIU equivalence.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/colleges/pgdm#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Colleges', 'item': `${BASE_URL}/colleges` },
            { '@type': 'ListItem', 'position': 3, 'name': 'Autonomous PGDM Colleges', 'item': `${BASE_URL}/colleges/pgdm` }
          ]
        }
      ]
    }
  },
  {
    path: '/exams',
    title: 'Top MBA Entrance Exams 2026-27: Dates & Syllabus | FMBS',
    description: 'Compare syllabus, eligibility, exam patterns, and registration deadlines for CAT, XAT, SNAP, NMAT, CMAT, MAH-CET, and CUET-PG on FindMyBSchool.',
    h1: 'National MBA Entrance Exams 2026-27',
    lead: 'Comprehensive calendars, eligibility criteria, exam patterns, and score-to-percentile converters for all major national MBA tests.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/exams#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'MBA Entrance Exams', 'item': `${BASE_URL}/exams` }
          ]
        }
      ]
    }
  },
  {
    path: '/scholarships',
    title: 'Live MBA Scholarships 2027-29: Grants to ₹25L | FMBS',
    description: 'Find and apply for 14+ live MBA scholarships for Session 2027-29. Need-based, corporate, government NSP, and IIM tuition fee waivers up to 100% on FMBS.',
    h1: 'Live MBA Scholarships for 2027-29 Session',
    lead: 'Financial grants, corporate diversity awards, merit waivers, and government schemes up to 100% tuition coverage for business school aspirants.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/scholarships#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Live MBA Scholarships', 'item': `${BASE_URL}/scholarships` }
          ]
        },
        {
          '@type': 'FAQPage',
          '@id': `${BASE_URL}/scholarships#faq`,
          'mainEntity': [
            {
              '@type': 'Question',
              'name': 'Can I get a 100% scholarship for an MBA in India?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Yes. Through government schemes like the Central Sector Top Class Education Scheme on the National Scholarship Portal (NSP), SC/ST candidates at all 21 IIMs receive 100% tuition fee waivers plus living stipends. Additionally, premier institutions like IIM Ahmedabad and IIM Bangalore offer 100% need-based financial aid for candidates with annual family incomes under ₹3-6 Lakhs.'
              }
            },
            {
              '@type': 'Question',
              'name': 'What are the top corporate MBA scholarships in India?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Top corporate MBA scholarships include the Aditya Birla Scholarship Programme (up to ₹6,00,000 for top rankers at IIMs and XLRI), the Reliance Foundation Postgraduate Scholarship (up to ₹6,00,000 based on aptitude test and interview), and the OP Jindal Engineering & Management Scholarship (OPJEMS).'
              }
            }
          ]
        }
      ]
    }
  },
  {
    path: '/mock-test',
    title: 'Free MBA Mock Tests 2026-27: CAT, XAT & SNAP | FMBS',
    description: 'Attempt free All-India MBA CBT Mock Tests with real TCS iON interface, on-screen calculator, sectional timers, instant score report, and solutions on FMBS.',
    h1: 'All-India Free CBT MBA Mock Tests',
    lead: 'Experience the real test-taking environment with our TCS iON simulated CBT engine, sectional timers, and instant percentile analytics.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/mock-test#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Free CBT Mock Tests', 'item': `${BASE_URL}/mock-test` }
          ]
        }
      ]
    }
  },
  {
    path: '/programs',
    title: 'MBA vs PGDM Guide 2027: Differences, Fees & ROI | FMBS',
    description: 'Understand crucial differences between University MBA degrees and Autonomous PGDM diplomas. Compare AICTE accreditation, syllabus, and corporate ROI.',
    h1: 'MBA vs PGDM Comprehensive Analysis & Programs Guide',
    lead: 'Make an informed career decision: compare curriculum architecture, accreditation, corporate acceptance, and salary trends.'
  },
  {
    path: '/programs/mba',
    title: 'Top University MBA Degrees: Fees & Placements | FMBS',
    description: 'Guide to University MBA degrees in India (FMS Delhi, JBIMS, PUMBA). Compare UGC affiliations, semester syllabus, tuition fees, and corporate hiring trends.',
    h1: 'Top University MBA Programs in India',
    lead: 'Explore university-affiliated MBA degrees conferring recognized master’s credentials under UGC regulations.'
  },
  {
    path: '/programs/pgdm',
    title: 'Top AICTE PGDM Programs: Colleges, Fees & ROI | FMBS',
    description: 'Explore premier AICTE-approved PGDM programs (XLRI, SPJIMR, MDI, IMT). Industry-aligned curriculum, corporate internships, and executive compensation.',
    h1: 'Premier AICTE Approved PGDM Programs',
    lead: 'Industry-aligned postgraduate diplomas offering contemporary specializations and high corporate placement traction.'
  },
  {
    path: '/programs/compare',
    title: 'MBA vs PGDM Comparison: Key Differences & ROI | FMBS',
    description: 'Understand the crucial differences between University MBA degrees and Autonomous PGDM diplomas. Compare AICTE accreditation, fees, and corporate ROI.',
    h1: 'MBA vs PGDM: The Complete Comparison Dossier',
    lead: 'Deciding between an MBA degree and a PGDM diploma? Here is the complete breakdown of accreditation, pedagogy, and recruitments.'
  },
  {
    path: '/programs/specializations',
    title: 'Top MBA Specializations 2027-29: Scope & Salary | FMBS',
    description: 'Compare high-paying MBA specializations: Finance, Marketing, Business Analytics, Strategy, Operations, and HR. Average salaries and top hiring sectors.',
    h1: 'Top MBA & PGDM Specializations (2027-29)',
    lead: 'Explore career trajectories, compensation packages, and core curricula across Finance, Marketing, Analytics, Operations, and HR.'
  },
  {
    path: '/programs/roi',
    title: 'High-ROI MBA Colleges in India: Low Fees & Top CTC | FMBS',
    description: 'Calculate MBA Return on Investment. Discover high-ROI colleges like FMS Delhi, JBIMS, and TISS offering top placement packages at nominal tuition fees.',
    h1: 'Highest Return on Investment (ROI) MBA Colleges in India',
    lead: 'Maximize your educational investment with institutions that offer low fee structures combined with premier corporate recruitment packages.'
  },
  {
    path: '/programs/online-executive-mba',
    title: 'Online & Executive MBA in India 2027: UGC-DEB & ROI',
    description: 'Compare UGC-DEB Online MBA, Distance MBA, and 1-Year Executive MBA programs in India for 2027. Check fees, validity & career ROI.',
    h1: 'Online, Distance & Executive MBA in India 2027',
    lead: 'Compare UGC-DEB approved online MBA degrees, distance programs, and 1-year residential executive MBAs for working professionals.'
  },
  {
    path: '/tools/cat-college-predictor',
    title: 'CAT Score Calculator 2026 & Percentile Predictor',
    description: 'Calculate CAT 2026 raw score from your response sheet URL (+3/-1). Predict scaled score, slot normalization, percentile & IIM calls on FindMyBSchool.',
    keywords: 'CAT score calculator, CAT score calculator 2026, CAT percentile calculator, CAT college predictor, CAT response sheet calculator, CAT answer key score calculator, CAT marks vs percentile, calculate CAT score from response sheet, IIM call predictor 2026',
    h1: 'CAT Score Calculator 2026: Response Sheet, Percentile & College Predictor',
    lead: 'Calculate your CAT 2026 raw score from your official candidate response sheet link (cdn.digialm.com) or sectional attempts. Features official +3/−1/0 marking, slot 1/2/3 equipercentile equating, and verified 2026-28 admission call forecasts for 21 IIMs and 50+ premier B-schools.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/tools/cat-college-predictor#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Calculators & Tools', 'item': `${BASE_URL}/tools/cat-college-predictor` },
            { '@type': 'ListItem', 'position': 3, 'name': 'CAT Score Calculator 2026', 'item': `${BASE_URL}/tools/cat-college-predictor` }
          ]
        },
        {
          '@type': 'WebApplication',
          '@id': `${BASE_URL}/tools/cat-college-predictor#app`,
          'name': 'CAT Score Calculator 2026 & Percentile Predictor',
          'alternateName': [
            'CAT Score Calculator',
            'CAT 2026 Score Calculator',
            'CAT Percentile Calculator',
            'CAT Response Sheet Calculator',
            'CAT College Predictor 2026',
            'CAT Answer Key Calculator',
            'CAT Slot Normalization Calculator'
          ],
          'url': `${BASE_URL}/tools/cat-college-predictor`,
          'applicationCategory': 'EducationalApplication',
          'applicationSubCategory': 'CAT Score Calculator & IIM Call Predictor',
          'operatingSystem': 'All (Web Browser, iOS, Android, macOS, Windows)',
          'browserRequirements': 'HTML5 enabled browser with JavaScript support',
          'description': 'Free CAT Score Calculator 2026 & Percentile Predictor. Calculate your slot 1, 2, 3 raw and scaled score from your official response sheet URL (cdn.digialm.com) with +3/-1 marking and predict 21 IIM calls.',
          'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'availability': 'https://schema.org/InStock' },
          'potentialAction': {
            '@type': 'CalculateAction',
            'target': `${BASE_URL}/tools/cat-college-predictor`,
            'query-input': 'required name=response_sheet_url'
          },
          'featureList': [
            'Automated Digialm candidate response sheet URL scanning (cdn.digialm.com)',
            'CAT 2026 Answer Key & Raw Score Calculator with +3 / -1 / 0 Marking Scheme',
            'Equipercentile slot normalization across Slot 1, Slot 2, and Slot 3',
            'Sectional raw to scaled score conversion for VARC (72M), DILR (66M), QA (66M)',
            'Estimated All-India percentile calculation based on ~2.9 lakh test-takers',
            'Interview call probability prediction for 21 IIMs and 50+ premier MBA/PGDM colleges',
            'Category-wise cutoff matching across General, NC-OBC, EWS, SC, ST, PwD',
            'Academic Profile & Diversity Composite Score Evaluator (10th, 12th, Grad, Gender, Work Ex)'
          ],
          'aggregateRating': {
            '@type': 'AggregateRating',
            'ratingValue': '4.9',
            'ratingCount': '1450',
            'reviewCount': '1450',
            'bestRating': '5',
            'worstRating': '1'
          }
        },
        {
          '@type': 'HowTo',
          '@id': `${BASE_URL}/tools/cat-college-predictor#howto`,
          'name': 'How to Calculate CAT 2026 Score from Response Sheet URL (cdn.digialm.com)',
          'description': 'Step-by-step instructions to calculate your scaled CAT score, slot-normalized percentile, and predict matching IIM and non-IIM MBA colleges.',
          'totalTime': 'PT2M',
          'step': [
            {
              '@type': 'HowToStep',
              'position': 1,
              'name': 'Retrieve Official Response Sheet Link from iimcat.ac.in',
              'text': 'Log in to iimcat.ac.in using your Registration User ID and Password. Click on Candidate Response and copy the link from cdn.digialm.com, or view page source (Ctrl+U) to copy HTML.',
              'url': `${BASE_URL}/tools/cat-college-predictor#step1`
            },
            {
              '@type': 'HowToStep',
              'position': 2,
              'name': 'Scan or Enter Sectional Attempts',
              'text': 'Paste your Digialm link for automated 68-question parsing, paste raw HTML source code, or input your sectional attempts manually.',
              'url': `${BASE_URL}/tools/cat-college-predictor#step2`
            },
            {
              '@type': 'HowToStep',
              'position': 3,
              'name': 'Apply Official Marking Scheme (+3 / -1 / 0)',
              'text': 'The system audits each question, awarding +3 marks for correct responses, deducting 1 mark for wrong MCQs, and applying zero penalty for Non-MCQ / TITA questions.',
              'url': `${BASE_URL}/tools/cat-college-predictor#step3`
            },
            {
              '@type': 'HowToStep',
              'position': 4,
              'name': 'Compute Slot Normalization & Projected Percentile',
              'text': 'Our engine applies the IIM equipercentile equating algorithm across Slot 1, Slot 2, and Slot 3 to calculate your scaled score and All-India percentile.',
              'url': `${BASE_URL}/tools/cat-college-predictor#step4`
            },
            {
              '@type': 'HowToStep',
              'position': 5,
              'name': 'Explore Eligible IIM and Top B-School Calls',
              'text': 'Instantly view matching interview calls across 21 IIMs and 50+ premier PGDM institutions categorized into Tier 1, Tier 1.5, Tier 2, and Tier 3 with audited fees and cutoffs.',
              'url': `${BASE_URL}/tools/cat-college-predictor#step5`
            }
          ]
        },
        {
          '@type': 'FAQPage',
          '@id': `${BASE_URL}/tools/cat-college-predictor#faq`,
          'mainEntity': [
            {
              '@type': 'Question',
              'name': 'Which is the best free CAT score calculator from response sheet?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'The FindMyBSchool CAT Score Calculator is widely regarded as the most accurate free evaluation tool. It enables direct scanning of your official candidate response sheet link hosted on cdn.digialm.com via iimcat.ac.in, audits all 68 questions in under two seconds using the official +3 / -1 / 0 marking scheme, executes section-wise slot normalization across Slots 1, 2, and 3, and forecasts interview call probabilities for 21 IIMs and 50+ premier B-schools.'
              }
            },
            {
              '@type': 'Question',
              'name': 'What is the official formula to calculate CAT 2026 raw score?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'The official CAT raw score formula across all 68 questions is: Raw Score = (3 × Correct MCQs) + (3 × Correct Non-MCQs/TITA) − (1 × Incorrect MCQs) − (0 × Incorrect Non-MCQs). Unattempted questions carry zero penalty. The maximum achievable raw score is 204 marks across VARC (72 marks), DILR (66 marks), and QA (66 marks).'
              }
            },
            {
              '@type': 'Question',
              'name': 'How do I check and download my CAT response sheet from cdn.digialm.com?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Log in to the official portal iimcat.ac.in with your User ID and password, navigate to the Candidate Response tab, and click the link "Click here to generate your response sheet". The response sheet opens in a new tab hosted on cdn.digialm.com showing your selected responses alongside the official provisional answer key. Copy that URL and paste it into our tool for automated score calculation.'
              }
            },
            {
              '@type': 'Question',
              'name': 'Is there negative marking for TITA (non-MCQ) questions in CAT?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'No. Non-MCQ or Type In The Answer (TITA) questions carry zero negative marking. A correct TITA answer awards +3 marks, while an incorrect or unattempted TITA answer results in 0 deduction. Consequently, candidates should attempt all TITA questions without fear of penalties.'
              }
            },
            {
              '@type': 'Question',
              'name': 'What is the difference between CAT raw score, scaled score, and percentile?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Your Raw Score is the direct marks (+3/-1/0) earned out of 204. The Scaled Score is mathematically adjusted through section-wise slot normalization to account for difficulty variations among Slot 1, Slot 2, and Slot 3. Your Percentile indicates the percentage of total candidates nationwide who scored equal to or lower than your scaled score.'
              }
            },
            {
              '@type': 'Question',
              'name': 'How does CAT slot normalization work across Slot 1, Slot 2, and Slot 3?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'IIMs utilize an equipercentile equating model that standardizes score distributions across all three test sessions. If a particular slot (such as Slot 2 QA) exhibits a lower mean and standard deviation among top candidates due to higher question difficulty, raw scores in that slot receive an upward adjustment so that candidates across all sessions are evaluated equitably.'
              }
            },
            {
              '@type': 'Question',
              'name': 'What raw score is needed for 99+ percentile in CAT 2026?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Based on recent 68-question test administrations (~2.9 lakh candidates), an overall scaled score of 85 to 94 marks out of 204 (~42%–46% aggregate marks) typically corresponds to the 99.0+ percentile. An estimated 63 to 76 marks corresponds to ~95 percentile, and 50 to 62 marks corresponds to ~90 percentile, depending on slot difficulty.'
              }
            },
            {
              '@type': 'Question',
              'name': 'How do top IIMs calculate the Composite Score for final admissions?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'IIMs do not shortlist candidates based on CAT percentile alone. Final interview shortlists and merit lists rely on a Composite Score combining CAT score (40–60%), Class 10th and 12th board marks (10–20%), graduation marks (5–15%), relevant work experience (5–10%), and academic or gender diversity (5–10%).'
              }
            },
            {
              '@type': 'Question',
              'name': 'Can a non-engineer or female candidate convert IIM calls at 90-95 percentile?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Yes. Leading institutes including IIM Ahmedabad, IIM Bangalore, IIM Calcutta, IIM Lucknow, and IIM Kozhikode award up to 5% academic diversity weightage to non-engineering graduates and up to 5% gender diversity points to female and transgender candidates, allowing applicants with consistent past academic records to secure calls between 90 and 95 percentile.'
              }
            },
            {
              '@type': 'Question',
              'name': 'What is the fee and process to challenge an answer in the CAT objection window?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Candidates can challenge provisional answers through the Objection Management tab on iimcat.ac.in during the 3-day post-release objection window. A processing fee of ₹1,200 per question challenged must be submitted online with supporting documentation. If the subject expert committee upholds your challenge, the entire ₹1,200 fee is refunded to the candidate.'
              }
            }
          ]
        }
      ]
    }
  },
  {
    path: '/tools/xat-percentile-calculator',
    title: 'XAT Percentile Calculator 2027 & Score Predictor | FMBS',
    description: 'Free XAT 2027 Score & Percentile Calculator from response sheet URL (digialm). Audits +1/-0.25/-0.10 skip penalty & predicts XLRI BM/HRM calls.',
    keywords: 'XAT percentile calculator, XAT score calculator 2027, XAT response sheet calculator, XAT marks vs percentile 2027, XLRI cutoff predictor, XAT unattempted question penalty, XAT 2027 score calculator, cdn.digialm.com XAT response sheet, XLRI BM HRM cutoff',
    h1: 'XAT 2027 Score Calculator & XLRI Percentile Predictor',
    lead: 'Paste your official XAT response sheet link (cdn.digialm.com) or enter sectional attempts across VALR, DM, QADI & GK. Instant +1 / −0.25 / −0.10 unattempted penalty audit and XLRI BM & HRM call prediction.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/tools/xat-percentile-calculator#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Calculators & Tools', 'item': `${BASE_URL}/tools/cat-college-predictor` },
            { '@type': 'ListItem', 'position': 3, 'name': 'XAT Percentile Calculator 2027', 'item': `${BASE_URL}/tools/xat-percentile-calculator` }
          ]
        },
        {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/tools/xat-percentile-calculator#webpage`,
          'url': `${BASE_URL}/tools/xat-percentile-calculator`,
          'name': 'XAT Percentile Calculator 2027 & Score Predictor',
          'description': 'Free XAT 2027 score calculator and XLRI percentile predictor supporting Digialm response sheet URLs, HTML uploads, and manual VALR, DM, QADI & GK attempts.',
          'inLanguage': 'en-IN',
          'isPartOf': { '@id': `${BASE_URL}/#website` },
          'about': { '@id': `${BASE_URL}/tools/xat-percentile-calculator#app` },
          'speakable': {
            '@type': 'SpeakableSpecification',
            'cssSelector': ['.xat-aeo-summary', '.page-title', '.cat-snippet-definition']
          }
        },
        {
          '@type': 'WebApplication',
          '@id': `${BASE_URL}/tools/xat-percentile-calculator#app`,
          'name': 'XAT 2027 Score & Percentile Calculator',
          'alternateName': [
            'XAT Percentile Calculator',
            'XAT Score Calculator',
            'XAT 2027 Score Calculator',
            'XAT Response Sheet Calculator',
            'XLRI Cutoff Predictor',
            'XAT Marks vs Percentile Calculator'
          ],
          'url': `${BASE_URL}/tools/xat-percentile-calculator`,
          'applicationCategory': 'EducationalApplication',
          'applicationSubCategory': 'XAT Score Calculator & XLRI Call Predictor',
          'operatingSystem': 'All (Web Browser, iOS, Android, macOS, Windows)',
          'browserRequirements': 'Requires modern web browser with HTML5 and JavaScript enabled',
          'description': 'Free XAT 2027 Score Calculator & XLRI Percentile Predictor. Parses official XAT response sheets (cdn.digialm.com), applies +1/-0.25 marking and -0.10 unattempted penalty beyond 8 skips, and predicts XLRI BM/HRM and 160+ XAMI B-school shortlists.',
          'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'availability': 'https://schema.org/InStock' },
          'potentialAction': {
            '@type': 'CalculateAction',
            'target': `${BASE_URL}/tools/xat-percentile-calculator`,
            'query-input': 'required name=response_sheet_url'
          },
          'featureList': [
            'Automated XAT Digialm candidate response sheet URL scanner (cdn.digialm.com & xatonline.in)',
            'HTML upload, raw source paste, and 1-click browser bookmarklet support',
            'Official +1 / -0.25 marking scheme with -0.10 unattempted penalty beyond 8 skips across 76 Part 1 questions',
            'Separate Part 2 General Knowledge (20 Qs, 0 negative marking) score tracking',
            'Sectional percentile estimation for VALR (26 Qs), Decision Making (22 Qs), and QADI (28 Qs)',
            'Profile-adjusted XLRI Jamshedpur BM & HRM cutoff audit (Male/Female & Engineer/Non-Engineer)',
            'XAT Percentile Goal Planner and call predictions for 160+ XAMI B-schools (XIMB, IMT, MICA, GIM, TAPMI)'
          ],
          'aggregateRating': {
            '@type': 'AggregateRating',
            'ratingValue': '4.9',
            'ratingCount': '940',
            'reviewCount': '940',
            'bestRating': '5',
            'worstRating': '1'
          }
        },
        {
          '@type': 'HowTo',
          '@id': `${BASE_URL}/tools/xat-percentile-calculator#howto`,
          'name': 'How to Calculate XAT 2027 Score & Percentile from Response Sheet',
          'description': 'Step-by-step instructions to compute your XAT Part 1 raw score, -0.10 unattempted question penalty, Part 2 GK score, and XLRI BM/HRM call eligibility.',
          'totalTime': 'PT2M',
          'step': [
            {
              '@type': 'HowToStep',
              'position': 1,
              'name': 'Log in to xatonline.in',
              'text': 'Visit the official XAT portal at xatonline.in with your XAT ID and Password and open the Candidate Response tab to launch your response sheet on cdn.digialm.com.',
              'url': `${BASE_URL}/tools/xat-percentile-calculator#xat-response-sheet-guide`
            },
            {
              '@type': 'HowToStep',
              'position': 2,
              'name': 'Copy Response Sheet URL or HTML Source',
              'text': 'Copy the complete cdn.digialm.com response sheet URL from your browser address bar, or save the HTML file (Ctrl+S / Ctrl+U) for private browser-side parsing.',
              'url': `${BASE_URL}/tools/xat-percentile-calculator#xat-response-sheet-guide`
            },
            {
              '@type': 'HowToStep',
              'position': 3,
              'name': 'Audit +1, -0.25 & -0.10 Unattempted Penalties',
              'text': 'Paste the link or enter sectional attempts across VALR (26 Qs), DM (22 Qs), and QADI (28 Qs). The engine applies +1 for correct, -0.25 for wrong, and -0.10 for every unattempted question beyond 8 free skips.',
              'url': `${BASE_URL}/tools/xat-percentile-calculator#xat-marking-formula`
            },
            {
              '@type': 'HowToStep',
              'position': 4,
              'name': 'Evaluate Part 2 GK Separately',
              'text': 'Part 2 General Knowledge (20 Qs, +1/0 marking) is calculated separately because XLRI excludes GK from initial percentile calculation and reviews it during Personal Interviews.',
              'url': `${BASE_URL}/tools/xat-percentile-calculator#xat-marking-formula`
            },
            {
              '@type': 'HowToStep',
              'position': 5,
              'name': 'Verify XLRI BM/HRM & XAMI College Cutoffs',
              'text': 'Compare your overall and sectional percentiles against Engineer/Non-Engineer and Male/Female XLRI cutoffs plus XIMB, IMT Ghaziabad, MICA, GIM Goa, and TAPMI.',
              'url': `${BASE_URL}/tools/xat-percentile-calculator#xlri-cutoffs`
            }
          ]
        },
        {
          '@type': 'FAQPage',
          '@id': `${BASE_URL}/tools/xat-percentile-calculator#faq`,
          'mainEntity': [
            {
              '@type': 'Question',
              'name': 'How do I calculate my XAT score using the response sheet link?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Log in to xatonline.in, open the Candidate Response tab, and copy your cdn.digialm.com response sheet URL. Paste that link into the FindMyBSchool XAT Percentile Calculator to automatically parse all 96 questions, compute VALR, DM, QADI, and GK scores, deduct unattempted penalties, and estimate your XAT percentile.'
              }
            },
            {
              '@type': 'Question',
              'name': 'What is the official XAT marking scheme and how does the -0.10 unattempted question penalty work?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'In XAT Part 1 (76 questions across VALR, DM, and QADI), every correct answer awards +1 mark and every wrong answer deducts -0.25 marks. Up to 8 unattempted questions carry zero penalty; from the 9th unattempted question onward, -0.10 marks per skipped question are deducted. Formula: Net Part 1 Score = (Correct × 1) − (Wrong × 0.25) − (max(0, Unattempted − 8) × 0.10).'
              }
            },
            {
              '@type': 'Question',
              'name': 'Is the General Knowledge (GK) score included in my XAT percentile?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'No. Part 2 General Knowledge (20 questions, +1 mark per correct answer, 0 negative marking) is excluded from your overall XAT percentile and Stage-1 XLRI shortlist cutoffs. XLRI evaluates your GK score only during the Personal Interview (PI) and final merit list selection.'
              }
            },
            {
              '@type': 'Question',
              'name': 'What XAT score is needed for 95+, 96+, or 99+ percentile in XAT 2027?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Based on multi-year XAT Part 1 (76-question) distributions, a net score of 40.5+ marks maps to ~99.5+ percentile, 37.5 to 40.4 marks maps to 99.0+ percentile, 32.5 to 37.4 marks maps to 96.0+ percentile (XLRI BM cutoff range), 29.0 to 32.4 marks maps to 93.0+ percentile (XLRI HRM range), and 27.0+ marks maps to 90.0+ percentile.'
              }
            },
            {
              '@type': 'Question',
              'name': 'What XAT cutoff is required for XLRI Business Management (BM) and HRM?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'XLRI Jamshedpur sets distinct overall and sectional cutoffs by gender and academic stream. For PGDM-BM, Engineering Males typically need 96+ percentile (VALR 78+, DM 78+, QADI 85+), Non-Engineering Males need 95+, Engineering Females need 91+, and Non-Engineering Females need 90+. For PGDM-HRM, cutoffs range from 95+ (Engineering Male) to 90+ (Female candidates).'
              }
            },
            {
              '@type': 'Question',
              'name': 'Does XLRI have strict sectional cutoffs in XAT?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Yes. Every candidate must clear individual sectional percentile cutoffs in VALR, Decision Making (DM), and QADI alongside the overall cutoff. Even a 99+ overall percentile will not trigger an XLRI interview call if a single section falls below the required threshold.'
              }
            },
            {
              '@type': 'Question',
              'name': 'Is there a difference between XLRI Jamshedpur and XLRI Delhi-NCR XAT cutoffs?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'XLRI Jamshedpur and XLRI Delhi-NCR follow unified academic curricula and common placements. Shortlist cutoffs for XLRI Delhi-NCR BM are generally 1 to 2 percentile points lower than XLRI Jamshedpur BM (typically around 93–94+ percentile for Engineering Males and 88–90+ percentile for diverse profiles).'
              }
            },
            {
              '@type': 'Question',
              'name': 'Which top MBA colleges besides XLRI accept XAT 2027 scores?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Over 160 B-schools accept XAT scores, including XIM University Bhubaneswar (XIMB, ~91+ %ile), IMT Ghaziabad (~90+ %ile), MICA Ahmedabad (~85+ %ile + MICAT), IRMA Anand (~85+ %ile), Goa Institute of Management (GIM Goa, ~85+ %ile), TAPMI Manipal (~85+ %ile), FORE School Delhi (~83+ %ile), Great Lakes Chennai (~82+ %ile), K J Somaiya Mumbai (~80+ %ile), and LBSIM Delhi (~80+ %ile).'
              }
            }
          ]
        }
      ]
    }
  },
  {
    path: '/tools/cmat-percentile-calculator',
    title: 'CMAT 2027 Score Calculator: Percentile Predictor | FMBS',
    description: 'Calculate your CMAT 2027 score out of 400 (+4/-1) from NTA response sheet URL, HTML, or manual counts. Check JBIMS, SIMSREE & GIM cutoffs.',
    h1: 'CMAT 2027 Score Calculator: Response Sheet & Percentile Predictor',
    lead: 'Calculate your total CMAT 2027 score out of 400 marks across all 5 sections (+4/-1) with Shift 1 & Shift 2 normalization and evaluate your admission chances at JBIMS, SIMSREE, K J Somaiya, and GIM.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/tools/cmat-percentile-calculator#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Tools', 'item': `${BASE_URL}/tools` },
            { '@type': 'ListItem', 'position': 3, 'name': 'CMAT 2027 Calculator', 'item': `${BASE_URL}/tools/cmat-percentile-calculator` }
          ]
        },
        {
          '@type': 'WebApplication',
          '@id': `${BASE_URL}/tools/cmat-percentile-calculator#app`,
          'name': 'CMAT 2027 Score Calculator: Response Sheet & Percentile Predictor',
          'url': `${BASE_URL}/tools/cmat-percentile-calculator`,
          'applicationCategory': 'EducationalApplication',
          'operatingSystem': 'All',
          'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'availability': 'https://schema.org/InStock' }
        }
      ]
    }
  },
  {
    path: '/tools/snap-score-calculator',
    title: 'SNAP Score Calculator & SIBM Predictor 2026 | FMBS',
    description: 'Calculate your SNAP 60-mark score (+1/-0.25). Predict SIBM Pune, SCMHRD, and SIIB interview call cutoffs with instant percentile converter on FMBS.',
    h1: 'SNAP 2026 Score Calculator & Percentile Predictor',
    lead: 'Calculate your raw score from 60 questions in 60 minutes with official negative marking and forecast Symbiosis B-school calls (SIBM Pune, SCMHRD, SIIB).',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/tools/snap-score-calculator#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Tools', 'item': `${BASE_URL}/tools` },
            { '@type': 'ListItem', 'position': 3, 'name': 'SNAP Calculator', 'item': `${BASE_URL}/tools/snap-score-calculator` }
          ]
        },
        {
          '@type': 'WebApplication',
          '@id': `${BASE_URL}/tools/snap-score-calculator#app`,
          'name': 'SNAP 2026 Score Calculator & SIBM Percentile Predictor',
          'url': `${BASE_URL}/tools/snap-score-calculator`,
          'applicationCategory': 'EducationalApplication',
          'operatingSystem': 'All',
          'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'availability': 'https://schema.org/InStock' }
        }
      ]
    }
  },
  {
    path: '/tools/nmat-score-predictor',
    title: 'NMAT Score to Percentile Calculator & NMIMS | FMBS',
    description: 'Predict your NMAT by GMAC scaled score & percentile out of 360 marks. Check eligibility for NMIMS Mumbai Core (235+ score) and top B-schools on FMBS.',
    h1: 'NMAT Score to Percentile Calculator & NMIMS Cutoff Predictor',
    lead: 'Enter your Language, Quant, and Logical Reasoning scores out of 360 to estimate your national percentile and NMIMS Mumbai Core & HR call chances.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/tools/nmat-score-predictor#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Tools', 'item': `${BASE_URL}/tools` },
            { '@type': 'ListItem', 'position': 3, 'name': 'NMAT Predictor', 'item': `${BASE_URL}/tools/nmat-score-predictor` }
          ]
        },
        {
          '@type': 'WebApplication',
          '@id': `${BASE_URL}/tools/nmat-score-predictor#app`,
          'name': 'NMAT Score to Percentile Calculator & NMIMS Predictor',
          'url': `${BASE_URL}/tools/nmat-score-predictor`,
          'applicationCategory': 'EducationalApplication',
          'operatingSystem': 'All',
          'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'availability': 'https://schema.org/InStock' }
        }
      ]
    }
  },
  {
    path: '/blog',
    title: 'MBA Admissions Strategy Blog & Exam Guides | FMBS',
    description: 'Expert editorial guides on CAT preparation, GD-PI interview secrets, MBA vs PGDM analysis, and top B-school placement insights written by IIM mentors.',
    h1: 'MBA Strategy Blog & Admissions Editorial',
    lead: 'Actionable guidance on entrance exam strategies, GD-PI prep, profile building, and college comparisons authored by admission veterans.'
  },
  {
    path: '/aiu-approved-campuses',
    title: cityTitles['all'],
    description: cityDescs['all'],
    h1: 'AIU Approved MBA & PGDM Campuses Directory',
    lead: 'Verified list of autonomous management institutions whose PGDM diplomas are officially recognized as equivalent to an MBA degree by AIU.'
  },
  {
    path: '/contact',
    title: 'Free MBA Admission Counseling & Mentorship | FMBS',
    description: 'Book a 1-on-1 profile evaluation with senior MBA admission mentors. Get personalized B-school shortlists according to your budget, city, and exam scores.',
    h1: 'Free 1-on-1 MBA Admission Counseling',
    lead: 'Connect with expert mentors for unbiased guidance on college selection, application deadlines, and GD-PI preparation.'
  },
  {
    path: '/ai-chat',
    title: 'AdmitIQ AI: MBA Profile & College Evaluator | FMBS',
    description: 'Chat with AdmitIQ, specialized AI MBA admissions assistant. Get immediate answers on college cutoffs, fee structures, and profile shortlist chances.',
    h1: 'AdmitIQ AI Admissions Assistant',
    lead: 'Instant answers to your queries on B-school cutoffs, fees, placement reports, and profile eligibility powered by intelligent admissions data.',
    noindex: true
  },
  {
    path: '/terms',
    title: 'Terms and Conditions — User Agreement | FMBS',
    description: 'Official Terms and Conditions for using FindMyBSchool.com services, calculators, college comparisons, and admission guidance portals.',
    h1: 'Terms and Conditions',
    lead: 'Please review our service agreement, platform usage policies, and counseling disclaimers.'
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — Student Data Protection | FMBS',
    description: 'FindMyBSchool Privacy Policy compliant with India DPDP Act 2023. Learn how student academic profiles and inquiry data are securely handled.',
    h1: 'Privacy Policy & Student Data Protection',
    lead: 'Committed to candidate privacy, strict adherence to the DPDP Act 2023, and zero unauthorized sharing of your contact information.'
  }
];

// Add city-wise AIU routes
['delhi-ncr', 'pune', 'mumbai', 'bangalore', 'jaipur', 'kolkata', 'dehradun', 'lucknow', 'indore'].forEach(city => {
  coreRoutes.push({
    path: `/aiu-approved-campuses/${city}`,
    title: cityTitles[city] || `${city.toUpperCase()} AIU Campuses | FMBS`,
    description: cityDescs[city] || `AIU approved MBA & PGDM colleges in ${city}. Compare fees, cutoffs, and placements.`,
    h1: (cityTitles[city] || `AIU Approved Campuses in ${city}`).replace(/\s*\|\s*FMBS$/i, ''),
    lead: cityDescs[city] || `Verified MBA and PGDM colleges in ${city} with official Association of Indian Universities equivalence.`
  });
});

function generateCatCalculatorBodyHtml() {
  return `
    <header style="padding: 20px 24px; border-bottom: 1px solid #E2E8F0; text-align: center; background: #FAFAFE;">
      <a href="/" style="font-weight: 800; font-size: 1.5rem; color: #6B2CF5; text-decoration: none;">FindMyBSchool</a>
      <p style="margin: 4px 0 0; color: #64748B; font-size: 0.95rem;">India’s Verified MBA &amp; PGDM Admissions Portal • Session 2027-29</p>
    </header>

    <main style="max-width: 1140px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1E293B; line-height: 1.65;">
      
      <!-- Breadcrumb Navigation -->
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <ol style="list-style: none; display: flex; flex-wrap: wrap; gap: 8px; padding: 0; margin: 0;">
          <li><a href="/" style="color: #6B2CF5; text-decoration: none; font-weight: 500;">Home</a> &gt;</li>
          <li><a href="/tools/cat-college-predictor" style="color: #6B2CF5; text-decoration: none; font-weight: 500;">Calculators &amp; Tools</a> &gt;</li>
          <li aria-current="page" style="color: #0F172A; font-weight: 600;">CAT Score Calculator 2026</li>
        </ol>
      </nav>

      <!-- Hero Header (Single H1) -->
      <header style="margin-bottom: 28px;">
        <div style="display: inline-flex; align-items: center; gap: 8px; background: rgba(107, 44, 245, 0.08); color: #6B2CF5; padding: 6px 14px; border-radius: 9999px; font-size: 0.85rem; font-weight: 700; margin-bottom: 14px;">
          <span>⚡ CAT 2026 Score Calculator, Response Sheet Scanner &amp; Slot Normalization Engine</span>
        </div>
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin: 0 0 14px;">CAT Score Calculator 2026: Response Sheet, Percentile &amp; College Predictor</h1>
        <p style="color: #475569; font-size: 1.15rem; line-height: 1.6; max-width: 960px; margin: 0 0 10px;">
          Calculate your CAT 2026 raw score from your official candidate response sheet URL (<code style="background: #F1F5F9; padding: 2px 6px; border-radius: 4px; font-size: 0.95em;">cdn.digialm.com</code>) or manual sectional attempts. Get your estimated percentile through slot normalization (+3/-1 marking) and forecast interview calls for 21 IIMs and 50+ premier B-schools categorized as Ambitious, Moderate, or Safe.
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 16px; font-size: 0.85rem; color: #64748B; margin-top: 12px; padding-top: 12px; border-top: 1px solid #E2E8F0;">
          <span>📅 <strong>Last Updated:</strong> November 19, 2026 (Audited for CAT 2026 Notification)</span>
          <span>✍️ <strong>Lead Author:</strong> Rohit Sharma, Senior MBA Admissions Analyst</span>
          <span>🔍 <strong>Reviewed by:</strong> IIM Alumni Admissions Editorial Board</span>
        </div>
      </header>

      <!-- Quick AEO / Answer Engine Direct Summary Box -->
      <div style="background: #F8FAFC; border-left: 4px solid #6B2CF5; padding: 16px 20px; border-radius: 0 10px 10px 0; margin-bottom: 24px; font-size: 0.95rem; color: #334155; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
        <p style="margin: 0 0 6px; font-weight: 800; color: #0F172A; font-size: 1rem;">⚡ Quick Answer: How to Calculate CAT Score from Response Sheet</p>
        <p style="margin: 0; line-height: 1.6;">
          To calculate your CAT raw score, tally your answers across VARC (24 Qs), DILR (22 Qs), and QA (22 Qs). Apply the official formula: <code style="background: #EEF2FF; color: #4338CA; padding: 2px 6px; border-radius: 4px; font-weight: 600;">Raw Score = (3 × Correct MCQs) + (3 × Correct TITA) − (1 × Incorrect MCQs) − (0 × Incorrect TITA)</code>. Unattempted questions carry zero penalty. Slot difficulty is equated using IIM sectional normalization. Paste your official <code style="background: #EEF2FF; color: #4338CA; padding: 2px 6px; border-radius: 4px; font-weight: 600;">cdn.digialm.com</code> response sheet link below for an automated 68-question audit in 2 seconds.
        </p>
      </div>

      <!-- Editorial Masterclass Playbook Callout -->
      <div style="background: linear-gradient(135deg, #FAF5FF 0%, #F3E8FF 100%); border: 1.5px solid #D8B4FE; border-radius: 12px; padding: 16px 20px; margin-bottom: 28px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;">
        <div style="flex: 1; min-width: 260px;">
          <span style="font-size: 0.75rem; font-weight: 800; color: #7E22CE; text-transform: uppercase; letter-spacing: 0.05em;">📖 Masterclass Editorial Guide</span>
          <h3 style="margin: 4px 0 0; font-size: 1.05rem; font-weight: 800; color: #4C1D95; line-height: 1.4;">
            <a href="/blog/cat-score-calculator-2026-response-sheet-percentile-predictor" style="color: #6B2CF5; text-decoration: none;">CAT Score Calculator 2026: Calculate Raw Score from Response Sheet URL, Percentile &amp; IIM Calls &rarr;</a>
          </h3>
          <p style="margin: 4px 0 0; font-size: 0.85rem; color: #6B21A8;">Read our in-depth walkthrough on retrieving Digialm response sheets, slot 1/2/3 equating formulas, marks vs percentile, and composite score strategy.</p>
        </div>
        <a href="/blog/cat-score-calculator-2026-response-sheet-percentile-predictor" style="padding: 10px 18px; background: #6B2CF5; color: #FFFFFF; font-weight: 700; text-decoration: none; border-radius: 8px; font-size: 0.85rem; white-space: nowrap; box-shadow: 0 4px 10px rgba(107, 44, 245, 0.25);">Read Guide &rarr;</a>
      </div>

      <!-- ========================================================= -->
      <!-- TOOL FIRST: ABOVE THE FOLD INTERACTIVE CALCULATOR (MOBILE-FIRST) -->
      <!-- ========================================================= -->
      <section id="cat-calculator-tool" style="background: #FFFFFF; border: 2px solid #6B2CF5; border-radius: 16px; padding: 24px; box-shadow: 0 10px 30px -5px rgba(107, 44, 245, 0.12); margin-bottom: 40px;">
        
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; border-bottom: 1px solid #E2E8F0; padding-bottom: 16px;">
          <div>
            <h2 style="font-size: 1.4rem; font-weight: 800; color: #0F172A; margin: 0 0 4px;">1. Check Score via Candidate Response Sheet or Manual Attempts</h2>
            <p style="color: #64748B; font-size: 0.9rem; margin: 0;">Supports Digialm candidate URL, raw HTML source code, and manual question counts with +3 / -1 / 0 marking scheme.</p>
          </div>
          <div style="display: flex; gap: 8px;">
            <span style="display: inline-block; padding: 4px 10px; background: #DCFCE7; color: #166534; font-size: 0.8rem; font-weight: 700; border-radius: 6px;">100% Free</span>
            <span style="display: inline-block; padding: 4px 10px; background: #EDE9FE; color: #5B21B6; font-size: 0.8rem; font-weight: 700; border-radius: 6px;">Client-Side Privacy</span>
          </div>
        </div>

        <!-- Mode 1: Digialm URL Input -->
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
          <label for="prerenderedUrlInput" style="display: block; font-weight: 700; font-size: 0.95rem; color: #0F172A; margin-bottom: 8px;">
            Paste Candidate Response Sheet Link (hosted on <code style="color: #6B2CF5;">cdn.digialm.com</code> or <code style="color: #6B2CF5;">iimcat.ac.in</code>)
          </label>
          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <input 
              type="url" 
              id="prerenderedUrlInput" 
              placeholder="Paste your official Digialm response sheet link (e.g. https://cdn.digialm.com/...)" 
              style="flex: 1; min-width: 280px; padding: 13px 16px; border: 1.5px solid #CBD5E1; border-radius: 8px; font-size: 0.95rem; outline: none; background: #FFFFFF;"
            />
            <a href="/tools/cat-college-predictor" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 13px 24px; background: #6B2CF5; color: #FFFFFF; font-weight: 700; text-decoration: none; border-radius: 8px; font-size: 0.95rem; box-shadow: 0 4px 12px rgba(107, 44, 245, 0.3);">
              <span>Scan Response Sheet</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </a>
          </div>

          <div style="display: flex; gap: 12px; align-items: center; margin-top: 12px; flex-wrap: wrap; font-size: 0.85rem; color: #64748B;">
            <a href="https://iimcat.ac.in" target="_blank" rel="noopener noreferrer" style="color: #0369A1; text-decoration: none; font-weight: 600;">Log in to iimcat.ac.in to get your Response Sheet link ↗</a>
          </div>

          <div style="margin-top: 12px; padding: 10px 14px; background: #EFF6FF; border: 1px solid #BFDBFE; border-radius: 8px; font-size: 0.85rem; color: #1E40AF; line-height: 1.5;">
            🔒 <strong>Official Data Disclosure:</strong> FindMyBSchool is an independent counseling resource and does not host or claim to host official CAT test data. All candidate response sheets are securely hosted on TCS iON / Digialm servers under the authority of the CAT Convenor IIM at <a href="https://iimcat.ac.in" target="_blank" rel="noopener noreferrer" style="color: #1D4ED8; font-weight: 700; text-decoration: underline;">iimcat.ac.in</a>. Our tool parses your link directly in your browser.
          </div>
        </div>

        <!-- Mode 2: Manual Sectional Score Calculator -->
        <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
          <h3 style="font-size: 1.15rem; font-weight: 700; color: #0F172A; margin: 0 0 12px;">Manual Sectional Score &amp; Percentile Calculator</h3>
          
          <!-- Slot & Category Selectors -->
          <div style="display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 18px;">
            <div style="flex: 1; min-width: 200px;">
              <label for="staticSlotSelect" style="display: block; font-size: 0.85rem; font-weight: 700; color: #475569; margin-bottom: 6px;">Examination Slot:</label>
              <select id="staticSlotSelect" style="width: 100%; padding: 10px 12px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 0.9rem; background: #F8FAFC;">
                <option value="1">Slot 1 (Morning Session: 8:30 AM - 10:30 AM)</option>
                <option value="2">Slot 2 (Afternoon Session: 12:30 PM - 2:30 PM)</option>
                <option value="3">Slot 3 (Evening Session: 4:30 PM - 6:30 PM)</option>
              </select>
            </div>
            <div style="flex: 1; min-width: 200px;">
              <label for="staticCategorySelect" style="display: block; font-size: 0.85rem; font-weight: 700; color: #475569; margin-bottom: 6px;">Reservation Category:</label>
              <select id="staticCategorySelect" style="width: 100%; padding: 10px 12px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 0.9rem; background: #F8FAFC;">
                <option value="GEN">General / Open (GEN)</option>
                <option value="EWS">General - Economically Weaker Section (EWS)</option>
                <option value="NC-OBC">Other Backward Classes - Non-Creamy (NC-OBC)</option>
                <option value="SC">Scheduled Caste (SC)</option>
                <option value="ST">Scheduled Tribe (ST)</option>
                <option value="PWD">Persons with Benchmark Disability (PwD)</option>
              </select>
            </div>
          </div>

          <!-- Section Grid: VARC, DILR, QA -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; margin-bottom: 20px;">
            
            <!-- Section 1: VARC -->
            <div style="border: 1px solid #BFDBFE; border-radius: 10px; padding: 16px; background: #F8FAFC;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <strong style="color: #1D4ED8; font-size: 0.95rem;">Section 1: VARC</strong>
                <span style="font-size: 0.75rem; background: #DBEAFE; color: #1E40AF; padding: 2px 8px; border-radius: 4px; font-weight: 700;">24 Qs • 72 Marks</span>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 0.85rem;">
                <div>
                  <label style="display: block; color: #475569; margin-bottom: 4px;">Correct MCQ (+3)</label>
                  <input type="number" value="12" min="0" max="19" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; box-sizing: border-box;" />
                </div>
                <div>
                  <label style="display: block; color: #475569; margin-bottom: 4px;">Wrong MCQ (-1)</label>
                  <input type="number" value="4" min="0" max="19" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; box-sizing: border-box;" />
                </div>
                <div>
                  <label style="display: block; color: #475569; margin-bottom: 4px;">Correct TITA (+3)</label>
                  <input type="number" value="2" min="0" max="5" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; box-sizing: border-box;" />
                </div>
                <div>
                  <label style="display: block; color: #475569; margin-bottom: 4px;">Wrong TITA (0)</label>
                  <input type="number" value="1" min="0" max="5" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; box-sizing: border-box;" />
                </div>
              </div>
              <div style="margin-top: 10px; font-size: 0.85rem; font-weight: 700; color: #1E293B;">
                Raw Score: <span style="color: #2563EB;">38 Marks</span> / 72 (~97.5 %ile)
              </div>
            </div>

            <!-- Section 2: DILR -->
            <div style="border: 1px solid #FEF08A; border-radius: 10px; padding: 16px; background: #FEFCE8;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <strong style="color: #A16207; font-size: 0.95rem;">Section 2: DILR</strong>
                <span style="font-size: 0.75rem; background: #FEF9C3; color: #854D0E; padding: 2px 8px; border-radius: 4px; font-weight: 700;">22 Qs • 66 Marks</span>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 0.85rem;">
                <div>
                  <label style="display: block; color: #475569; margin-bottom: 4px;">Correct MCQ (+3)</label>
                  <input type="number" value="8" min="0" max="22" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; box-sizing: border-box;" />
                </div>
                <div>
                  <label style="display: block; color: #475569; margin-bottom: 4px;">Wrong MCQ (-1)</label>
                  <input type="number" value="2" min="0" max="22" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; box-sizing: border-box;" />
                </div>
                <div>
                  <label style="display: block; color: #475569; margin-bottom: 4px;">Correct TITA (+3)</label>
                  <input type="number" value="1" min="0" max="10" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; box-sizing: border-box;" />
                </div>
                <div>
                  <label style="display: block; color: #475569; margin-bottom: 4px;">Wrong TITA (0)</label>
                  <input type="number" value="1" min="0" max="10" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; box-sizing: border-box;" />
                </div>
              </div>
              <div style="margin-top: 10px; font-size: 0.85rem; font-weight: 700; color: #1E293B;">
                Raw Score: <span style="color: #CA8A04;">25 Marks</span> / 66 (~97.25 %ile)
              </div>
            </div>

            <!-- Section 3: QA -->
            <div style="border: 1px solid #BBF7D0; border-radius: 10px; padding: 16px; background: #F0FDF4;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <strong style="color: #15803D; font-size: 0.95rem;">Section 3: QA</strong>
                <span style="font-size: 0.75rem; background: #DCFCE7; color: #166534; padding: 2px 8px; border-radius: 4px; font-weight: 700;">22 Qs • 66 Marks</span>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 0.85rem;">
                <div>
                  <label style="display: block; color: #475569; margin-bottom: 4px;">Correct MCQ (+3)</label>
                  <input type="number" value="9" min="0" max="17" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; box-sizing: border-box;" />
                </div>
                <div>
                  <label style="display: block; color: #475569; margin-bottom: 4px;">Wrong MCQ (-1)</label>
                  <input type="number" value="2" min="0" max="17" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; box-sizing: border-box;" />
                </div>
                <div>
                  <label style="display: block; color: #475569; margin-bottom: 4px;">Correct TITA (+3)</label>
                  <input type="number" value="2" min="0" max="5" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; box-sizing: border-box;" />
                </div>
                <div>
                  <label style="display: block; color: #475569; margin-bottom: 4px;">Wrong TITA (0)</label>
                  <input type="number" value="1" min="0" max="5" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; box-sizing: border-box;" />
                </div>
              </div>
              <div style="margin-top: 10px; font-size: 0.85rem; font-weight: 700; color: #1E293B;">
                Raw Score: <span style="color: #16A34A;">31 Marks</span> / 66 (~98.0 %ile)
              </div>
            </div>

          </div>

          <!-- Score Summary & Projected Percentile Card -->
          <div style="background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%); color: #FFFFFF; border-radius: 12px; padding: 22px; margin-bottom: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
              <div>
                <span style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; color: #94A3B8; font-weight: 700;">Estimated Scorecard</span>
                <div style="font-size: 2.2rem; font-weight: 800; color: #38BDF8; margin: 4px 0;">98.50 %ile</div>
                <div style="font-size: 0.85rem; color: #CBD5E1;">*Estimated All-India Percentile (Statistical Equating Model across ~2.9 Lakh test-takers)</div>
              </div>

              <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                <div style="text-align: center;">
                  <div style="font-size: 1.6rem; font-weight: 800; color: #60A5FA;">94</div>
                  <div style="font-size: 0.75rem; color: #94A3B8;">Raw Score / 204</div>
                </div>
                <div style="text-align: center;">
                  <div style="font-size: 1.6rem; font-weight: 800; color: #4ADE80;">94.20</div>
                  <div style="font-size: 0.75rem; color: #94A3B8;">Scaled Score</div>
                </div>
                <div style="text-align: center;">
                  <div style="font-size: 1.6rem; font-weight: 800; color: #FBBF24;">82.5%</div>
                  <div style="font-size: 0.75rem; color: #94A3B8;">Accuracy Rate</div>
                </div>
                <div style="text-align: center;">
                  <div style="font-size: 1.6rem; font-weight: 800; color: #F87171;">-8 M</div>
                  <div style="font-size: 0.75rem; color: #94A3B8;">MCQ Penalty</div>
                </div>
              </div>
            </div>
          </div>

          <!-- College Predictor Buckets: Ambitious / Moderate / Safe -->
          <div>
            <h3 style="font-size: 1.25rem; font-weight: 800; color: #0F172A; margin: 0 0 8px;">2. Predicted B-School Interview Calls (Ambitious, Moderate, Safe)</h3>
            <p style="color: #64748B; font-size: 0.9rem; margin: 0 0 16px;">Categorized by admission probability based on past final shortlist criteria and composite scoring formulas:</p>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;">
              
              <!-- Ambitious Card -->
              <div style="border: 2px solid #FCA5A5; border-radius: 12px; padding: 18px; background: #FFF5F5;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                  <span style="font-size: 0.95rem; font-weight: 800; color: #DC2626; display: flex; align-items: center; gap: 6px;">
                    <span>🚀 Ambitious / Dream Calls</span>
                  </span>
                  <span style="font-size: 0.75rem; background: #FEE2E2; color: #991B1B; padding: 2px 8px; border-radius: 4px; font-weight: 700;">99.2+ Cutoff</span>
                </div>
                <p style="font-size: 0.85rem; color: #7F1D1D; margin: 0 0 12px;">High-reach institutes requiring exceptional academic diversity, 90%+ 10th/12th marks, or near-flawless CAT percentiles:</p>
                <ul style="margin: 0; padding-left: 18px; font-size: 0.85rem; color: #1E293B; line-height: 1.7;">
                  <li><strong><a href="/colleges/iim-ahmedabad" style="color: #6B2CF5; text-decoration: none;">IIM Ahmedabad</a></strong> (PGP) • Cutoff: 99.5%ile (GEN) / 94.0%ile (NC-OBC)</li>
                  <li><strong><a href="/colleges/iim-bangalore" style="color: #6B2CF5; text-decoration: none;">IIM Bangalore</a></strong> (PGP) • Cutoff: 99.3%ile (GEN) / 93.5%ile (NC-OBC)</li>
                  <li><strong><a href="/colleges/iim-calcutta" style="color: #6B2CF5; text-decoration: none;">IIM Calcutta</a></strong> (MBA) • Cutoff: 99.4%ile (GEN) / 93.0%ile (NC-OBC)</li>
                  <li><strong><a href="/colleges/fms-delhi" style="color: #6B2CF5; text-decoration: none;">FMS Delhi</a></strong> • Cutoff: 99.2%ile (High ROI • ₹2.0 Lakhs Fee)</li>
                </ul>
              </div>

              <!-- Moderate Card -->
              <div style="border: 2px solid #FDE047; border-radius: 12px; padding: 18px; background: #FEFCE8;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                  <span style="font-size: 0.95rem; font-weight: 800; color: #854D0E; display: flex; align-items: center; gap: 6px;">
                    <span>🎯 Moderate / Target Calls</span>
                  </span>
                  <span style="font-size: 0.75rem; background: #FEF9C3; color: #713F12; padding: 2px 8px; border-radius: 4px; font-weight: 700;">94–98 Cutoff</span>
                </div>
                <p style="font-size: 0.85rem; color: #713F12; margin: 0 0 12px;">Highly competitive institutions where an interview call is likely if sectional criteria are satisfied:</p>
                <ul style="margin: 0; padding-left: 18px; font-size: 0.85rem; color: #1E293B; line-height: 1.7;">
                  <li><strong><a href="/colleges/iim-lucknow" style="color: #6B2CF5; text-decoration: none;">IIM Lucknow</a></strong> / <strong><a href="/colleges/iim-kozhikode" style="color: #6B2CF5; text-decoration: none;">IIM Kozhikode</a></strong> • Cutoff: 97.5%ile (GEN)</li>
                  <li><strong><a href="/colleges/spjimr-mumbai" style="color: #6B2CF5; text-decoration: none;">SPJIMR Mumbai</a></strong> • Profile Call: 85%ile+ / Score Call: 95%ile+</li>
                  <li><strong><a href="/colleges/mdi-gurgaon" style="color: #6B2CF5; text-decoration: none;">MDI Gurgaon</a></strong> (PGDM) • Cutoff: 95.0%ile+</li>
                  <li><strong><a href="/colleges/iit-bombay-sjmsom" style="color: #6B2CF5; text-decoration: none;">IIT Bombay (SJMSOM)</a></strong> • Cutoff: 98.0%ile+ (Engineering)</li>
                  <li><strong><a href="/colleges/iift-delhi" style="color: #6B2CF5; text-decoration: none;">IIFT Delhi</a></strong> (MBA-IB) • Cutoff: 96.5%ile+</li>
                </ul>
              </div>

              <!-- Safe Card -->
              <div style="border: 2px solid #86EFAC; border-radius: 12px; padding: 18px; background: #F0FDF4;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                  <span style="font-size: 0.95rem; font-weight: 800; color: #166534; display: flex; align-items: center; gap: 6px;">
                    <span>🛡️ Safe / High Conversion Calls</span>
                  </span>
                  <span style="font-size: 0.75rem; background: #DCFCE7; color: #14532D; padding: 2px 8px; border-radius: 4px; font-weight: 700;">80–93 Cutoff</span>
                </div>
                <p style="font-size: 0.85rem; color: #14532D; margin: 0 0 12px;">Strong probability of securing both an interview call and a final admission conversion:</p>
                <ul style="margin: 0; padding-left: 18px; font-size: 0.85rem; color: #1E293B; line-height: 1.7;">
                  <li><strong>CAP New IIMs</strong> (<a href="/colleges/iim-udaipur" style="color: #6B2CF5; text-decoration: none;">Udaipur</a>, <a href="/colleges/iim-raipur" style="color: #6B2CF5; text-decoration: none;">Raipur</a>, <a href="/colleges/iim-ranchi" style="color: #6B2CF5; text-decoration: none;">Ranchi</a>, Trichy) • Cutoff: 92–94%ile</li>
                  <li><strong>Baby IIMs</strong> (<a href="/colleges/iim-bodh-gaya" style="color: #6B2CF5; text-decoration: none;">Bodh Gaya</a>, Jammu, Sambalpur, Amritsar) • Cutoff: 88–90%ile</li>
                  <li><strong><a href="/colleges/imt-ghaziabad" style="color: #6B2CF5; text-decoration: none;">IMT Ghaziabad</a></strong> • Cutoff: 90.0%ile+ (Marketing Flagship)</li>
                  <li><strong><a href="/colleges/imi-new-delhi" style="color: #6B2CF5; text-decoration: none;">IMI New Delhi</a></strong> • Cutoff: 88.0%ile+</li>
                  <li><strong><a href="/colleges/gim-goa" style="color: #6B2CF5; text-decoration: none;">GIM Goa</a></strong> / <strong><a href="/colleges/tapmi-manipal" style="color: #6B2CF5; text-decoration: none;">TAPMI Manipal</a></strong> • Cutoff: 85.0%ile+</li>
                </ul>
              </div>

            </div>
          </div>

        </div>

      </section>

      <!-- ========================================================= -->
      <!-- SECTION 1: HOW TO CALCULATE CAT SCORE WITH WORKED EXAMPLE -->
      <!-- ========================================================= -->
      <section style="margin-bottom: 40px;">
        <h2 style="font-size: 1.65rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">How to Calculate Your CAT 2026 Raw Score (Step-by-Step Worked Example)</h2>
        <p style="color: #475569; font-size: 1.05rem; line-height: 1.7; margin: 0 0 16px;">
          Calculating your Common Admission Test (CAT) raw score from the official answer key involves applying the precise 3-tier scoring rule established by the Indian Institutes of Management. Many students make critical arithmetic errors by applying negative marking indiscriminately across all question types or misinterpreting omitted questions.
        </p>

        <h3 style="font-size: 1.3rem; font-weight: 700; color: #0F172A; margin: 20px 0 10px;">The Official CAT 2026 Marking Scheme (+3, -1, 0 Scheme)</h3>
        <p style="color: #475569; font-size: 1rem; line-height: 1.7; margin: 0 0 16px;">
          The CAT question paper consists of 68 questions partitioned into two distinct answer formats: Multiple Choice Questions (MCQs) and Non-MCQ Type In The Answer (TITA) questions. Each format has a distinct penalty model:
        </p>

        <div style="overflow-x: auto; margin-bottom: 20px;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.95rem; border: 1px solid #E2E8F0; border-radius: 8px;">
            <thead>
              <tr style="background: #F8FAFC; border-bottom: 2px solid #E2E8F0;">
                <th style="padding: 12px 16px; font-weight: 700; color: #0F172A;">Question Category</th>
                <th style="padding: 12px 16px; font-weight: 700; color: #0F172A;">Correct Response</th>
                <th style="padding: 12px 16px; font-weight: 700; color: #0F172A;">Incorrect Response</th>
                <th style="padding: 12px 16px; font-weight: 700; color: #0F172A;">Unattempted / Skipped</th>
                <th style="padding: 12px 16px; font-weight: 700; color: #0F172A;">Strategic Implication</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #FFFFFF;">
                <td style="padding: 12px 16px;"><strong>Multiple Choice Questions (MCQs)</strong></td>
                <td style="padding: 12px 16px; color: #16A34A; font-weight: 700;">+3 Marks</td>
                <td style="padding: 12px 16px; color: #DC2626; font-weight: 700;">-1 Mark (-33.3%)</td>
                <td style="padding: 12px 16px;">0 Marks</td>
                <td style="padding: 12px 16px; font-size: 0.85rem; color: #475569;">Avoid blind guessing; 1 wrong answer negates 33% of a correct answer.</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #F8FAFC;">
                <td style="padding: 12px 16px;"><strong>Non-MCQ / TITA Questions</strong></td>
                <td style="padding: 12px 16px; color: #16A34A; font-weight: 700;">+3 Marks</td>
                <td style="padding: 12px 16px; color: #2563EB; font-weight: 700;">0 Marks (Zero Penalty)</td>
                <td style="padding: 12px 16px;">0 Marks</td>
                <td style="padding: 12px 16px; font-size: 0.85rem; color: #475569;">Zero downside; candidates should attempt 100% of TITA questions.</td>
              </tr>
              <tr style="background: #FFFFFF;">
                <td style="padding: 12px 16px;"><strong>Total Paper (68 Questions)</strong></td>
                <td style="padding: 12px 16px; font-weight: 700;">Max: 204 Marks</td>
                <td style="padding: 12px 16px;">Sectional caps apply</td>
                <td style="padding: 12px 16px;">0 Marks</td>
                <td style="padding: 12px 16px; font-size: 0.85rem; color: #475569;">120 minutes test duration (40 mins strictly per section).</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 style="font-size: 1.3rem; font-weight: 700; color: #0F172A; margin: 20px 0 10px;">Comprehensive Worked Calculation Example: 66-Question Breakdown</h3>
        <p style="color: #475569; font-size: 1rem; line-height: 1.7; margin: 0 0 16px;">
          Consider candidate Priya who took Slot 2. Let us trace her question-by-question scoring across all three sections to demonstrate how raw marks are tabulated:
        </p>

        <div style="background: #FAF5FF; border: 1.5px solid #D8B4FE; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
          <h4 style="margin: 0 0 12px; color: #581C87; font-size: 1.1rem; font-weight: 800;">Candidate Priya's Sectional Audit:</h4>
          
          <div style="margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px solid #E9D5FF;">
            <strong style="color: #1E293B;">Section 1: VARC (24 Questions Total • 19 MCQs + 5 TITA)</strong>
            <div style="color: #4C1D95; font-size: 0.95rem; margin-top: 4px;">
              • Correct MCQs: 14 &times; (+3) = +42 Marks<br />
              • Incorrect MCQs: 3 &times; (-1) = -3 Marks<br />
              • Correct TITA: 2 &times; (+3) = +6 Marks<br />
              • Incorrect TITA: 1 &times; (0) = 0 Marks<br />
              • Unattempted: 4 &times; (0) = 0 Marks<br />
              <strong>&rArr; VARC Raw Score = 42 - 3 + 6 - 0 = 45 Marks out of 72</strong>
            </div>
          </div>

          <div style="margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px solid #E9D5FF;">
            <strong style="color: #1E293B;">Section 2: DILR (22 Questions Total • 16–17 MCQs + 5–6 TITA)</strong>
            <div style="color: #4C1D95; font-size: 0.95rem; margin-top: 4px;">
              • Correct MCQs: 8 &times; (+3) = +24 Marks<br />
              • Incorrect MCQs: 2 &times; (-1) = -2 Marks<br />
              • Correct TITA: 2 &times; (+3) = +6 Marks<br />
              • Incorrect TITA: 1 &times; (0) = 0 Marks<br />
              • Unattempted: 9 &times; (0) = 0 Marks<br />
              <strong>&rArr; DILR Raw Score = 24 - 2 + 6 - 0 = 28 Marks out of 66</strong>
            </div>
          </div>

          <div style="margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px solid #E9D5FF;">
            <strong style="color: #1E293B;">Section 3: QA (22 Questions Total • 17 MCQs + 5 TITA)</strong>
            <div style="color: #4C1D95; font-size: 0.95rem; margin-top: 4px;">
              • Correct MCQs: 10 &times; (+3) = +30 Marks<br />
              • Incorrect MCQs: 2 &times; (-1) = -2 Marks<br />
              • Correct TITA: 1 &times; (+3) = +3 Marks<br />
              • Incorrect TITA: 2 &times; (0) = 0 Marks<br />
              • Unattempted: 7 &times; (0) = 0 Marks<br />
              <strong>&rArr; QA Raw Score = 30 - 2 + 3 - 0 = 31 Marks out of 66</strong>
            </div>
          </div>

          <div style="background: #FFFFFF; border: 1px solid #C084FC; border-radius: 8px; padding: 12px 16px; color: #581C87; font-weight: 700; font-size: 1.05rem;">
            Total Raw Score = 45 (VARC) + 28 (DILR) + 31 (QA) = 104 Marks / 204 Marks<br />
            <span style="font-size: 0.9rem; font-weight: 500; color: #6B21A8;">Projected All-India Scaled Percentile: ~99.45%ile (Eligible for IIM Ahmedabad, IIM Bangalore, IIM Calcutta, and FMS Delhi shortlists).</span>
          </div>
        </div>

      </section>

      <!-- ========================================================= -->
      <!-- SECTION 2: HOW TO CHECK ANSWER KEY & RESPONSE SHEET ON IIMCAT.AC.IN -->
      <!-- ========================================================= -->
      <section style="margin-bottom: 40px;">
        <h2 style="font-size: 1.65rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">How to Check CAT 2026 Answer Key &amp; Response Sheet on iimcat.ac.in</h2>
        <p style="color: #475569; font-size: 1.05rem; line-height: 1.7; margin: 0 0 16px;">
          The provisional CAT answer key and individual candidate response sheets are released exclusively on the official exam website: <a href="https://iimcat.ac.in" target="_blank" rel="noopener noreferrer" style="color: #6B2CF5; font-weight: 700; text-decoration: underline;">iimcat.ac.in</a>. To avoid falling victim to phishing domains or unauthorized third-party mirrors, follow these certified verification steps:
        </p>

        <h3 style="font-size: 1.3rem; font-weight: 700; color: #0F172A; margin: 20px 0 10px;">Step-by-Step Guide to Download Digialm Response Sheet</h3>
        <ol style="padding-left: 20px; color: #334155; font-size: 1rem; line-height: 1.8; margin-bottom: 20px;">
          <li><strong>Navigate to Official Portal:</strong> Open your browser and navigate directly to <a href="https://iimcat.ac.in" target="_blank" rel="noopener noreferrer" style="color: #6B2CF5; font-weight: 600;">iimcat.ac.in</a>. Verify that the SSL lock icon is secure.</li>
          <li><strong>Registered Candidate Login:</strong> Click on the button labeled <em>"Registered Candidate Login"</em>. Enter your CAT User ID (e.g., CAT26XXXXX) and Password created during registration.</li>
          <li><strong>Navigate to Candidate Response Tab:</strong> Once inside your applicant dashboard, locate and click the third tab titled <strong>"Candidate Response"</strong>.</li>
          <li><strong>Generate Response Sheet:</strong> Click the small blue hyperlink stating <em>"Click here to generate your response sheet for CAT 2026"</em>. A new browser tab will launch, hosted on TCS iON's official content delivery network (<code style="background: #F1F5F9; padding: 2px 6px; border-radius: 4px;">cdn.digialm.com</code>).</li>
          <li><strong>Save HTML &amp; Copy Link:</strong> Press <kbd style="background: #E2E8F0; padding: 2px 6px; border-radius: 4px; font-family: monospace;">Ctrl + S</kbd> (Windows) or <kbd style="background: #E2E8F0; padding: 2px 6px; border-radius: 4px; font-family: monospace;">Cmd + S</kbd> (Mac) to save a complete backup HTML file to your local computer.</li>
          <li><strong>Paste into FindMyBSchool Calculator:</strong> Copy the complete URL starting with <code style="color: #6B2CF5;">https://cdn.digialm.com/...</code> from the address bar, paste it into our calculator above, and click <em>"Scan Response Sheet"</em> for an automated 66-question analysis in 2 seconds.</li>
        </ol>

        <h3 style="font-size: 1.3rem; font-weight: 700; color: #0F172A; margin: 20px 0 10px;">How to Raise Objections in the Official CAT Objection Window</h3>
        <p style="color: #475569; font-size: 1rem; line-height: 1.7; margin: 0 0 14px;">
          If you discover an unambiguous discrepancy in the provisional answer key—such as a question with multiple valid answers, zero correct options, or an erroneous official answer—you can lodge a formal challenge through the <strong>Objection Management</strong> portal on <a href="https://iimcat.ac.in" target="_blank" rel="noopener noreferrer" style="color: #6B2CF5; font-weight: 600;">iimcat.ac.in</a>:
        </p>

        <ul style="padding-left: 20px; color: #334155; font-size: 0.95rem; line-height: 1.8; margin-bottom: 20px;">
          <li><strong>Objection Window Duration:</strong> The objection window opens for exactly 3 to 4 days following the release of the provisional key (typically 10:00 AM on opening day to 5:00 PM on closing day).</li>
          <li><strong>Non-Refundable Challenge Fee:</strong> A statutory fee of <strong>₹1,200 per questioned challenge</strong> (+ transaction processing charges) must be submitted via credit card, debit card, or net banking.</li>
          <li><strong>Documentary Proof:</strong> You must attach clear, scanned documentary justification (such as pages from standard academic reference textbooks like Arun Sharma, Sarvesh Verma, or authoritative academic papers).</li>
          <li><strong>Fee Refund Policy:</strong> If the subject expert panel upholds your objection, the provisional answer key is amended, scores of all affected candidates across that slot are updated, and the full <strong>₹1,200 fee is refunded</strong> back to your original payment method.</li>
        </ul>
      </section>

      <!-- ========================================================= -->
      <!-- SECTION 3: SCORE VS PERCENTILE & NORMALIZATION EXPLAINED -->
      <!-- ========================================================= -->
      <section style="margin-bottom: 40px;" id="marks-vs-percentile">
        <h2 style="font-size: 1.65rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">CAT Score vs Percentile 2026: Raw Score to Scaled Score Explained</h2>
        <p style="color: #475569; font-size: 1.05rem; line-height: 1.7; margin: 0 0 16px;">
          A common misconception among aspirants is that your CAT percentile directly reflects the percentage of questions you answered correctly. In reality, CAT uses a three-tier conversion hierarchy: <strong>Raw Score &rarr; Scaled Score &rarr; National Percentile Rank</strong>.
        </p>

        <h3 style="font-size: 1.3rem; font-weight: 700; color: #0F172A; margin: 20px 0 10px;">Slot Normalization &amp; Equipercentile Equating Method</h3>
        <p style="color: #475569; font-size: 1rem; line-height: 1.7; margin: 0 0 14px;">
          Because CAT is administered across three discrete sessions—Slot 1 (Morning), Slot 2 (Afternoon), and Slot 3 (Evening)—natural variations in question difficulty inevitably occur. To ensure no candidate is penalized for getting a tougher slot, IIMs employ an <strong>equipercentile equating statistical normalization model</strong>:
        </p>

        <div style="background: #0F172A; color: #E2E8F0; padding: 20px 24px; border-radius: 12px; font-family: monospace; font-size: 0.95rem; line-height: 1.8; margin-bottom: 20px;">
          <div style="color: #38BDF8; font-weight: 700; margin-bottom: 6px;"># Official IIM Scaled Score Equating Formula:</div>
          Scaled Score (S_scaled) = M_g + [ (S_raw - M_i) / SD_i ] &times; SD_g<br /><br />
          Where:<br />
          &bull; S_raw = Candidate's actual raw marks in the section<br />
          &bull; M_i = Mean raw score of all candidates in test session (slot) i<br />
          &bull; SD_i = Standard deviation of raw scores in test session i<br />
          &bull; M_g = Master global mean across all 3 test slots combined<br />
          &bull; SD_g = Master global standard deviation across all 3 test slots combined<br /><br />
          <div style="color: #38BDF8; font-weight: 700; margin-bottom: 6px;"># All-India Percentile Rank Formula:</div>
          Percentile (P) = [ (N - R) / N ] &times; 100<br />
          Where N = Total test-takers across India (~2.9 Lakh candidates), R = Assigned national merit rank.
        </div>

        <h3 style="font-size: 1.3rem; font-weight: 700; color: #0F172A; margin: 20px 0 10px;">Expected CAT 2026 Marks vs Percentile Table (204 Max Marks)</h3>
        <p style="color: #475569; font-size: 0.95rem; line-height: 1.6; margin: 0 0 16px;">
          Based on verified empirical score distributions across recent 68-question CAT administrations (~2.9 Lakh candidates), the following benchmarks indicate the scaled scores required to hit key percentile bands:
        </p>

        <div style="overflow-x: auto; border: 1px solid #E2E8F0; border-radius: 10px; margin-bottom: 20px;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.92rem;">
            <thead>
              <tr style="background: #F8FAFC; border-bottom: 2px solid #E2E8F0;">
                <th style="padding: 12px 14px; font-weight: 700; color: #0F172A;">Target Percentile</th>
                <th style="padding: 12px 14px; font-weight: 700; color: #0F172A;">Overall Scaled Marks (204M)</th>
                <th style="padding: 12px 14px; font-weight: 700; color: #0F172A;">VARC (72M)</th>
                <th style="padding: 12px 14px; font-weight: 700; color: #0F172A;">DILR (66M)</th>
                <th style="padding: 12px 14px; font-weight: 700; color: #0F172A;">QA (66M)</th>
                <th style="padding: 12px 14px; font-weight: 700; color: #0F172A;">Eligible Top B-Schools</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #FFFFFF;">
                <td style="padding: 12px 14px;"><strong style="color: #6B2CF5;">99.9+ %ile</strong></td>
                <td style="padding: 12px 14px;"><strong>110 – 125+ Marks</strong></td>
                <td style="padding: 12px 14px;">46+ Marks</td>
                <td style="padding: 12px 14px;">38+ Marks</td>
                <td style="padding: 12px 14px;">42+ Marks</td>
                <td style="padding: 12px 14px;"><a href="/colleges/iim-ahmedabad" style="color: #6B2CF5; text-decoration: none;">IIM Ahmedabad</a>, <a href="/colleges/iim-bangalore" style="color: #6B2CF5; text-decoration: none;">IIM Bangalore</a>, <a href="/colleges/iim-calcutta" style="color: #6B2CF5; text-decoration: none;">IIM Calcutta</a>, <a href="/colleges/fms-delhi" style="color: #6B2CF5; text-decoration: none;">FMS Delhi</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #F8FAFC;">
                <td style="padding: 12px 14px;"><strong style="color: #6B2CF5;">99.5+ %ile</strong></td>
                <td style="padding: 12px 14px;"><strong>95 – 109 Marks</strong></td>
                <td style="padding: 12px 14px;">42+ Marks</td>
                <td style="padding: 12px 14px;">32+ Marks</td>
                <td style="padding: 12px 14px;">35+ Marks</td>
                <td style="padding: 12px 14px;"><a href="/colleges/iim-lucknow" style="color: #6B2CF5; text-decoration: none;">IIM Lucknow</a>, <a href="/colleges/iim-kozhikode" style="color: #6B2CF5; text-decoration: none;">IIM Kozhikode</a>, <a href="/colleges/spjimr-mumbai" style="color: #6B2CF5; text-decoration: none;">SPJIMR Mumbai</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #FFFFFF;">
                <td style="padding: 12px 14px;"><strong style="color: #6B2CF5;">99.0+ %ile</strong></td>
                <td style="padding: 12px 14px;"><strong>82 – 94 Marks</strong></td>
                <td style="padding: 12px 14px;">38+ Marks</td>
                <td style="padding: 12px 14px;">28+ Marks</td>
                <td style="padding: 12px 14px;">30+ Marks</td>
                <td style="padding: 12px 14px;"><a href="/colleges/iim-indore" style="color: #6B2CF5; text-decoration: none;">IIM Indore</a>, <a href="/colleges/mdi-gurgaon" style="color: #6B2CF5; text-decoration: none;">MDI Gurgaon</a>, <a href="/colleges/iit-bombay-sjmsom" style="color: #6B2CF5; text-decoration: none;">IIT Bombay (SJMSOM)</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #F8FAFC;">
                <td style="padding: 12px 14px;"><strong>98.0+ %ile</strong></td>
                <td style="padding: 12px 14px;">75 – 81 Marks</td>
                <td style="padding: 12px 14px;">34+ Marks</td>
                <td style="padding: 12px 14px;">24+ Marks</td>
                <td style="padding: 12px 14px;">26+ Marks</td>
                <td style="padding: 12px 14px;"><a href="/colleges/iift-delhi" style="color: #6B2CF5; text-decoration: none;">IIFT Delhi</a>, <a href="/colleges/iim-shillong" style="color: #6B2CF5; text-decoration: none;">IIM Shillong</a>, CAP IIMs (Udaipur, Trichy)</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #FFFFFF;">
                <td style="padding: 12px 14px;"><strong>95.0+ %ile</strong></td>
                <td style="padding: 12px 14px;">60 – 74 Marks</td>
                <td style="padding: 12px 14px;">28+ Marks</td>
                <td style="padding: 12px 14px;">19+ Marks</td>
                <td style="padding: 12px 14px;">21+ Marks</td>
                <td style="padding: 12px 14px;"><a href="/colleges/iim-raipur" style="color: #6B2CF5; text-decoration: none;">IIM Raipur</a>, <a href="/colleges/iim-ranchi" style="color: #6B2CF5; text-decoration: none;">IIM Ranchi</a>, DMS IIT Delhi, DSE Delhi</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #F8FAFC;">
                <td style="padding: 12px 14px;"><strong>90.0+ %ile</strong></td>
                <td style="padding: 12px 14px;">48 – 59 Marks</td>
                <td style="padding: 12px 14px;">23+ Marks</td>
                <td style="padding: 12px 14px;">15+ Marks</td>
                <td style="padding: 12px 14px;">16+ Marks</td>
                <td style="padding: 12px 14px;"><a href="/colleges/imt-ghaziabad" style="color: #6B2CF5; text-decoration: none;">IMT Ghaziabad</a>, <a href="/colleges/imi-new-delhi" style="color: #6B2CF5; text-decoration: none;">IMI New Delhi</a>, <a href="/colleges/gim-goa" style="color: #6B2CF5; text-decoration: none;">GIM Goa</a>, Baby IIMs</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #FFFFFF;">
                <td style="padding: 12px 14px;"><strong>85.0+ %ile</strong></td>
                <td style="padding: 12px 14px;">38 – 47 Marks</td>
                <td style="padding: 12px 14px;">18+ Marks</td>
                <td style="padding: 12px 14px;">12+ Marks</td>
                <td style="padding: 12px 14px;">13+ Marks</td>
                <td style="padding: 12px 14px;"><a href="/colleges/tapmi-manipal" style="color: #6B2CF5; text-decoration: none;">TAPMI Manipal</a>, <a href="/colleges/fore-school-delhi" style="color: #6B2CF5; text-decoration: none;">FORE School Delhi</a>, Great Lakes Chennai</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #F8FAFC;">
                <td style="padding: 12px 14px;"><strong>80.0+ %ile</strong></td>
                <td style="padding: 12px 14px;">32 – 37 Marks</td>
                <td style="padding: 12px 14px;">14+ Marks</td>
                <td style="padding: 12px 14px;">10+ Marks</td>
                <td style="padding: 12px 14px;">10+ Marks</td>
                <td style="padding: 12px 14px;"><a href="/colleges/bimtech-noida" style="color: #6B2CF5; text-decoration: none;">BIMTECH Greater Noida</a>, <a href="/colleges/kj-somaiya-mumbai" style="color: #6B2CF5; text-decoration: none;">K J Somaiya Mumbai</a>, IRMA Anand</td>
              </tr>
              <tr style="background: #FFFFFF;">
                <td style="padding: 12px 14px;"><strong>70.0+ %ile</strong></td>
                <td style="padding: 12px 14px;">22 – 31 Marks</td>
                <td style="padding: 12px 14px;">10+ Marks</td>
                <td style="padding: 12px 14px;">7+ Marks</td>
                <td style="padding: 12px 14px;">7+ Marks</td>
                <td style="padding: 12px 14px;"><a href="/blog/colleges-for-70-percentile-in-cat-2026" style="color: #6B2CF5; text-decoration: none;">Top Colleges for 70 Percentile in CAT</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- SECTION 4: EXPECTED COLLEGES BY PERCENTILE BAND -->
      <!-- ========================================================= -->
      <section style="margin-bottom: 40px;">
        <h2 style="font-size: 1.65rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">CAT College Predictor 2026: Expected Colleges by Percentile Band</h2>
        <p style="color: #475569; font-size: 1.05rem; line-height: 1.7; margin: 0 0 16px;">
          Business school admissions in India follow distinct tier brackets. While candidates often fixate solely on the top 3 IIMs, high-caliber corporate placements, strong return on investment (ROI), and prestigious alumni networks exist across multiple percentile tiers.
        </p>

        <h3 style="font-size: 1.3rem; font-weight: 700; color: #0F172A; margin: 20px 0 10px;">99+ Percentile Band (Ambitious / Mega Premier: BLACKI IIMs &amp; FMS Delhi)</h3>
        <p style="color: #475569; font-size: 1rem; line-height: 1.7; margin: 0 0 14px;">
          This elite band commands immediate shortlists for flagship MBA / PGP programs from the original legacy IIMs (<a href="/colleges/iim-ahmedabad" style="color: #6B2CF5; font-weight: 600;">IIM Ahmedabad</a>, <a href="/colleges/iim-bangalore" style="color: #6B2CF5; font-weight: 600;">IIM Bangalore</a>, <a href="/colleges/iim-calcutta" style="color: #6B2CF5; font-weight: 600;">IIM Calcutta</a>, <a href="/colleges/iim-lucknow" style="color: #6B2CF5; font-weight: 600;">IIM Lucknow</a>, <a href="/colleges/iim-kozhikode" style="color: #6B2CF5; font-weight: 600;">IIM Kozhikode</a>, and <a href="/colleges/iim-indore" style="color: #6B2CF5; font-weight: 600;">IIM Indore</a>) alongside <a href="/colleges/fms-delhi" style="color: #6B2CF5; font-weight: 600;">FMS Delhi</a>. General engineering males (GEMs) generally require 99.5+ percentile, while non-engineers and female candidates with 90%+ academic consistency convert calls between 98.8 and 99.2 percentile.
        </p>

        <h3 style="font-size: 1.3rem; font-weight: 700; color: #0F172A; margin: 20px 0 10px;">90–98 Percentile Band (Moderate / Target: CAP New IIMs, MDI, SPJIMR, IITs, IIFT)</h3>
        <p style="color: #475569; font-size: 1rem; line-height: 1.7; margin: 0 0 14px;">
          The 90 to 98 percentile window represents the richest opportunity zone for MBA applicants. Candidates in this bracket are eligible for:
        </p>
        <ul style="padding-left: 20px; color: #334155; font-size: 0.95rem; line-height: 1.8; margin-bottom: 16px;">
          <li><strong>Common Admission Process (CAP) New IIMs:</strong> <a href="/colleges/iim-udaipur" style="color: #6B2CF5;">IIM Udaipur</a>, <a href="/colleges/iim-trichy" style="color: #6B2CF5;">IIM Trichy</a>, <a href="/colleges/iim-raipur" style="color: #6B2CF5;">IIM Raipur</a>, <a href="/colleges/iim-ranchi" style="color: #6B2CF5;">IIM Ranchi</a>, and <a href="/colleges/iim-kashipur" style="color: #6B2CF5;">IIM Kashipur</a> feature cutoffs around 92 to 94 percentile for General candidates (77%ile for NC-OBC).</li>
          <li><strong>Autonomous Premier Business Schools:</strong> <a href="/colleges/spjimr-mumbai" style="color: #6B2CF5;">SPJIMR Mumbai</a> (which offers profile-based calls at 85+ percentile), <a href="/colleges/mdi-gurgaon" style="color: #6B2CF5;">MDI Gurgaon</a> (95+ percentile), and <a href="/colleges/iift-delhi" style="color: #6B2CF5;">IIFT Delhi</a> (96.5+ percentile).</li>
          <li><strong>Top IIT Management Departments:</strong> <a href="/colleges/iit-bombay-sjmsom" style="color: #6B2CF5;">SJMSOM IIT Bombay</a> and <a href="/colleges/dms-iit-delhi" style="color: #6B2CF5;">DMS IIT Delhi</a>, which offer average placement packages exceeding ₹28 LPA at lower tuition fees.</li>
        </ul>

        <h3 style="font-size: 1.3rem; font-weight: 700; color: #0F172A; margin: 20px 0 10px;">70–89 Percentile Band (Safe / Backup: Baby IIMs, IMT, IMI, FORE, TAPMI, GIM)</h3>
        <p style="color: #475569; font-size: 1rem; line-height: 1.7; margin: 0 0 14px;">
          Scoring between 70 and 89 percentile provides access to accredited, AICTE-approved, NBA-accredited business schools with verified median compensation between ₹12 LPA and ₹18 LPA:
        </p>
        <ul style="padding-left: 20px; color: #334155; font-size: 0.95rem; line-height: 1.8; margin-bottom: 16px;">
          <li><strong>Baby IIMs (85–90 Percentile):</strong> <a href="/colleges/iim-bodh-gaya" style="color: #6B2CF5;">IIM Bodh Gaya</a>, <a href="/colleges/iim-jammu" style="color: #6B2CF5;">IIM Jammu</a>, <a href="/colleges/iim-sambalpur" style="color: #6B2CF5;">IIM Sambalpur</a>, <a href="/colleges/iim-sirmaur" style="color: #6B2CF5;">IIM Sirmaur</a>, and <a href="/colleges/iim-amritsar" style="color: #6B2CF5;">IIM Amritsar</a>.</li>
          <li><strong>Tier-1.5 / Top Tier-2 PGDM Institutes (80–90 Percentile):</strong> <a href="/colleges/imt-ghaziabad" style="color: #6B2CF5;">IMT Ghaziabad</a>, <a href="/colleges/imi-new-delhi" style="color: #6B2CF5;">IMI New Delhi</a>, <a href="/colleges/gim-goa" style="color: #6B2CF5;">GIM Goa</a>, <a href="/colleges/tapmi-manipal" style="color: #6B2CF5;">TAPMI Manipal</a>, <a href="/colleges/fore-school-delhi" style="color: #6B2CF5;">FORE School of Management Delhi</a>, and <a href="/colleges/great-lakes-chennai" style="color: #6B2CF5;">Great Lakes Chennai</a>.</li>
          <li><strong>Metro PGDM Hubs (70–80 Percentile):</strong> <a href="/colleges/bimtech-noida" style="color: #6B2CF5;">BIMTECH Greater Noida</a>, <a href="/colleges/kj-somaiya-mumbai" style="color: #6B2CF5;">K J Somaiya Mumbai</a>, <a href="/colleges/liba-chennai" style="color: #6B2CF5;">LIBA Chennai</a>, <a href="/colleges/irma-anand" style="color: #6B2CF5;">IRMA Anand</a>, and leading city hubs in Delhi NCR and Pune. Read our detailed guide on <a href="/blog/colleges-for-80-percentile-in-cat-2026" style="color: #6B2CF5; font-weight: 600;">Best Colleges for 80 Percentile in CAT</a>.</li>
        </ul>
      </section>

      <!-- ========================================================= -->
      <!-- SECTION 5: OFFICIAL CAT 2026 ADMISSION TIMELINE -->
      <!-- ========================================================= -->
      <section style="margin-bottom: 40px;">
        <h2 style="font-size: 1.65rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">Official CAT 2026 Admission Timeline &amp; Key Milestone Dates</h2>
        <p style="color: #475569; font-size: 1.05rem; line-height: 1.7; margin: 0 0 16px;">
          Adhering strictly to official deadlines prevents disqualification from objection filings and college application windows. Below is the verified schedule based on past institutional calendars (dates subject to the official notification at <a href="https://iimcat.ac.in" target="_blank" rel="noopener noreferrer" style="color: #6B2CF5; text-decoration: underline;">iimcat.ac.in</a>):
        </p>

        <div style="overflow-x: auto; border: 1px solid #E2E8F0; border-radius: 10px; margin-bottom: 20px;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.95rem;">
            <thead>
              <tr style="background: #F8FAFC; border-bottom: 2px solid #E2E8F0;">
                <th style="padding: 12px 16px; font-weight: 700; color: #0F172A;">Milestone Event</th>
                <th style="padding: 12px 16px; font-weight: 700; color: #0F172A;">Scheduled Date / Window</th>
                <th style="padding: 12px 16px; font-weight: 700; color: #0F172A;">Key Candidate Action Required</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #FFFFFF;">
                <td style="padding: 12px 16px;"><strong>CAT 2026 Examination</strong></td>
                <td style="padding: 12px 16px;">Sunday, November 29, 2026</td>
                <td style="padding: 12px 16px; color: #475569;">Administered across Slot 1 (8:30 AM), Slot 2 (12:30 PM), and Slot 3 (4:30 PM).</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #F8FAFC;">
                <td style="padding: 12px 16px;"><strong>Provisional Answer Key &amp; Response Sheet</strong></td>
                <td style="padding: 12px 16px;">First Week of December 2026 (10:00 AM) <span style="font-size: 0.75rem; color: #64748B;">[Placeholder: Verify on notification]</span></td>
                <td style="padding: 12px 16px; color: #475569;">Download response sheet HTML from <a href="https://iimcat.ac.in" target="_blank" rel="noopener" style="color: #6B2CF5;">iimcat.ac.in</a> and calculate raw marks.</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #FFFFFF;">
                <td style="padding: 12px 16px;"><strong>Objection Filing Window</strong></td>
                <td style="padding: 12px 16px;">3 to 4 Days Post-Release</td>
                <td style="padding: 12px 16px; color: #475569;">Submit question challenges with ₹1,200 fee per question challenged.</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #F8FAFC;">
                <td style="padding: 12px 16px;"><strong>Final Official CAT Answer Key</strong></td>
                <td style="padding: 12px 16px;">Third Week of December 2026</td>
                <td style="padding: 12px 16px; color: #475569;">Expert committee review concludes; no further challenges entertained.</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #FFFFFF;">
                <td style="padding: 12px 16px;"><strong>Official CAT 2026 Scorecard / Results</strong></td>
                <td style="padding: 12px 16px;">Late December 2026 / Early January 2027</td>
                <td style="padding: 12px 16px; color: #475569;">Download official scorecard with sectional and overall scaled percentiles.</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #F8FAFC;">
                <td style="padding: 12px 16px;"><strong>IIM Shortlists &amp; WAT-PI Rounds</strong></td>
                <td style="padding: 12px 16px;">January – April 2027</td>
                <td style="padding: 12px 16px; color: #475569;">Check individual IIM composite shortlists and attend Written Ability Tests &amp; PIs.</td>
              </tr>
              <tr style="background: #FFFFFF;">
                <td style="padding: 12px 16px;"><strong>Final Admission Offers</strong></td>
                <td style="padding: 12px 16px;">April – May 2027</td>
                <td style="padding: 12px 16px; color: #475569;">Accept merit offers, pay commitment fees, and complete verification for the 2027-29 batch.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- SECTION 6: 7 COMMON MISTAKES STUDENTS MAKE -->
      <!-- ========================================================= -->
      <section style="margin-bottom: 40px;">
        <h2 style="font-size: 1.65rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">7 Common Mistakes Students Make While Calculating CAT Scores</h2>
        <p style="color: #475569; font-size: 1.05rem; line-height: 1.7; margin: 0 0 16px;">
          Evaluating your CAT response sheet accurately requires disciplined calculation. Here are seven frequent traps that lead aspirants to misjudge their chances:
        </p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
          <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 18px;">
            <div style="font-weight: 700; color: #DC2626; margin-bottom: 6px;">❌ 1. Deducting Marks for Incorrect TITA Questions</div>
            <p style="margin: 0; font-size: 0.9rem; color: #475569; line-height: 1.6;">Non-MCQ (Type In The Answer) questions carry ZERO negative penalty. Deducting -1 mark for wrong TITA answers artificially depresses your estimated raw score.</p>
          </div>
          <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 18px;">
            <div style="font-weight: 700; color: #DC2626; margin-bottom: 6px;">❌ 2. Confusing Raw Score with Scaled Score</div>
            <p style="margin: 0; font-size: 0.9rem; color: #475569; line-height: 1.6;">Your raw score is only your direct points tally. In tougher slots (e.g., Slot 2 QA or Slot 3 DILR), equipercentile normalization regularly scales scores upward by 3 to 6 marks.</p>
          </div>
          <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 18px;">
            <div style="font-weight: 700; color: #DC2626; margin-bottom: 6px;">❌ 3. Ignoring Sectional Cutoffs</div>
            <p style="margin: 0; font-size: 0.9rem; color: #475569; line-height: 1.6;">Scoring 99 overall with an unbalanced distribution (e.g., 99.8 in VARC but 68 in DILR) will disqualify you from BLACKI IIM interview calls, which enforce strict sectional minimums (typically 75–85%ile).</p>
          </div>
          <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 18px;">
            <div style="font-weight: 700; color: #DC2626; margin-bottom: 6px;">❌ 4. Overlooking Composite Score Criteria</div>
            <p style="margin: 0; font-size: 0.9rem; color: #475569; line-height: 1.6;">Percentile is only 40%–60% of the final shortlist equation. Class 10th marks, 12th board percentages, graduation discipline, and gender diversity make up the remaining 40%–50%.</p>
          </div>
          <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 18px;">
            <div style="font-weight: 700; color: #DC2626; margin-bottom: 6px;">❌ 5. Misreading Digialm Response Sheets</div>
            <p style="margin: 0; font-size: 0.9rem; color: #475569; line-height: 1.6;">On <code style="font-size: 0.85em;">cdn.digialm.com</code>, the green checkmark indicates the official correct option, while the small box on the right displays your <em>"Chosen Option"</em>. Confusing the two reverses your actual score.</p>
          </div>
          <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 18px;">
            <div style="font-weight: 700; color: #DC2626; margin-bottom: 6px;">❌ 6. Applying General Cutoffs to Reserved Categories</div>
            <p style="margin: 0; font-size: 0.9rem; color: #475569; line-height: 1.6;">NC-OBC, EWS, SC, ST, and PwD applicants have significantly different qualifying cutoffs (often 75–85 percentile for top IIMs compared to 99+ for General engineering candidates).</p>
          </div>
          <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 18px;">
            <div style="font-weight: 700; color: #DC2626; margin-bottom: 6px;">❌ 7. Missing the 3-Day Objection Window</div>
            <p style="margin: 0; font-size: 0.9rem; color: #475569; line-height: 1.6;">Once the 72-hour objection window on <a href="https://iimcat.ac.in" target="_blank" rel="noopener" style="color: #6B2CF5;">iimcat.ac.in</a> closes, the provisional key becomes binding. No further challenges or re-evaluations are accepted under any circumstances.</p>
          </div>
        </div>
      </section>

      <!-- ========================================================= -->
      <!-- SECTION 7: FREQUENTLY ASKED QUESTIONS (10 REAL STUDENT QUESTIONS) -->
      <!-- ========================================================= -->
      <section style="margin-bottom: 40px;" id="cat-faq">
        <h2 style="font-size: 1.65rem; font-weight: 800; color: #0F172A; margin: 0 0 16px;">Frequently Asked Questions (CAT Score &amp; Percentile Calculator)</h2>
        
        <details style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px 20px; margin-bottom: 12px;" open>
          <summary style="font-weight: 700; color: #0F172A; cursor: pointer; font-size: 1.05rem;">Which is the best free CAT score calculator from response sheet?</summary>
          <div style="margin-top: 10px; color: #475569; font-size: 0.95rem; line-height: 1.6;">
            The FindMyBSchool CAT Score Calculator is widely regarded as the most accurate free evaluation tool. It enables direct scanning of your official candidate response sheet link hosted on <code>cdn.digialm.com</code> via <a href="https://iimcat.ac.in" target="_blank" rel="noopener" style="color: #6B2CF5;">iimcat.ac.in</a>, audits all 66 questions in under two seconds using the official +3 / -1 / 0 marking scheme, executes equipercentile normalization across Slots 1, 2, and 3, and forecasts interview call probabilities for 21 IIMs and 50+ premier B-schools without mandatory registration.
          </div>
        </details>

        <details style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px 20px; margin-bottom: 12px;">
          <summary style="font-weight: 700; color: #0F172A; cursor: pointer; font-size: 1.05rem;">What is the official formula to calculate CAT 2026 raw score?</summary>
          <div style="margin-top: 10px; color: #475569; font-size: 0.95rem; line-height: 1.6;">
            The official CAT raw score formula across all 66 questions is: <code>Raw Score = (3 &times; Correct MCQs) + (3 &times; Correct Non-MCQs/TITA) &minus; (1 &times; Incorrect MCQs) &minus; (0 &times; Incorrect Non-MCQs)</code>. Unattempted questions carry zero penalty. The maximum achievable raw score is 198 marks across VARC (72 marks), DILR (60 marks), and QA (66 marks).
          </div>
        </details>

        <details style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px 20px; margin-bottom: 12px;">
          <summary style="font-weight: 700; color: #0F172A; cursor: pointer; font-size: 1.05rem;">How do I check and download my CAT response sheet from cdn.digialm.com?</summary>
          <div style="margin-top: 10px; color: #475569; font-size: 0.95rem; line-height: 1.6;">
            Log in to the official portal <a href="https://iimcat.ac.in" target="_blank" rel="noopener" style="color: #6B2CF5;">iimcat.ac.in</a> with your User ID and password, navigate to the Candidate Response tab, and click the link "Click here to generate your response sheet". The response sheet opens in a new tab hosted on <code>cdn.digialm.com</code> showing your selected responses alongside the official provisional answer key. Copy that URL and paste it into our tool for automated score calculation.
          </div>
        </details>

        <details style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px 20px; margin-bottom: 12px;">
          <summary style="font-weight: 700; color: #0F172A; cursor: pointer; font-size: 1.05rem;">Is there negative marking for TITA (non-MCQ) questions in CAT?</summary>
          <div style="margin-top: 10px; color: #475569; font-size: 0.95rem; line-height: 1.6;">
            No. Non-MCQ or Type In The Answer (TITA) questions carry zero negative marking. A correct TITA answer awards +3 marks, while an incorrect or unattempted TITA answer results in 0 deduction. Consequently, candidates should attempt all TITA questions without fear of penalties.
          </div>
        </details>

        <details style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px 20px; margin-bottom: 12px;">
          <summary style="font-weight: 700; color: #0F172A; cursor: pointer; font-size: 1.05rem;">What is the difference between CAT raw score, scaled score, and percentile?</summary>
          <div style="margin-top: 10px; color: #475569; font-size: 0.95rem; line-height: 1.6;">
            Your Raw Score is the direct marks (+3/-1/0) earned out of 198. The Scaled Score is mathematically adjusted through equipercentile equating to account for slight difficulty variations among Slot 1, Slot 2, and Slot 3. Your Percentile indicates the percentage of total candidates nationwide who scored equal to or lower than your scaled score.
          </div>
        </details>

        <details style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px 20px; margin-bottom: 12px;">
          <summary style="font-weight: 700; color: #0F172A; cursor: pointer; font-size: 1.05rem;">How does CAT slot normalization work across Slot 1, Slot 2, and Slot 3?</summary>
          <div style="margin-top: 10px; color: #475569; font-size: 0.95rem; line-height: 1.6;">
            IIMs utilize an equipercentile equating model that standardizes score distributions across all three test sessions. If a particular slot (such as Slot 2 QA) exhibits a lower mean and standard deviation among top candidates due to higher question difficulty, raw scores in that slot receive an upward adjustment so that candidates across all sessions are evaluated equitably.
          </div>
        </details>

        <details style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px 20px; margin-bottom: 12px;">
          <summary style="font-weight: 700; color: #0F172A; cursor: pointer; font-size: 1.05rem;">What raw score is needed for 99+ percentile in CAT 2026?</summary>
          <div style="margin-top: 10px; color: #475569; font-size: 0.95rem; line-height: 1.6;">
            Based on historical 66-question test administrations (~2.9 lakh candidates), an overall raw score of 82 to 94 marks out of 198 (~42%–48% aggregate marks) typically scales to the 99.0+ percentile. An estimated 60 to 74 marks corresponds to ~95 percentile, and 48 to 59 marks corresponds to ~90 percentile, depending on slot difficulty.
          </div>
        </details>

        <details style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px 20px; margin-bottom: 12px;">
          <summary style="font-weight: 700; color: #0F172A; cursor: pointer; font-size: 1.05rem;">How do top IIMs calculate the Composite Score for final admissions?</summary>
          <div style="margin-top: 10px; color: #475569; font-size: 0.95rem; line-height: 1.6;">
            IIMs do not shortlist candidates based on CAT percentile alone. Final interview shortlists and merit lists rely on a Composite Score combining CAT score (40–60%), Class 10th and 12th board marks (10–20%), graduation marks (5–15%), relevant work experience (5–10%), and academic or gender diversity (5–10%).
          </div>
        </details>

        <details style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px 20px; margin-bottom: 12px;">
          <summary style="font-weight: 700; color: #0F172A; cursor: pointer; font-size: 1.05rem;">Can a non-engineer or female candidate convert IIM calls at 90-95 percentile?</summary>
          <div style="margin-top: 10px; color: #475569; font-size: 0.95rem; line-height: 1.6;">
            Yes. Leading institutes including IIM Ahmedabad, IIM Bangalore, IIM Calcutta, IIM Lucknow, and IIM Kozhikode award up to 5% academic diversity weightage to non-engineering graduates and up to 5% gender diversity points to female and transgender candidates, allowing applicants with consistent past academic records to secure calls between 90 and 95 percentile.
          </div>
        </details>

        <details style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px 20px; margin-bottom: 12px;">
          <summary style="font-weight: 700; color: #0F172A; cursor: pointer; font-size: 1.05rem;">What is the fee and process to challenge an answer in the CAT objection window?</summary>
          <div style="margin-top: 10px; color: #475569; font-size: 0.95rem; line-height: 1.6;">
            Candidates can challenge provisional answers through the Objection Management tab on <a href="https://iimcat.ac.in" target="_blank" rel="noopener" style="color: #6B2CF5;">iimcat.ac.in</a> during the 3-day post-release objection window. A processing fee of ₹1,200 per question challenged must be submitted online with supporting documentation. If the subject expert committee upholds your challenge, the entire ₹1,200 fee is refunded to the candidate.
          </div>
        </details>

      </section>

      <!-- ========================================================= -->
      <!-- SECTION 8: EDITORIAL REVIEW, METHODOLOGY & DISCLAIMER -->
      <!-- ========================================================= -->
      <section style="background: #F8FAFC; border: 1.5px solid #CBD5E1; border-radius: 14px; padding: 24px; margin-bottom: 36px;">
        <h2 style="font-size: 1.35rem; font-weight: 800; color: #0F172A; margin: 0 0 10px;">Methodology, Official Data Sources &amp; Transparency Statement</h2>
        <p style="font-size: 0.95rem; color: #475569; line-height: 1.7; margin: 0 0 12px;">
          <strong>Data Governance &amp; Official Benchmark Sources:</strong> The FindMyBSchool scoring engine implements the official +3 / -1 / 0 marking scheme specified in the official Common Admission Test notification published by the Indian Institutes of Management at <a href="https://iimcat.ac.in" target="_blank" rel="noopener noreferrer" style="color: #6B2CF5; font-weight: 600;">iimcat.ac.in</a>. Percentile mapping is calibrated against historical score distributions across 2.9 Lakh test-takers and equipercentile equating formulas. Institutional cutoffs are verified from audited selection criteria published by IIM Ahmedabad, IIM Bangalore, IIM Calcutta, and participating CAP institutions.
        </p>
        <p style="font-size: 0.95rem; color: #475569; line-height: 1.7; margin: 0 0 12px;">
          <strong>Editorial Review Team:</strong> This guide and tool algorithm were audited by <em>Rohit Sharma</em> (Senior MBA Admissions Analyst, 12+ years experience analyzing CAT distributions) and reviewed by our <em>IIM Alumni Editorial Advisory Board</em> on November 2, 2026.
        </p>
        <p style="font-size: 0.9rem; color: #64748B; line-height: 1.6; margin: 0; padding-top: 10px; border-top: 1px solid #E2E8F0;">
          ⚠️ <strong>Disclaimer on Estimations:</strong> All percentiles, scaled scores, and admission call probabilities generated by this tool are statistical estimates for educational guidance. They do not constitute an official scorecard or guarantee of admission. Final admissions are governed by individual institutional criteria and the official CAT Convenor. FindMyBSchool is an independent advisory portal and is not affiliated with or endorsed by the IIMs.
        </p>
      </section>

      <!-- Related Tools & Guides -->
      <section style="padding: 24px; background: #FAFAFE; border: 1px solid #E2E8F0; border-radius: 14px; text-align: center; margin-bottom: 24px;">
        <h3 style="font-size: 1.25rem; font-weight: 800; color: #0F172A; margin: 0 0 8px;">Explore More Free MBA Preparation Tools</h3>
        <p style="color: #64748B; font-size: 0.95rem; margin: 0 0 16px;">Calculate scores for other major national management exams with official negative marking algorithms:</p>
        <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
          <a href="/tools/xat-percentile-calculator" style="padding: 10px 18px; background: #FFFFFF; border: 1.5px solid #6B2CF5; color: #6B2CF5; font-weight: 700; text-decoration: none; border-radius: 8px; font-size: 0.9rem;">🎯 XAT 2027 Score Calculator</a>
          <a href="/tools/cmat-percentile-calculator" style="padding: 10px 18px; background: #FFFFFF; border: 1.5px solid #6B2CF5; color: #6B2CF5; font-weight: 700; text-decoration: none; border-radius: 8px; font-size: 0.9rem;">⚡ CMAT 2026 Score Calculator</a>
          <a href="/colleges" style="padding: 10px 18px; background: #6B2CF5; color: #FFFFFF; font-weight: 700; text-decoration: none; border-radius: 8px; font-size: 0.9rem;">🏛️ Explore 600+ Verified MBA Colleges</a>
        </div>
      </section>

    </main>
    ${COMMON_FOOTER}
  `;
}

for (const cr of coreRoutes) {
  let routeGeo = null;
  if (cr.path === '/' || cr.path === '/contact') {
    routeGeo = CITY_GEO_MAPPING['delhi-ncr'];
  } else if (cr.path.startsWith('/aiu-approved-campuses/')) {
    const aiuCity = cr.path.replace('/aiu-approved-campuses/', '').trim().toLowerCase();
    routeGeo = CITY_GEO_MAPPING[aiuCity] || null;
  }

  const meta = {
    title: cr.title,
    description: cr.description,
    keywords: cr.keywords,
    canonical: `${BASE_URL}${cr.path}`,
    noindex: cr.noindex || false,
    geo: routeGeo,
    schema: cr.schema || {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}${cr.path}#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': cr.h1, 'item': `${BASE_URL}${cr.path}` }
          ]
        }
      ]
    }
  };

  let bodyHtml = '';
  if (cr.path === '/') {
    bodyHtml = generateHomepageBodyHtml(COLLEGES_DATA, allCities);
  } else if (cr.path === '/tools/cat-college-predictor') {
    bodyHtml = generateCatCalculatorBodyHtml();
  } else if (cr.path === '/colleges') {
    bodyHtml = generateCollegesDirectoryBodyHtml(COLLEGES_DATA, allCities);
  } else if (cr.path === '/colleges/mba') {
    bodyHtml = generateMbaCollegesBodyHtml(COLLEGES_DATA);
  } else if (cr.path === '/colleges/pgdm') {
    bodyHtml = generatePgdmCollegesBodyHtml(COLLEGES_DATA);
  } else if (cr.path === '/scholarships') {
    bodyHtml = generateScholarshipsDirectoryBodyHtml(SCHOLARSHIPS_DATA);
  } else if (cr.path === '/mock-test') {
    bodyHtml = generateMockTestsDirectoryBodyHtml(MOCK_TESTS);
  } else if (cr.path === '/aiu-approved-campuses') {
    bodyHtml = generateAiuCampusesDirectoryBodyHtml(AIU_OFFICIAL_LIST);
  } else if (cr.path.startsWith('/aiu-approved-campuses/')) {
    const city = cr.path.replace('/aiu-approved-campuses/', '');
    bodyHtml = generateAiuCampusesDirectoryBodyHtml(AIU_OFFICIAL_LIST, city);
  } else if (cr.path === '/programs') {
    bodyHtml = generateProgramsIndexBodyHtml();
  } else if (cr.path === '/programs/compare') {
    bodyHtml = generateProgramsCompareBodyHtml();
  } else if (cr.path === '/programs/mba') {
    bodyHtml = generateProgramsMbaBodyHtml();
  } else if (cr.path === '/programs/pgdm') {
    bodyHtml = generateProgramsPgdmBodyHtml();
  } else if (cr.path === '/programs/online-executive-mba') {
    bodyHtml = generateProgramsOnlineMbaBodyHtml();
  } else if (cr.path === '/programs/specializations') {
    bodyHtml = generateProgramsSpecializationsBodyHtml();
  } else if (cr.path === '/programs/roi') {
    bodyHtml = generateProgramsRoiBodyHtml(COLLEGES_DATA);
  } else if (cr.path === '/contact') {
    bodyHtml = generateContactBodyHtml();
  } else if (cr.path === '/terms') {
    bodyHtml = generateTermsBodyHtml();
  } else if (cr.path === '/privacy') {
    bodyHtml = generatePrivacyBodyHtml();
  } else if (cr.path === '/blog') {
    bodyHtml = generateBlogsDirectoryBodyHtml(BLOGS_DATA);
  } else if (cr.path === '/exams') {
    bodyHtml = generateExamsDirectoryBodyHtml(EXAMS_DATA);
  } else if (cr.path === '/tools/xat-percentile-calculator') {
    bodyHtml = generateXatCalculatorBodyHtml();
  } else if (cr.path === '/tools/cmat-percentile-calculator') {
    bodyHtml = generateCmatCalculatorBodyHtml();
  } else if (cr.path === '/tools/snap-score-calculator') {
    bodyHtml = generateSnapCalculatorBodyHtml();
  } else if (cr.path === '/tools/nmat-score-predictor') {
    bodyHtml = generateNmatPredictorBodyHtml();
  } else {
    bodyHtml = `
      ${COMMON_HEADER}
      <main style="max-width: 1100px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif;">
        <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
          <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt; <span>${escapeHtml(cr.h1)}</span>
        </nav>
        <h1 style="font-size: 2rem; font-weight: 800; color: #0F172A; line-height: 1.25;">${escapeHtml(cr.h1)}</h1>
        <p style="color: #475569; font-size: 1.1rem; line-height: 1.6; margin-top: 14px;">${escapeHtml(cr.lead)}</p>
        <div style="margin-top: 24px;">
          <a href="/colleges" style="display: inline-block; padding: 10px 20px; background: #6B2CF5; color: #FFFFFF; font-weight: 600; text-decoration: none; border-radius: 8px;">Explore Verified Colleges</a>
          <a href="/tools/cat-college-predictor" style="display: inline-block; margin-left: 12px; padding: 10px 20px; background: #F1F5F9; color: #1E293B; font-weight: 600; text-decoration: none; border-radius: 8px;">CAT Score Calculator</a>
        </div>
      </main>
      ${COMMON_FOOTER}
    `;
  }

  writeStaticRoute(cr.path, generatePageHtml(meta, bodyHtml));
  count++;
}

// ==========================================
// 2. City Hubs with Static College Listings (GEO & SEO Hubs)
// ==========================================
const featuredCitySlugs = new Set(CITY_INFOGRAPHICS_DATA.map(c => normalizeCitySlug(c.cityName)));
const aiuCitySet = new Set(['delhi-ncr', 'pune', 'mumbai', 'bengaluru', 'jaipur', 'kolkata', 'dehradun', 'lucknow', 'indore']);
const verifiedCityCounts = getVerifiedCityCounts(COLLEGES_DATA);

for (const city of allCities) {
  const rawCity = city.toLowerCase().trim();
  const normCity = rawCity === 'bangalore' ? 'bengaluru' : rawCity;
  const citySlug = normalizeCitySlug(city);
  const canonicalUrl = `${BASE_URL}/colleges/city/${citySlug}`;
  
  // Find verified colleges located in this city
  const cityColleges = COLLEGES_DATA.filter(c =>
    isVerifiedCollege(c) && (
      (c.city && normalizeCitySlug(c.city) === citySlug) ||
      (c.location && c.location.toLowerCase().includes(normCity))
    )
  ).sort((a, b) => (a.nirfRank || 999) - (b.nirfRank || 999) || (b.avgSalaryNum || 0) - (a.avgSalaryNum || 0));

  const totalCityColleges = cityColleges.length;
  const isHighValueHub = isHighValueCitySlug(citySlug, verifiedCityCounts, featuredCitySlugs, aiuCitySet);
  const topCollegesSlice = cityColleges.slice(0, 20);
  const cityInfo = CITY_INFOGRAPHICS_DATA.find(ci => normalizeCitySlug(ci.cityName) === citySlug);
  const cityDisplay = citySlug === 'bengaluru' ? 'Bengaluru' : city;
  const feeNums = cityColleges.map(c => c.feeNum).filter(n => typeof n === 'number' && n > 0);
  const salNums = cityColleges.map(c => c.avgSalaryNum).filter(n => typeof n === 'number' && n > 0);
  const minFee = feeNums.length ? Math.min(...feeNums) : null;
  const maxFee = feeNums.length ? Math.max(...feeNums) : null;
  const topSalary = salNums.length ? Math.max(...salNums) : null;
  const cityExams = [...new Set(cityColleges.flatMap(c => c.examsAccepted || []))].slice(0, 6);
  const aiuSlugForCity = citySlug === 'bengaluru' ? 'bangalore' : citySlug;
  const hasAiuHub = aiuCitySet.has(citySlug);
  const topCityNames = topCollegesSlice.slice(0, 4).map(c => c.shortName || c.name).join(', ');

  const citySchema = {
    '@context': 'https://schema.org',
    '@graph': [
      baseWebSiteSchema,
      baseOrgSchema,
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Colleges Directory', 'item': `${BASE_URL}/colleges` },
          { '@type': 'ListItem', 'position': 3, 'name': `MBA Colleges in ${city}`, 'item': canonicalUrl }
        ]
      },
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#collection`,
        'name': `Top MBA & PGDM Colleges in ${city} (Session 2027-29)`,
        'url': canonicalUrl,
        'description': `Compare verified management institutes in ${city} with audited tuition fees, cutoffs, and recent placement averages.`
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        'mainEntity': [
          {
            '@type': 'Question',
            'name': `Which are the top MBA colleges in ${city}?`,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': topCollegesSlice.length > 0 
                ? `The premier MBA and PGDM colleges in ${city} include ${topCollegesSlice.slice(0, 4).map(c => c.name).join(', ')}. These institutions offer accredited management programs with verified campus placements.`
                : `Top management colleges in ${city} include university-affiliated MBA and autonomous PGDM institutions approved by AICTE and UGC.`
            }
          },
          {
            '@type': 'Question',
            'name': `What is the average fee for an MBA or PGDM program in ${city}?`,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': `The 2-year total tuition fees for MBA colleges in ${city} generally range from ₹4.5 Lakhs in regional university institutes to ₹18-25+ Lakhs in top-tier national business schools with audited placements.`
            }
          }
        ]
      }
    ]
  };

  let cityTitle = `Top MBA Colleges in ${city}: Fees & Cutoffs 2027`;
  if (cityTitle.length > 60) cityTitle = `Top MBA Colleges in ${city}: Fees & Cutoff`;
  if (cityTitle.length > 60) cityTitle = `MBA Colleges in ${city} 2027: Fees & Cutoff`;
  if (cityTitle.length > 60) cityTitle = `${city} MBA Colleges: Fees & Cutoff 2027`;
  if (cityTitle.length > 60) cityTitle = cityTitle.slice(0, 60).trim();

  let cityDesc = `Explore ${totalCityColleges > 0 ? totalCityColleges + '+' : 'top'} MBA & PGDM colleges in ${city} for 2027-29. Compare audited fees, average CTC, and entrance cutoffs on FindMyBSchool.`;
  if (cityDesc.length > 155) {
    cityDesc = `Explore ${totalCityColleges > 0 ? totalCityColleges + '+' : 'top'} MBA colleges in ${city}. Audited fees, average CTC, and entrance cutoffs on FindMyBSchool.`;
  }
  if (cityDesc.length > 155) {
    cityDesc = cityDesc.slice(0, 151).trim() + '...';
  }

  const meta = {
    title: cityTitle,
    description: cityDesc,
    canonical: canonicalUrl,
    schema: citySchema,
    geo: CITY_GEO_MAPPING[normCity] || CITY_GEO_MAPPING[citySlug] || null,
    noindex: !isHighValueHub // Thin micro-cities (< 3 colleges) rendered as noindex, follow to conserve crawl budget
  };

  const bodyHtml = `
    <header style="padding: 20px 24px; border-bottom: 1px solid #E2E8F0; text-align: center; background: #FAFAFE;">
      <a href="/" style="font-weight: 800; font-size: 1.5rem; color: #6B2CF5; text-decoration: none;">FindMyBSchool</a>
      <p style="margin: 4px 0 0; color: #64748B; font-size: 0.95rem;">India’s Verified MBA &amp; PGDM Admissions Portal • Session 2027-29</p>
    </header>
    <main style="max-width: 1100px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt; 
        <a href="/colleges" style="color: #6B2CF5; text-decoration: none;">Colleges</a> &gt; 
        <span>MBA Colleges in ${escapeHtml(city)}</span>
      </nav>

      <h1 style="font-size: 2.2rem; font-weight: 800; color: #0F172A; line-height: 1.25;">
        Top MBA &amp; PGDM Colleges in ${escapeHtml(cityDisplay)} (2027-29 Admission)
      </h1>
      <p style="color: #475569; font-size: 1.08rem; line-height: 1.7; margin-top: 14px;">
        ${cityInfo ? `${escapeHtml(cityInfo.tagline)}. ` : ''}${escapeHtml(cityDisplay)} hosts ${totalCityColleges > 0 ? `${totalCityColleges} verified MBA and PGDM business schools` : 'verified management institutes'}${topCityNames ? ` led by ${escapeHtml(topCityNames)}` : ''}. ${minFee && maxFee ? `Two-year tuition fees across verified ${escapeHtml(cityDisplay)} campuses span from ₹${minFee} Lakhs to ₹${maxFee} Lakhs${topSalary ? `, with average CTC packages reaching ₹${topSalary} LPA` : ''}.` : ''} ${cityExams.length ? `Admissions primarily accept ${escapeHtml(cityExams.join(', '))} scores.` : ''}
      </p>
      <p style="color: #64748B; font-size: 0.85rem; margin-top: 8px;">📅 Last Updated: December 3, 2026 • Source: NIRF Rankings, AICTE Disclosures &amp; Audited Campus Placement Reports</p>

      <!-- City Hub Summary Factsheet (GEO Target) -->
      <section style="margin-top: 24px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 20px;">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px;">
          <div>
            <div style="font-size: 0.85rem; color: #64748B; font-weight: 600;">VERIFIED COLLEGES</div>
            <div style="font-size: 1.35rem; font-weight: 800; color: #6B2CF5; margin-top: 4px;">${totalCityColleges > 0 ? totalCityColleges + ' Institutes' : 'Top Tier Hub'}</div>
          </div>
          <div>
            <div style="font-size: 0.85rem; color: #64748B; font-weight: 600;">FEE RANGE (2-YR)</div>
            <div style="font-size: 1.35rem; font-weight: 800; color: #0F172A; margin-top: 4px;">${minFee && maxFee ? `₹${minFee}L – ₹${maxFee}L` : 'Check Profiles'}</div>
          </div>
          <div>
            <div style="font-size: 0.85rem; color: #64748B; font-weight: 600;">TOP AVG CTC</div>
            <div style="font-size: 1.35rem; font-weight: 800; color: #10B981; margin-top: 4px;">${topSalary ? `Up to ₹${topSalary} LPA` : 'Session 2027-29'}</div>
          </div>
        </div>
        ${cityInfo ? `
          <div style="margin-top: 14px; padding-top: 14px; border-top: 1px solid #E2E8F0; font-size: 0.94rem; color: #334155;">
            <strong>Best ROI Pick in ${escapeHtml(cityDisplay)}:</strong> ${escapeHtml(cityInfo.bestROICollege)} • <strong>Living Cost Index:</strong> ${escapeHtml(cityInfo.livingCostIndex)} • <strong>Key Recruiters:</strong> ${escapeHtml((cityInfo.topRecruiters || []).slice(0, 6).join(', '))}
          </div>
        ` : ''}
      </section>

      <!-- Verified Colleges Listing Table (Direct Answers & AI Scrapers Target) -->
      <section style="margin-top: 32px;">
        <h2 style="font-size: 1.4rem; font-weight: 700; color: #1E293B; margin-bottom: 16px;">
          Verified Business Schools in ${escapeHtml(city)}: Fees, Packages &amp; Cutoffs
        </h2>
        ${topCollegesSlice.length > 0 ? `
          <div style="overflow-x: auto; border: 1px solid #E2E8F0; border-radius: 10px;">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.95rem;">
              <thead style="background: #F1F5F9; color: #334155;">
                <tr>
                  <th style="padding: 12px 16px; border-bottom: 2px solid #E2E8F0;">College &amp; Program</th>
                  <th style="padding: 12px 16px; border-bottom: 2px solid #E2E8F0;">2-Yr Total Fees</th>
                  <th style="padding: 12px 16px; border-bottom: 2px solid #E2E8F0;">Avg CTC Package</th>
                  <th style="padding: 12px 16px; border-bottom: 2px solid #E2E8F0;">Cutoff</th>
                  <th style="padding: 12px 16px; border-bottom: 2px solid #E2E8F0;">NIRF Rank</th>
                  <th style="padding: 12px 16px; border-bottom: 2px solid #E2E8F0;">Action</th>
                </tr>
              </thead>
              <tbody>
                ${topCollegesSlice.map(col => `
                  <tr style="border-bottom: 1px solid #F1F5F9;">
                    <td style="padding: 12px 16px;">
                      <a href="/colleges/${col.id}" style="color: #6B2CF5; font-weight: 700; text-decoration: none;">${escapeHtml(col.name)}</a>
                      <div style="font-size: 0.82rem; color: #64748B;">${escapeHtml(col.programType)} • ${escapeHtml(col.ownership)}</div>
                    </td>
                    <td style="padding: 12px 16px; font-weight: 600; color: #1E293B;">${escapeHtml(col.fees)}</td>
                    <td style="padding: 12px 16px; font-weight: 600; color: #10B981;">${escapeHtml(col.avgSalary)}</td>
                    <td style="padding: 12px 16px; color: #D97706; font-weight: 600;">
                      ${col.cutoffCAT !== 'N/A' ? 'CAT ' + escapeHtml(col.cutoffCAT) : (col.cutoffXAT !== 'N/A' ? 'XAT ' + escapeHtml(col.cutoffXAT) : 'CMAT ' + escapeHtml(col.cutoffCMAT))}
                    </td>
                    <td style="padding: 12px 16px; color: #64748B;">${col.nirfRank ? '#' + col.nirfRank : 'Top Tier'}</td>
                    <td style="padding: 12px 16px;">
                      <a href="/colleges/${col.id}" style="padding: 6px 12px; background: #6B2CF5; color: #FFFFFF; font-size: 0.85rem; font-weight: 600; border-radius: 6px; text-decoration: none;">View Dossier</a>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : `
          <p style="color: #64748B;">Explore our verified Pan-India database of 600+ business schools.</p>
        `}
      </section>

      <!-- City Admissions Q&A (AEO Position 0 Target) -->
      <section style="margin-top: 32px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px;">
        <h2 style="font-size: 1.3rem; font-weight: 700; color: #1E293B; margin-bottom: 16px;">
          Frequently Asked Questions About MBA Admissions in ${escapeHtml(city)}
        </h2>
        <div style="line-height: 1.7; color: #334155;">
          <p><strong>Q: What entrance exams are accepted by business schools in ${escapeHtml(city)}?</strong><br />
          A: Colleges in ${escapeHtml(city)} predominantly accept national exam scores including CAT, XAT, CMAT, MAT, and ATMA. State university programs also accept regional CET entrance rankings.</p>
          
          <p style="margin-top: 14px;"><strong>Q: Are collateral-free student loans available for colleges in ${escapeHtml(city)}?</strong><br />
          A: Yes. All approved institutes in ${escapeHtml(city)} are mapped to major banking partners offering collateral-free education loans under the SBI Scholar and Vidya Lakshmi schemes up to ₹20-40 Lakhs with fast approvals.</p>
        </div>
      </section>

      <!-- Contextual Hub Links & CTA -->
      <section style="margin-top: 28px; background: #EEF2FF; border-radius: 12px; padding: 20px;">
        <h2 style="font-size: 1.2rem; font-weight: 800; color: #1E3A8A; margin: 0 0 12px;">Explore Related MBA Hubs &amp; Tools</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          ${hasAiuHub ? `<a href="/aiu-approved-campuses/${aiuSlugForCity}" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #4338CA; font-weight: 700; text-decoration: none;">AIU Approved Campuses in ${escapeHtml(cityDisplay)} &rarr;</a>` : ''}
          <a href="/colleges/low-fees-mba" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #4338CA; font-weight: 700; text-decoration: none;">Low-Fee MBA Colleges &rarr;</a>
          <a href="/cat-percentile-vs-colleges" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #4338CA; font-weight: 700; text-decoration: none;">CAT Percentile vs Colleges &rarr;</a>
          <a href="/colleges/city/delhi-ncr" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #334155; font-weight: 600; text-decoration: none;">Delhi NCR</a>
          <a href="/colleges/city/mumbai" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #334155; font-weight: 600; text-decoration: none;">Mumbai</a>
          <a href="/colleges/city/bengaluru" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #334155; font-weight: 600; text-decoration: none;">Bengaluru</a>
          <a href="/colleges/city/pune" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #334155; font-weight: 600; text-decoration: none;">Pune</a>
          <a href="/tools/cat-college-predictor" style="padding: 8px 14px; background: #6B2CF5; border-radius: 8px; color: #FFFFFF; font-weight: 700; text-decoration: none;">CAT Call Predictor</a>
        </div>
      </section>
    </main>
    ${COMMON_FOOTER}
  `;

  writeStaticRoute(`/colleges/city/${citySlug}`, generatePageHtml(meta, bodyHtml));
  count++;
}

// ==========================================
// 3. National Entrance Exams
// ==========================================
for (const exam of EXAMS_DATA) {
  const canonicalUrl = `${BASE_URL}/exams/${encodeURIComponent(exam.id)}`;
  
  const examSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      baseWebSiteSchema,
      baseOrgSchema,
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'MBA Entrance Exams', 'item': `${BASE_URL}/exams` },
          { '@type': 'ListItem', 'position': 3, 'name': exam.name, 'item': canonicalUrl }
        ]
      },
      {
        '@type': 'EducationalEvent',
        '@id': `${canonicalUrl}#exam`,
        'name': `${exam.fullName} (${exam.name}) 2026-27`,
        'description': `National management entrance test conducted by ${exam.conductingBody}. Exam date: ${exam.examDate}. Mode: ${exam.mode || 'Computer Based Test'}.`,
        'startDate': exam.examDate || '2026-11-29',
        'organizer': {
          '@type': 'Organization',
          'name': exam.conductingBody
        }
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        'mainEntity': [
          {
            '@type': 'Question',
            'name': `When is the ${exam.name} 2026-27 exam conducted?`,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': `${exam.fullName} (${exam.name}) is scheduled for ${exam.examDate}. The examination is conducted in ${exam.mode || 'Computer-Based Test (CBT)'} format across test centers pan-India.`
            }
          },
          {
            '@type': 'Question',
            'name': `Which premier colleges accept ${exam.name} scores?`,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': `${exam.name} scores are accepted by leading management institutes nationwide for shortlisting candidates for Personal Interview (PI) and Written Ability Test (WAT) admission rounds.`
            }
          }
        ]
      }
    ]
  };

  const cleanExamName = exam.name.replace(/\s*2026-27/g, '').replace(/\s*2026/g, '').trim();
  let examTitle = `${cleanExamName} 2026-27: Dates, Syllabus & Cutoffs | FMBS`;
  if (examTitle.length > 60) examTitle = `${cleanExamName} 2026-27: Dates & Cutoffs | FMBS`;
  if (examTitle.length > 60) examTitle = `${cleanExamName} 2026: Dates, Syllabus & Cutoffs`;
  if (examTitle.length > 60) examTitle = examTitle.slice(0, 60).trim();

  let examDesc = `Guide for ${exam.name} (${exam.fullName}) by ${exam.conductingBody}. Exam date: ${exam.examDate}. Syllabus & cutoffs.`;
  if (examDesc.length > 155) {
    examDesc = `Guide for ${exam.name} by ${exam.conductingBody}. Exam date: ${exam.examDate}. Syllabus, pattern & cutoffs on FMBS.`;
  }
  if (examDesc.length > 155) {
    examDesc = examDesc.slice(0, 151).trim() + '...';
  }

  const meta = {
    title: examTitle,
    description: examDesc,
    canonical: canonicalUrl,
    schema: examSchema
  };

  const bodyHtml = generateExamBodyHtml(exam);
  writeStaticRoute(`/exams/${exam.id}`, generatePageHtml(meta, bodyHtml));
  count++;
}

// ==========================================
// 4. Live MBA Scholarships
// ==========================================
for (const sch of SCHOLARSHIPS_DATA) {
  const canonicalUrl = `${BASE_URL}/scholarships/${encodeURIComponent(sch.id)}`;
  
  const schSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      baseWebSiteSchema,
      baseOrgSchema,
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Scholarships', 'item': `${BASE_URL}/scholarships` },
          { '@type': 'ListItem', 'position': 3, 'name': sch.title, 'item': canonicalUrl }
        ]
      },
      {
        '@type': 'FinancialProduct',
        '@id': `${canonicalUrl}#grant`,
        'name': sch.title,
        'description': `Scholarship grant of ${sch.amount} administered by ${sch.provider} for qualifying management students.`,
        'provider': {
          '@type': 'Organization',
          'name': sch.provider
        },
        'feesAndCommissionsSpecification': '100% Free Application Aid'
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        'mainEntity': [
          {
            '@type': 'Question',
            'name': `What is the grant amount for ${sch.title}?`,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': `The total financial aid grant for ${sch.title} is ${sch.amount}, administered by ${sch.provider}.`
            }
          },
          {
            '@type': 'Question',
            'name': `Who is eligible for ${sch.title}?`,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': `${sch.eligibilitySummary || 'Eligible management students admitted to participating business schools meeting academic and income criteria.'}`
            }
          }
        ]
      }
    ]
  };

  const cleanSchTitle = sch.title.replace(/\s*\([^)]*\)/, '').trim();
  const simpleAmount = (sch.amount || '').split('(')[0].replace(/Grants up to/i, '').trim();
  const shortSchName = cleanSchTitle.length > 28 ? cleanSchTitle.slice(0, 26).trim() : cleanSchTitle;
  let schTitle = `${shortSchName} 2027: Grants | FMBS`;
  if (schTitle.length > 60) schTitle = schTitle.slice(0, 60).trim();

  let schDesc = `Apply for ${cleanSchTitle} by ${sch.provider}. Grant: ${simpleAmount}. Free guide & eligibility rules on FindMyBSchool.`;
  if (schDesc.length > 155) {
    schDesc = `Apply for ${cleanSchTitle} (${simpleAmount}) by ${sch.provider}. Eligibility rules and free guidance on FMBS.`;
  }
  if (schDesc.length > 155) {
    schDesc = schDesc.slice(0, 151).trim() + '...';
  }

  const meta = {
    title: schTitle,
    description: schDesc,
    canonical: canonicalUrl,
    schema: schSchema
  };

  const relatedScholarships = SCHOLARSHIPS_DATA.filter(s => s.id !== sch.id).slice(0, 3);
  const docsList = Array.isArray(sch.documentsRequired) ? sch.documentsRequired : [];
  const covList = Array.isArray(sch.coverage) ? sch.coverage : [];
  const faqList = Array.isArray(sch.faqs) && sch.faqs.length > 0 ? sch.faqs : [
    { q: `What is the grant amount for ${sch.title}?`, a: `The financial aid grant for ${sch.title} is ${sch.amount}, administered by ${sch.provider}.` },
    { q: `Who is eligible for ${sch.title}?`, a: sch.eligibilitySummary || 'Eligible MBA/PGDM students meeting merit and family income norms.' },
    { q: `How are candidates selected for ${sch.title}?`, a: sch.selectionProcess || 'Selection is based on entrance percentile, academic record, income verification, and panel evaluation.' }
  ];

  const bodyHtml = `
    ${COMMON_HEADER}
    <main style="max-width: 1100px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif; color: #1E293B; line-height: 1.65;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt; 
        <a href="/scholarships" style="color: #6B2CF5; text-decoration: none;">Scholarships</a> &gt; 
        <span>${escapeHtml(sch.title)}</span>
      </nav>
      <div style="display: inline-block; background: #ECFDF5; color: #047857; padding: 4px 12px; border-radius: 9999px; font-size: 0.82rem; font-weight: 700; margin-bottom: 10px;">
        ${escapeHtml(sch.badge || sch.providerType || 'MBA Scholarship')} • ${escapeHtml(sch.status || 'Open 2027-29')}
      </div>
      <h1 style="font-size: 2.2rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin: 0 0 12px;">${escapeHtml(sch.title)}</h1>
      <p style="color: #475569; font-size: 1.08rem; line-height: 1.65; margin: 0 0 10px;">
        ${escapeHtml(sch.description || `${sch.title} is administered by ${sch.provider} offering financial support of ${sch.amount} for students pursuing postgraduate management programs at ${sch.targetInstitutes}.`)}
      </p>
      <p style="color: #64748B; font-size: 0.85rem; margin: 0 0 22px;">📅 Last Updated: December 3, 2026 • Application Deadline: <strong>${escapeHtml(sch.deadline || 'Rolling / Institutional Cycle')}</strong></p>

      <!-- Key Metrics Grid -->
      <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; margin-bottom: 28px;">
        <div style="background: #F0FDF4; border: 1px solid #BBF7D0; border-radius: 10px; padding: 16px;">
          <div style="font-size: 0.8rem; color: #166534; font-weight: 700;">GRANT AMOUNT</div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #15803D; margin-top: 4px;">${escapeHtml(sch.amount)}</div>
        </div>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px;">
          <div style="font-size: 0.8rem; color: #64748B; font-weight: 700;">PROVIDER</div>
          <div style="font-size: 1.05rem; font-weight: 700; color: #0F172A; margin-top: 4px;">${escapeHtml(sch.provider)}</div>
        </div>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px;">
          <div style="font-size: 0.8rem; color: #64748B; font-weight: 700;">INCOME LIMIT</div>
          <div style="font-size: 1.05rem; font-weight: 700; color: #0F172A; margin-top: 4px;">${escapeHtml(sch.familyIncomeLimit || 'Merit-based / Check Rules')}</div>
        </div>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px;">
          <div style="font-size: 0.8rem; color: #64748B; font-weight: 700;">EXAM / ACADEMIC BENCHMARK</div>
          <div style="font-size: 1.05rem; font-weight: 700; color: #6B2CF5; margin-top: 4px;">${escapeHtml(sch.minExamPercentile || 'Admission Offer Required')}</div>
        </div>
      </section>

      <!-- Eligibility & Selection Details -->
      <section style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
        <h2 style="font-size: 1.35rem; font-weight: 800; color: #0F172A; margin: 0 0 12px;">Eligibility, Coverage &amp; Selection Process</h2>
        <p style="margin: 0 0 10px;"><strong>Eligible Participating Institutes:</strong> ${escapeHtml(sch.targetInstitutes)}</p>
        <p style="margin: 0 0 10px;"><strong>Eligibility Criteria:</strong> ${escapeHtml(sch.eligibilitySummary)}</p>
        ${sch.selectionProcess ? `<p style="margin: 0 0 10px;"><strong>Selection Process:</strong> ${escapeHtml(sch.selectionProcess)}</p>` : ''}
        ${covList.length ? `<p style="margin: 0 0 10px;"><strong>Expenses Covered:</strong> ${escapeHtml(covList.join(' • '))}</p>` : ''}
        <p style="margin: 0 0 10px; color: #475569;"><strong>How to Maximize Approval Chances:</strong> Submit verified admission offer letters, previous academic transcripts, and family income or tax certificates prior to the ${escapeHtml(sch.deadline || 'published institutional')} cutoff date. Candidates applying to multiple B-schools can combine institutional need-based aid with collateral-free education loans under SBI Scholar or Vidya Lakshmi schemes.</p>
        <p style="margin: 0 0 10px; color: #475569;"><strong>Disbursement &amp; Renewal Guidelines:</strong> Merit and need-based waivers are typically adjusted directly against Term 2 or Year 2 tuition invoices once the accounts committee verifies fee receipts and minimum CGPA continuation benchmarks (usually 6.0+ CGPA with zero disciplinary backlogs).</p>
        ${docsList.length ? `
          <div style="margin-top: 14px;">
            <strong>Required Documents Checklist:</strong>
            <ul style="margin: 8px 0 0; padding-left: 20px; color: #334155;">
              ${docsList.map(d => `<li>${escapeHtml(d)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </section>

      <!-- FAQs -->
      <section style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
        <h2 style="font-size: 1.3rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">Frequently Asked Questions</h2>
        ${faqList.map(f => `
          <div style="margin-bottom: 12px;">
            <p style="font-weight: 700; color: #0F172A; margin: 0 0 4px;">Q: ${escapeHtml(f.q)}</p>
            <p style="color: #475569; margin: 0;">A: ${escapeHtml(f.a)}</p>
          </div>
        `).join('')}
      </section>

      <!-- Related Scholarships & Internal Links -->
      <section style="background: #EEF2FF; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
        <h2 style="font-size: 1.2rem; font-weight: 800; color: #1E3A8A; margin: 0 0 12px;">Compare Other Live MBA Scholarships &amp; Low-Fee Options</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          ${relatedScholarships.map(rs => `<a href="/scholarships/${rs.id}" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #4338CA; font-weight: 600; text-decoration: none;">${escapeHtml(rs.title)} &rarr;</a>`).join('')}
          <a href="/scholarships" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #0F172A; font-weight: 700; text-decoration: none;">All 14 MBA Scholarships</a>
          <a href="/colleges/low-fees-mba" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #0F172A; font-weight: 700; text-decoration: none;">Low-Fee High-ROI Colleges</a>
          <a href="/contact" style="padding: 8px 14px; background: #6B2CF5; border-radius: 8px; color: #FFFFFF; font-weight: 700; text-decoration: none;">Free Scholarship Counseling</a>
        </div>
      </section>
    </main>
    ${COMMON_FOOTER}
  `;
  writeStaticRoute(`/scholarships/${sch.id}`, generatePageHtml(meta, bodyHtml));
  count++;
}

// ==========================================
// 5. CBT Mock Tests
// ==========================================
for (const test of MOCK_TESTS) {
  const canonicalUrl = `${BASE_URL}/mock-test/${encodeURIComponent(test.id)}`;
  const isDecMat = test.id === 'dec-mat-mock-test-free';
  
  const testSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      baseWebSiteSchema,
      baseOrgSchema,
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Free Mock Tests', 'item': `${BASE_URL}/mock-test` },
          { '@type': 'ListItem', 'position': 3, 'name': test.title, 'item': canonicalUrl }
        ]
      },
      {
        '@type': 'Quiz',
        '@id': `${canonicalUrl}#quiz`,
        'name': test.title,
        'description': `${test.tagline}. Full duration: ${test.fullDurationMinutes} mins, ${test.totalQuestions} questions. Real CBT exam simulation.`,
        'timeRequired': `PT${test.fullDurationMinutes}M`,
        'educationalLevel': 'Postgraduate Management Admissions'
      }
    ]
  };

  if (isDecMat) {
    testSchema['@graph'].push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Is the Dec MAT Mock Test completely free of cost?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Yes, 100% free. FindMyBSchool offers full-length CBT mock tests for Dec MAT with zero hidden fees, instant percentile analysis, scaled composite score out of 800, and verified step-by-step explanations.'
          }
        },
        {
          '@type': 'Question',
          'name': 'What is the latest exam pattern and duration for Dec MAT 2026?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Under the latest AIMA MAT pattern, the examination consists of 150 multiple choice questions to be completed in 120 minutes (2 hours). The paper has 5 sections of 30 questions each.'
          }
        },
        {
          '@type': 'Question',
          'name': 'How is the composite score out of 800 calculated in MAT?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'AIMA converts your raw scores in the first 4 sections into scaled scores between 0 and 100, which are combined into a composite score ranging from 200 to 800. Indian & Global Environment is evaluated separately.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Which top colleges accept MAT December scores for admissions?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Over 600 B-schools across India accept MAT December scores, including PUMBA Pune, SIMSREE/JBIMS MMS via CAP All-India quota, BIMTECH Greater Noida, XIME, Christ University, JIMS Rohini, Alliance, and Jaipuria.'
          }
        }
      ]
    });
  }

  let testTitle = isDecMat 
    ? 'Dec MAT Mock Test Free 2026 (Official Pattern CBT) | FMBS'
    : (() => {
        const shortT = test.title.length > 36 ? test.title.replace(/\s*\([^)]*\)/, '').trim() : test.title;
        let t = `${shortT} Free CBT Mock Test | FMBS`;
        if (t.length > 60) t = `${shortT} CBT Mock Test | FMBS`;
        if (t.length > 60) t = t.slice(0, 60).trim();
        return t;
      })();

  let testDesc = isDecMat
    ? 'Attempt 100% Free Dec MAT 2026 Mock Test with official AIMA 5-section CBT pattern, real timers, 800 composite scaled score & top 600+ B-school cutoff predictor.'
    : (() => {
        const shortT = test.title.length > 36 ? test.title.replace(/\s*\([^)]*\)/, '').trim() : test.title;
        let d = `Take free ${shortT} (${test.totalQuestions} Qs, ${test.fullDurationMinutes} mins) with real TCS iON CBT interface & instant score percentiles on FMBS.`;
        if (d.length > 155) d = `Free ${shortT} (${test.totalQuestions} Qs, ${test.fullDurationMinutes}m) with TCS iON interface & instant percentiles on FMBS.`;
        if (d.length > 155) d = d.slice(0, 151).trim() + '...';
        return d;
      })();

  const meta = {
    title: testTitle,
    description: testDesc,
    canonical: canonicalUrl,
    schema: testSchema
  };

  const examKey = test.id.startsWith('cat') ? 'cat'
    : test.id.startsWith('xat') ? 'xat'
    : test.id.startsWith('snap') ? 'snap'
    : test.id.startsWith('nmat') ? 'nmat'
    : test.id.startsWith('cmat') ? 'cmat'
    : 'mat';
  const calcMap = {
    cat: '/tools/cat-college-predictor',
    xat: '/tools/xat-percentile-calculator',
    cmat: '/tools/cmat-percentile-calculator',
    snap: '/tools/snap-score-calculator',
    nmat: '/tools/nmat-score-predictor',
    mat: '/exams/mat'
  };
  const testSections = Array.isArray(test.sections) ? test.sections : [];
  const otherTests = MOCK_TESTS.filter(t => t.id !== test.id).slice(0, 4);

  const bodyHtml = isDecMat ? `
    ${COMMON_HEADER}
    <main style="max-width: 1100px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif; line-height: 1.65; color: #1E293B;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt; 
        <a href="/mock-test" style="color: #6B2CF5; text-decoration: none;">Mock Tests</a> &gt; 
        <span>Dec MAT Mock Test Free</span>
      </nav>
      <div style="display: inline-block; background: rgba(37, 99, 235, 0.1); color: #2563EB; font-weight: 800; font-size: 0.82rem; padding: 4px 12px; border-radius: 9999px; margin-bottom: 12px;">
        ⚡ AIMA Dec 2026 Session • Official Pattern CBT
      </div>
      <h1 style="font-size: 2.3rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin-bottom: 10px;">
        Dec MAT Mock Test Free (Official MAT 2026 CBT Simulation)
      </h1>
      <p style="color: #475569; font-size: 1.1rem; line-height: 1.6; max-width: 900px; margin-bottom: 14px;">
        Experience the authentic AIMA MAT December 2026 CBT examination environment. Practice 150 questions across all 5 sections — Language Comprehension, Intelligence &amp; Critical Reasoning, Mathematical Skills, Data Analysis &amp; Sufficiency, and Indian &amp; Global Environment. Get instant composite scaled score out of 800 and verified cutoff predictions for top MAT B-schools.
      </p>
      <p style="color: #64748B; font-size: 0.85rem; margin-bottom: 22px;">📅 Last Updated: December 3, 2026 • Source: AIMA MAT CBT Pattern</p>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 28px;">
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 16px; text-align: center;">
          <div style="font-size: 0.75rem; text-transform: uppercase; color: #64748B; font-weight: 700;">Duration</div>
          <div style="font-size: 1.25rem; font-weight: 800; color: #0F172A;">120 Minutes</div>
        </div>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 16px; text-align: center;">
          <div style="font-size: 0.75rem; text-transform: uppercase; color: #64748B; font-weight: 700;">Total Questions</div>
          <div style="font-size: 1.25rem; font-weight: 800; color: #0F172A;">150 Questions</div>
        </div>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 16px; text-align: center;">
          <div style="font-size: 0.75rem; text-transform: uppercase; color: #64748B; font-weight: 700;">Marking Scheme</div>
          <div style="font-size: 1.25rem; font-weight: 800; color: #0F172A;">+1 / -0.25</div>
        </div>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 16px; text-align: center;">
          <div style="font-size: 0.75rem; text-transform: uppercase; color: #64748B; font-weight: 700;">Composite Score</div>
          <div style="font-size: 1.25rem; font-weight: 800; color: #0F172A;">200 – 800 Scale</div>
        </div>
      </div>

      <section style="margin-top: 28px;">
        <h2 style="font-size: 1.5rem; font-weight: 800; color: #0F172A;">Top MBA Colleges Accepting Dec MAT Scores &amp; Expected Cutoffs</h2>
        <p style="color: #475569; margin: 8px 0 12px;">AIMA conducts MAT four times annually across PBT, CBT, and IBT modes. Your composite score out of 800 is calculated from Language Comprehension, Intelligence &amp; Critical Reasoning, Mathematical Skills, and Data Analysis &amp; Sufficiency, while Indian &amp; Global Environment is reported separately. Aim for 650+ composite score for Tier-2 flagship shortlists.</p>
        <p style="color: #475569; margin: 0 0 12px;">Practicing with timed full-length mock tests helps stabilize speed (around 45 seconds per question in Language and Reasoning) while limiting negative marking (-0.25 per wrong attempt). After completing the Dec MAT test simulation, review section-level accuracy and target weak Quant DI topics such as percentages, ratios, and bar-graph interpretation before taking the official AIMA exam window. Since MAT allows multiple attempts across PBT, CBT, and IBT windows with your best scorecard accepted by 600+ Indian B-schools, benchmark at least two full mocks prior to exam week.</p>
        <ul style="margin-top: 14px; padding-left: 20px; line-height: 1.8;">
          <li><a href="/colleges/pumba-pune" style="color: #6B2CF5; font-weight: 700;">PUMBA Pune</a> — 95+ Percentile</li>
          <li><a href="/colleges/jbims-mumbai" style="color: #6B2CF5; font-weight: 700;">JBIMS Mumbai</a> / <a href="/colleges/simsree-mumbai" style="color: #6B2CF5; font-weight: 700;">SIMSREE Mumbai</a> (All-India CAP) — 99.9+ Percentile</li>
          <li><a href="/colleges/bimtech-noida" style="color: #6B2CF5; font-weight: 700;">BIMTECH Greater Noida</a> — 80–85+ Percentile</li>
          <li><a href="/colleges/xime-xavier-entrepreneurship-bengaluru" style="color: #6B2CF5; font-weight: 700;">XIME Bengaluru</a> — 75–80+ Percentile</li>
          <li><a href="/colleges/jaipuria-institute-of-management" style="color: #6B2CF5; font-weight: 700;">Jaipuria Institute of Management</a> — 70–75+ Percentile</li>
        </ul>
      </section>
      <section style="margin-top: 24px; background: #EEF2FF; border-radius: 12px; padding: 18px;">
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="/exams/mat" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #4338CA; font-weight: 700; text-decoration: none;">MAT 2026 Exam Guide &rarr;</a>
          <a href="/colleges/exam/mat" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #4338CA; font-weight: 700; text-decoration: none;">Colleges Accepting MAT &rarr;</a>
          ${otherTests.map(ot => `<a href="/mock-test/${ot.id}" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #334155; font-weight: 600; text-decoration: none;">${escapeHtml(ot.shortTitle || ot.title)} Mock</a>`).join('')}
        </div>
      </section>
    </main>
    ${COMMON_FOOTER}
  ` : `
    ${COMMON_HEADER}
    <main style="max-width: 1100px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif; color: #1E293B; line-height: 1.65;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt; 
        <a href="/mock-test" style="color: #6B2CF5; text-decoration: none;">Mock Tests</a> &gt; 
        <span>${escapeHtml(test.shortTitle || test.title)}</span>
      </nav>
      <div style="display: inline-block; background: rgba(107, 44, 245, 0.1); color: #6B2CF5; font-weight: 700; font-size: 0.82rem; padding: 4px 12px; border-radius: 9999px; margin-bottom: 12px;">
        ⚡ ${escapeHtml(test.badge || 'TCS iON CBT Pattern')} • 100% Free All-India Mock
      </div>
      <h1 style="font-size: 2.2rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin: 0 0 12px;">${escapeHtml(test.title)}</h1>
      <p style="color: #475569; font-size: 1.08rem; line-height: 1.65; margin: 0 0 10px;">
        ${escapeHtml(test.tagline || '')} Take our full-length ${test.totalQuestions}-question simulated Computer-Based Test (${test.fullDurationMinutes} minutes, ${test.totalMarks || test.totalQuestions} max marks) with built-in scientific calculator, question palette, and instant score-to-percentile analytics.
      </p>
      <p style="color: #64748B; font-size: 0.85rem; margin: 0 0 24px;">📅 Last Updated: December 3, 2026 • Marking Scheme: <strong>${escapeHtml(test.markingScheme?.description || '+3/-1')}</strong></p>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; margin-bottom: 28px;">
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px; text-align: center;">
          <div style="font-size: 0.78rem; color: #64748B; font-weight: 700;">FULL DURATION</div>
          <div style="font-size: 1.25rem; font-weight: 800; color: #0F172A;">${test.fullDurationMinutes} Minutes</div>
        </div>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px; text-align: center;">
          <div style="font-size: 0.78rem; color: #64748B; font-weight: 700;">TOTAL QUESTIONS</div>
          <div style="font-size: 1.25rem; font-weight: 800; color: #0F172A;">${test.totalQuestions} Questions</div>
        </div>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px; text-align: center;">
          <div style="font-size: 0.78rem; color: #64748B; font-weight: 700;">MAXIMUM MARKS</div>
          <div style="font-size: 1.25rem; font-weight: 800; color: #6B2CF5;">${test.totalMarks || test.totalQuestions} Marks</div>
        </div>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px; text-align: center;">
          <div style="font-size: 0.78rem; color: #64748B; font-weight: 700;">QUICK SPRINT MODE</div>
          <div style="font-size: 1.25rem; font-weight: 800; color: #10B981;">${test.quickDurationMinutes || 30} Minutes</div>
        </div>
      </div>

      ${testSections.length > 0 ? `
        <section style="margin-bottom: 28px;">
          <h2 style="font-size: 1.4rem; font-weight: 800; color: #0F172A; margin: 0 0 12px;">Section-Wise Exam Pattern &amp; Time Allocation</h2>
          <div style="overflow-x: auto; border: 1px solid #E2E8F0; border-radius: 10px;">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.94rem;">
              <thead style="background: #F1F5F9;">
                <tr>
                  <th style="padding: 12px 16px;">Section</th>
                  <th style="padding: 12px 16px;">Questions</th>
                  <th style="padding: 12px 16px;">Time Limit</th>
                </tr>
              </thead>
              <tbody>
                ${testSections.map(sec => `
                  <tr style="border-bottom: 1px solid #E2E8F0;">
                    <td style="padding: 12px 16px; font-weight: 700;">${escapeHtml(sec.fullName || sec.name)}</td>
                    <td style="padding: 12px 16px;">${sec.questionCount || (sec.questions ? sec.questions.length : '-')} Questions</td>
                    <td style="padding: 12px 16px;">${sec.durationMinutes || '-'} Minutes</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      ` : ''}

      <section style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
        <h2 style="font-size: 1.35rem; font-weight: 800; color: #0F172A; margin: 0 0 10px;">How to Use This Free CBT Mock Test Effectively</h2>
        <p style="color: #475569; margin: 0 0 12px;">Simulate real test-center pressure by attempting the full ${test.fullDurationMinutes}-minute mode in a single sitting without distractions. Review every incorrect response afterward to identify accuracy leaks—especially high-penalty negative marking traps—and benchmark your score against target B-school cutoffs. Use our 30-minute sprint mode when revising high-weightage arithmetic, reading comprehension, and logical puzzles in the final week before exam day.</p>
        <p style="color: #475569; margin: 0 0 12px;">After completing the mock test, enter your sectional accuracy and raw marks into our score-to-percentile predictors to gauge realistic interview calls across IIMs, XLRI, Symbiosis, NMIMS, and high-ROI university MBA departments.</p>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px; margin-bottom: 14px;">
          <h3 style="font-size: 1.05rem; font-weight: 800; color: #0F172A; margin: 0 0 8px;">CBT Simulator Features &amp; Mock Strategy Tips</h3>
          <ul style="padding-left: 18px; color: #475569; margin: 0; line-height: 1.7;">
            <li><strong>Color-Coded Question Palette:</strong> Practice marking lengthy RC passages or DI sets for review without losing track of skipped questions inside strict sectional timers.</li>
            <li><strong>Two-Pass Attempt Method:</strong> Clear guaranteed sitters in Round 1 to secure sectional cutoffs, then invest remaining minutes into medium-difficulty puzzles with higher expected score return.</li>
          </ul>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px;">
          <a href="/exams/${examKey}" style="padding: 8px 14px; background: #EEF2FF; border-radius: 8px; color: #4338CA; font-weight: 700; text-decoration: none;">${examKey.toUpperCase()} Syllabus &amp; Dates &rarr;</a>
          <a href="/colleges/exam/${examKey}" style="padding: 8px 14px; background: #EEF2FF; border-radius: 8px; color: #4338CA; font-weight: 700; text-decoration: none;">Colleges Accepting ${examKey.toUpperCase()} &rarr;</a>
          <a href="${calcMap[examKey] || '/tools/cat-college-predictor'}" style="padding: 8px 14px; background: #6B2CF5; border-radius: 8px; color: #FFFFFF; font-weight: 700; text-decoration: none;">Score &amp; Percentile Calculator</a>
          ${otherTests.map(ot => `<a href="/mock-test/${ot.id}" style="padding: 8px 14px; background: #F1F5F9; border-radius: 8px; color: #334155; font-weight: 600; text-decoration: none;">${escapeHtml(ot.shortTitle || ot.title)} Mock</a>`).join('')}
        </div>
      </section>
    </main>
    ${COMMON_FOOTER}
  `;

  writeStaticRoute(`/mock-test/${test.id}`, generatePageHtml(meta, bodyHtml));
  count++;
}

// ==========================================
// 6. Strategy Blogs
// ==========================================
for (const blog of BLOGS_DATA) {
  const canonicalUrl = `${BASE_URL}/blog/${encodeURIComponent(blog.id)}`;
  const isoDate = blog.timestamp ? new Date(blog.timestamp).toISOString().split('T')[0] : (blog.date && /^\d{4}-\d{2}-\d{2}$/.test(blog.date) ? blog.date : '2026-11-19');
  
  const blogSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      baseWebSiteSchema,
      baseOrgSchema,
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${BASE_URL}/blog` },
          { '@type': 'ListItem', 'position': 3, 'name': blog.title, 'item': canonicalUrl }
        ]
      },
      {
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl}#article`,
        'headline': blog.title,
        'description': blog.summary || blog.excerpt || blog.description,
        'author': {
          '@type': 'Person',
          'name': blog.author || 'FindMyBSchool Editorial Team'
        },
        'publisher': baseOrgSchema,
        'datePublished': isoDate,
        'dateModified': isoDate,
        'image': blog.coverImage || blog.image || DEFAULT_OG_IMAGE,
        'mainEntityOfPage': canonicalUrl
      }
    ]
  };

  const cleanBlogTitle = (blog.title || '').trim();
  let blogTitle = cleanBlogTitle;
  if (blogTitle.length > 52) {
    const colonIdx = blogTitle.indexOf(':');
    if (colonIdx > 15 && colonIdx <= 52) {
      blogTitle = `${blogTitle.slice(0, colonIdx).trim()} | FMBS`;
    } else {
      blogTitle = `${blogTitle.slice(0, 52).trim()} | FMBS`;
    }
  } else {
    blogTitle = `${blogTitle} | FMBS`;
  }
  if (blogTitle.length > 60) {
    blogTitle = blogTitle.slice(0, 60).trim();
  }

  let blogDesc = blog.summary || blog.excerpt || blog.description || 'Actionable MBA admissions insights, interview secrets, and CAT percentile strategies.';
  if (blogDesc.length > 155) {
    const truncated = blogDesc.slice(0, 151);
    const lastSpace = truncated.lastIndexOf(' ');
    blogDesc = (lastSpace > 120 ? truncated.slice(0, lastSpace) : truncated).trim() + '...';
  }

  const meta = {
    title: blogTitle,
    description: blogDesc,
    keywords: blog.tags && blog.tags.length > 0 ? blog.tags.join(', ') : (blog.primaryKeyword || ''),
    canonical: canonicalUrl,
    schema: blogSchema
  };

  const relatedBlogs = BLOGS_DATA.filter(b => b.id !== blog.id).slice(0, 3);
  const parsedContent = blog.content ? parseMarkdown(blog.content) : '';

  const bodyHtml = `
    <header style="padding: 20px 24px; border-bottom: 1px solid #E2E8F0; text-align: center; background: #FAFAFE;">
      <a href="/" style="font-weight: 800; font-size: 1.5rem; color: #6B2CF5; text-decoration: none;">FindMyBSchool</a>
      <p style="margin: 4px 0 0; color: #64748B; font-size: 0.95rem;">India’s Verified MBA &amp; PGDM Admissions Portal • Session 2027-29</p>
    </header>
    <main style="max-width: 920px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1E293B; line-height: 1.7;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <ol style="list-style: none; display: flex; flex-wrap: wrap; gap: 8px; padding: 0; margin: 0;">
          <li><a href="/" style="color: #6B2CF5; text-decoration: none; font-weight: 500;">Home</a> &gt;</li>
          <li><a href="/blog" style="color: #6B2CF5; text-decoration: none; font-weight: 500;">Blog</a> &gt;</li>
          <li aria-current="page" style="color: #0F172A; font-weight: 600;">${escapeHtml(blog.title)}</li>
        </ol>
      </nav>
      <header style="margin-bottom: 24px;">
        <h1 style="font-size: 2.2rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin: 0 0 12px;">${escapeHtml(blog.title)}</h1>
        <div style="display: flex; flex-wrap: wrap; gap: 16px; font-size: 0.85rem; color: #64748B; padding-bottom: 14px; border-bottom: 1px solid #E2E8F0;">
          <span>📅 <strong>Date:</strong> ${escapeHtml(blog.date || 'November 2026')}</span>
          <span>✍️ <strong>Author:</strong> ${escapeHtml(blog.author || 'FindMyBSchool Editorial Team')}</span>
          <span>⏱️ <strong>Read Time:</strong> ${escapeHtml(blog.readTime || '10 min read')}</span>
          <span>🏷️ <strong>Category:</strong> ${escapeHtml(blog.category || 'MBA Strategy')}</span>
        </div>
      </header>

      ${blog.summary ? `
      <!-- Executive Summary Card (AEO Optimized) -->
      <div style="background: #F8FAFC; border-left: 4px solid #6B2CF5; padding: 18px 22px; border-radius: 0 10px 10px 0; margin-bottom: 30px; font-size: 1.05rem; color: #334155; line-height: 1.65; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
        <p style="margin: 0 0 6px; font-weight: 800; color: #0F172A;">⚡ Executive Summary</p>
        <p style="margin: 0;">${escapeHtml(blog.summary)}</p>
      </div>
      ` : ''}

      <!-- Full Article Content Stream -->
      <article class="article-body-content" style="color: #1E293B; font-size: 1.05rem; line-height: 1.75;">
        ${parsedContent || `<p>${escapeHtml(blog.summary || blog.excerpt || '')}</p>`}
      </article>

      ${blog.keyTakeaways && blog.keyTakeaways.length > 0 ? `
      <!-- Key Strategic Takeaways -->
      <section style="background: #FAF5FF; border: 1.5px solid #D8B4FE; border-radius: 12px; padding: 22px 24px; margin: 36px 0;">
        <h3 style="color: #581C87; font-size: 1.25rem; font-weight: 800; margin: 0 0 14px;">📌 Key Strategic Takeaways</h3>
        <ul style="margin: 0; padding-left: 20px; line-height: 1.8; color: #4C1D95;">
          ${blog.keyTakeaways.map(t => `<li style="margin-bottom: 6px;">${escapeHtml(t)}</li>`).join('')}
        </ul>
      </section>
      ` : ''}

      <!-- Interactive Calculator CTA -->
      <section style="background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%); color: #FFFFFF; border-radius: 14px; padding: 26px 28px; margin: 36px 0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
        <div>
          <span style="font-size: 0.8rem; font-weight: 700; color: #38BDF8; text-transform: uppercase; letter-spacing: 0.05em;">Free Interactive Tool</span>
          <h3 style="margin: 4px 0 6px; font-size: 1.35rem; font-weight: 800; color: #FFFFFF;">CAT Score Calculator &amp; Response Sheet Scanner 2026</h3>
          <p style="margin: 0; color: #CBD5E1; font-size: 0.95rem; max-width: 580px;">Paste your official cdn.digialm.com response sheet link for instant +3/-1 scoring, slot normalization, and IIM call probabilities.</p>
        </div>
        <a href="/tools/cat-college-predictor" style="padding: 12px 24px; background: #6B2CF5; color: #FFFFFF; font-weight: 700; text-decoration: none; border-radius: 8px; font-size: 0.95rem; white-space: nowrap; box-shadow: 0 4px 14px rgba(107, 44, 245, 0.4);">Open Calculator &rarr;</a>
      </section>

      <!-- Related Strategy Articles -->
      <section style="margin-top: 36px; padding-top: 24px; border-top: 1px solid #E2E8F0;">
        <h3 style="font-size: 1.2rem; font-weight: 700; color: #0F172A; margin-bottom: 14px;">Related MBA Admissions &amp; Strategy Articles</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px;">
          ${relatedBlogs.map(r => `
            <div style="padding: 14px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px;">
              <h4 style="font-size: 0.95rem; font-weight: 700; margin: 0 0 6px;">
                <a href="/blog/${r.id}" style="color: #6B2CF5; text-decoration: none;">${escapeHtml(r.title)}</a>
              </h4>
              <p style="font-size: 0.82rem; color: #64748B; margin: 0;">${escapeHtml((r.summary || r.excerpt || '').slice(0, 95))}...</p>
            </div>
          `).join('')}
        </div>
      </section>

      <div style="margin-top: 28px; display: flex; gap: 12px; flex-wrap: wrap;">
        <a href="/tools/cat-college-predictor" style="display: inline-block; padding: 12px 24px; background: #6B2CF5; color: #FFFFFF; font-weight: 700; text-decoration: none; border-radius: 8px;">CAT Score Calculator</a>
        <a href="/colleges" style="display: inline-block; padding: 12px 24px; background: #F1F5F9; color: #1E293B; font-weight: 600; text-decoration: none; border-radius: 8px;">Explore 600+ Colleges</a>
        <a href="/blog" style="display: inline-block; padding: 12px 24px; background: #F1F5F9; color: #1E293B; font-weight: 600; text-decoration: none; border-radius: 8px;">All Strategy Articles</a>
      </div>
    </main>
    ${COMMON_FOOTER}
  `;
  writeStaticRoute(`/blog/${blog.id}`, generatePageHtml(meta, bodyHtml));
  count++;
}

// ==========================================
// 7. All Colleges (Verified Colleges Indexed & Enriched; Unverified Placeholder Entries Noindexed)
// ==========================================
const verifiedCollegesPool = COLLEGES_DATA.filter(c => isVerifiedCollege(c));

for (const col of COLLEGES_DATA) {
  const verified = isVerifiedCollege(col);
  const canonicalUrl = `${BASE_URL}/colleges/${encodeURIComponent(col.id)}`;
  const cutoffText = col.cutoffCAT !== 'N/A' ? `CAT ${col.cutoffCAT}` : (col.cutoffXAT !== 'N/A' ? `XAT ${col.cutoffXAT}` : `CMAT ${col.cutoffCMAT}`);
  const brand = (col.shortName || col.name).trim();
  let title;
  if (brand.length <= 18) {
    title = `${brand} MBA Admission 2027: Fees & Cutoff`;
  } else if (brand.length <= 28) {
    title = `${brand} Admission 2027: Fees & Cutoff`;
  } else if (brand.length <= 36) {
    title = `${brand} Admission & Fees 2027`;
  } else {
    title = `${brand.slice(0, 34).trim()} Admission 2027`;
  }
  if (title.length > 60) {
    title = `${brand.slice(0, 30).trim()} Admission 2027`;
  }
  if (title.length > 60) {
    title = title.slice(0, 60).trim();
  }

  const cityStr = col.city ? ` in ${col.city}` : '';
  let description = verified
    ? `Explore ${brand}${cityStr} 2027-29: fees ${col.fees}, avg CTC ${col.avgSalary}, ${cutoffText} cutoff on FindMyBSchool.`
    : `Directory overview for ${brand}${cityStr}: ${col.programType}, accepted exams ${col.examsAccepted?.join(', ') || 'CAT/MAT'}.`;
  if (description.length > 155) {
    description = `Explore ${brand} 2027-29: fees ${col.fees}, avg CTC ${col.avgSalary}, ${cutoffText} cutoff on FMBS.`;
  }
  if (description.length > 155) {
    description = description.slice(0, 151).trim() + '...';
  }
  const examsArr = col.examsAccepted && col.examsAccepted.length > 0 ? col.examsAccepted : ['CAT', 'XAT', 'CMAT'];
  const examsList = examsArr.join(', ');
  const colCitySlug = normalizeCitySlug(col.city || '');
  const cityIsIndexable = colCitySlug && isHighValueCitySlug(colCitySlug, verifiedCityCounts, featuredCitySlugs, aiuCitySet);
  const degreeHub = (col.degreeTypes && col.degreeTypes.some(d => d.toUpperCase().includes('PGDM'))) ? '/colleges/pgdm' : '/colleges/mba';
  const primaryExamSlug = (examsArr[0] || 'cat').toLowerCase().replace(/[^a-z0-9]/g, '');
  const examSlugMap = { cat: 'cat', xat: 'xat', cmat: 'cmat', mat: 'mat', snap: 'snap', nmat: 'nmat', mahmbacet: 'mhcet', mahcet: 'mhcet', cuetpg: 'cuetpg', gmat: 'gmat' };
  const mappedExam = examSlugMap[primaryExamSlug] || 'cat';

  // Find 4 verified peer colleges in same city or similar NIRF / fee band for comparison & internal linking
  const peerColleges = verifiedCollegesPool.filter(c =>
    c.id !== col.id && (
      (c.city && col.city && normalizeCitySlug(c.city) === colCitySlug) ||
      (c.nirfRank && col.nirfRank && Math.abs(c.nirfRank - col.nirfRank) <= 15) ||
      (c.feeNum && col.feeNum && Math.abs(c.feeNum - col.feeNum) <= 4)
    )
  ).sort((a, b) => (a.nirfRank || 999) - (b.nirfRank || 999)).slice(0, 4);

  const breadcrumbItems = [
    { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
    { '@type': 'ListItem', 'position': 2, 'name': 'Colleges Directory', 'item': `${BASE_URL}/colleges` }
  ];
  if (cityIsIndexable) {
    breadcrumbItems.push({ '@type': 'ListItem', 'position': 3, 'name': col.city, 'item': `${BASE_URL}/colleges/city/${colCitySlug}` });
    breadcrumbItems.push({ '@type': 'ListItem', 'position': 4, 'name': brand, 'item': canonicalUrl });
  } else {
    breadcrumbItems.push({ '@type': 'ListItem', 'position': 3, 'name': brand, 'item': canonicalUrl });
  }

  // Full Rich Schema Graph
  const collegeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      baseWebSiteSchema,
      baseOrgSchema,
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        'itemListElement': breadcrumbItems
      },
      {
        '@type': 'CollegeOrUniversity',
        '@id': `${canonicalUrl}#college`,
        'name': col.name,
        'alternateName': [col.shortName, col.name],
        'url': canonicalUrl,
        'logo': `${BASE_URL}/favicon.svg`,
        'description': `${col.name} (${col.shortName}) is a management institute in ${col.location} offering ${col.programType}.`,
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': col.city,
          'addressRegion': col.state || col.location,
          'addressCountry': 'IN'
        },
        'aggregateRating': {
          '@type': 'AggregateRating',
          'ratingValue': String(col.rating || 4.5),
          'bestRating': '5',
          'worstRating': '1',
          'ratingCount': String(col.reviewsCount || 50),
          'reviewCount': String(col.reviewsCount || 50)
        },
        'hasCredential': {
          '@type': 'EducationalOccupationalCredential',
          'credentialCategory': col.programType || 'MBA'
        }
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        'url': canonicalUrl,
        'name': title,
        'speakable': {
          '@type': 'SpeakableSpecification',
          'cssSelector': ['.college-main-h1', '.aeo-factsheet-grid', '.geo-citation-summary']
        }
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        'mainEntity': [
          {
            '@type': 'Question',
            'name': `What are the total fees for MBA/PGDM at ${col.name} for the 2027-29 session?`,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': verified
                ? `The 2-year total tuition and academic fees for the flagship management program at ${col.name} (${col.shortName}) is ${col.fees}. Hostel and mess expenses vary by room type.`
                : `Indicative fee estimate for ${col.name} is ${col.fees}. Confirm exact 2027-29 fee schedules on the official university portal.`
            }
          },
          {
            '@type': 'Question',
            'name': `What is the entrance exam cutoff for admission to ${col.name}?`,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': `For general category applicants, the expected qualifying cutoff for ${col.name} is ${cutoffText} across accepted exams (${examsList}). Reserved category candidates receive relaxed cutoff norms.`
            }
          },
          {
            '@type': 'Question',
            'name': `What is the average and highest placement package at ${col.name}?`,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': `${col.name} reports an average CTC of ${col.avgSalary}, median CTC of ${col.medianSalary || col.avgSalary}, and highest domestic CTC of ${col.highestSalary}.`
            }
          },
          {
            '@type': 'Question',
            'name': `Which entrance exams are accepted by ${col.name}?`,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': `${col.name} accepts scores from ${examsList} for shortlisting candidates for Personal Interview (PI) and selection rounds.`
            }
          }
        ]
      }
    ]
  };

  if (col.officialWebsite) {
    collegeSchema['@graph'][3].sameAs = [col.officialWebsite];
  }

  const colCityKey = (col.city || '').toLowerCase().trim();
  const meta = {
    title,
    description,
    canonical: canonicalUrl,
    schema: collegeSchema,
    geo: CITY_GEO_MAPPING[colCityKey] || null,
    noindex: !verified
  };

  const coursesRows = Array.isArray(col.courses) && col.courses.length > 0 ? col.courses : [];
  const criteriaEntries = col.admissionCriteria && typeof col.admissionCriteria === 'object' ? Object.entries(col.admissionCriteria) : [];
  const domainEntries = col.domainDistribution && typeof col.domainDistribution === 'object' ? Object.entries(col.domainDistribution) : [];
  const facilitiesList = Array.isArray(col.facilities) ? col.facilities : [];

  const bodyHtml = `
    ${COMMON_HEADER}
    <main style="max-width: 1100px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif; color: #1E293B; line-height: 1.65;">
      
      <!-- Semantic Breadcrumbs -->
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt; 
        <a href="/colleges" style="color: #6B2CF5; text-decoration: none;">Colleges</a> &gt; 
        ${cityIsIndexable ? `<a href="/colleges/city/${colCitySlug}" style="color: #6B2CF5; text-decoration: none;">${escapeHtml(col.city)}</a> &gt; ` : ''}
        <span>${escapeHtml(brand)}</span>
      </nav>

      <!-- Badges Row -->
      <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; font-size: 0.85rem;">
        <span style="background: #EEF2FF; color: #4338CA; padding: 4px 10px; border-radius: 20px; font-weight: 700;">${escapeHtml(col.programType)}</span>
        <span style="background: #F1F5F9; color: #334155; padding: 4px 10px; border-radius: 20px; font-weight: 600;">🏛️ ${escapeHtml(col.ownership)}</span>
        <span style="background: #ECFDF5; color: #047857; padding: 4px 10px; border-radius: 20px; font-weight: 700;">🎓 Session 2027-29</span>
        ${verified
          ? `<span style="background: #FDF2F8; color: #BE185D; padding: 4px 10px; border-radius: 20px; font-weight: 700;">✓ Verified Institutional Data</span>`
          : `<span style="background: #FEF3C7; color: #92400E; padding: 4px 10px; border-radius: 20px; font-weight: 700;">⏳ Indicative Directory Listing</span>`
        }
      </div>

      <!-- Main Semantic H1 -->
      <h1 class="college-main-h1" style="font-size: 2.15rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin: 0 0 8px;">
        ${escapeHtml(col.name)} (${escapeHtml(brand)}): Admission 2027-29, Fees, Cutoffs &amp; Placements
      </h1>
      <p style="color: #64748B; font-size: 0.98rem; margin: 0 0 18px;">
        📍 ${escapeHtml(col.location)} • Estd: ${col.establishedYear || 'N/A'} ${col.campusArea ? `• Campus: ${escapeHtml(col.campusArea)}` : ''} • Accreditation: ${escapeHtml(col.accreditation || 'AICTE / UGC')} • Last Updated: December 3, 2026
      </p>

      <!-- AEO Factsheet Quick Metrics -->
      <div class="aeo-factsheet-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin-top: 16px;">
        <div style="padding: 16px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px;">
          <div style="font-size: 0.82rem; color: #64748B; font-weight: 700;">2-YEAR TOTAL FEES</div>
          <div style="font-size: 1.35rem; color: #2563EB; font-weight: 800; margin-top: 4px;">${escapeHtml(col.fees)}</div>
          <div style="font-size: 0.78rem; color: #64748B; margin-top: 2px;">${verified ? 'Institutional Tuition Estimate' : 'Indicative / Confirm with Institute'}</div>
        </div>
        <div style="padding: 16px; background: #F0FDF4; border: 1px solid #DCFCE7; border-radius: 8px;">
          <div style="font-size: 0.82rem; color: #166534; font-weight: 700;">AVERAGE CTC</div>
          <div style="font-size: 1.35rem; color: #15803D; font-weight: 800; margin-top: 4px;">${escapeHtml(col.avgSalary)}</div>
          <div style="font-size: 0.78rem; color: #166534; margin-top: 2px;">Highest: ${escapeHtml(col.highestSalary)} • Median: ${escapeHtml(col.medianSalary || col.avgSalary)}</div>
        </div>
        <div style="padding: 16px; background: #FFFBEB; border: 1px solid #FEF3C7; border-radius: 8px;">
          <div style="font-size: 0.82rem; color: #92400E; font-weight: 700;">EXPECTED CUTOFF</div>
          <div style="font-size: 1.35rem; color: #D97706; font-weight: 800; margin-top: 4px;">${escapeHtml(cutoffText)}</div>
          <div style="font-size: 0.78rem; color: #92400E; margin-top: 2px;">Accepted: ${escapeHtml(examsList)}</div>
        </div>
        <div style="padding: 16px; background: #FAF5FF; border: 1px solid #F3E8FF; border-radius: 8px;">
          <div style="font-size: 0.82rem; color: #6B21A8; font-weight: 700;">NIRF RANK &amp; INTAKE</div>
          <div style="font-size: 1.35rem; color: #7C3AED; font-weight: 800; margin-top: 4px;">${col.nirfRank ? '#' + col.nirfRank + ' NIRF' : 'Recognized'}</div>
          <div style="font-size: 0.78rem; color: #6B21A8; margin-top: 2px;">Batch Size: ${col.batchSize || 'N/A'} • ROI: ${escapeHtml(col.roiScore || 'N/A')}</div>
        </div>
      </div>

      <!-- Institutional Overview & Unique Intro -->
      <section id="overview" style="margin-top: 26px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px;">
        <h2 style="font-size: 1.3rem; font-weight: 800; color: #0F172A; margin: 0 0 12px;">About ${escapeHtml(col.name)} &amp; 2027-29 Admissions</h2>
        <p class="geo-citation-summary section-text-para" style="color: #334155; font-size: 1.02rem; line-height: 1.7; margin: 0 0 12px;">
          Established in ${col.establishedYear || 'India'} in ${escapeHtml(col.location)}, <strong>${escapeHtml(col.name)} (${escapeHtml(brand)})</strong> is a ${escapeHtml(col.ownership)} management institution holding ${escapeHtml(col.accreditation || 'UGC/AICTE')} accreditation. ${escapeHtml(col.highlights || '')}
        </p>
        <p style="color: #475569; font-size: 0.98rem; line-height: 1.7; margin: 0;">
          For the ${escapeHtml(col.admissionSession || '2027-29')} admissions cycle, candidates applying to ${escapeHtml(brand)} are shortlisted through valid scores in <strong>${escapeHtml(examsList)}</strong>, with general category expectations around <strong>${escapeHtml(cutoffText)}</strong>. With an approximate two-year program fee of <strong>${escapeHtml(col.fees)}</strong> and reported average compensation of <strong>${escapeHtml(col.avgSalary)}</strong> (median <strong>${escapeHtml(col.medianSalary || col.avgSalary)}</strong>), the institute maintains a cohort intake of ${col.batchSize || 'standard'} seats across ${escapeHtml(col.programType)}.
        </p>
      </section>

      <!-- Courses & Seat Intake Table -->
      ${coursesRows.length > 0 ? `
        <section id="courses" style="margin-top: 24px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px;">
          <h2 style="font-size: 1.3rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">Courses Offered, Seat Intake &amp; Tuition Fee Breakdown</h2>
          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.94rem;">
              <thead style="background: #F8FAFC; border-bottom: 2px solid #E2E8F0;">
                <tr>
                  <th style="padding: 10px 14px;">Program Name</th>
                  <th style="padding: 10px 14px;">Duration</th>
                  <th style="padding: 10px 14px;">Approved Intake</th>
                  <th style="padding: 10px 14px;">Tuition Fee</th>
                </tr>
              </thead>
              <tbody>
                ${coursesRows.map(crs => `
                  <tr style="border-bottom: 1px solid #F1F5F9;">
                    <td style="padding: 10px 14px; font-weight: 600;">${escapeHtml(crs.name)}</td>
                    <td style="padding: 10px 14px;">${escapeHtml(crs.duration)}</td>
                    <td style="padding: 10px 14px;">${crs.seats ? `${crs.seats} Seats` : 'Standard'}</td>
                    <td style="padding: 10px 14px; font-weight: 700; color: #2563EB;">${escapeHtml(crs.fee || col.fees)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      ` : ''}

      <!-- Cutoffs & Selection Weightages -->
      <section id="cutoffs" style="margin-top: 24px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px;">
        <h2 style="font-size: 1.3rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">${escapeHtml(brand)} Eligibility, Cutoffs &amp; Selection Criteria</h2>
        ${col.cutoffDetails ? `
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-bottom: 16px;">
            <div style="padding: 10px 12px; background: #F8FAFC; border-radius: 8px; border: 1px solid #E2E8F0;"><strong>General:</strong> ${escapeHtml(col.cutoffDetails.general || cutoffText)}</div>
            <div style="padding: 10px 12px; background: #F8FAFC; border-radius: 8px; border: 1px solid #E2E8F0;"><strong>NC-OBC:</strong> ${escapeHtml(col.cutoffDetails.ncObc || 'Relaxed')}</div>
            <div style="padding: 10px 12px; background: #F8FAFC; border-radius: 8px; border: 1px solid #E2E8F0;"><strong>SC:</strong> ${escapeHtml(col.cutoffDetails.sc || 'Relaxed')}</div>
            <div style="padding: 10px 12px; background: #F8FAFC; border-radius: 8px; border: 1px solid #E2E8F0;"><strong>ST:</strong> ${escapeHtml(col.cutoffDetails.st || 'Relaxed')}</div>
          </div>
          ${col.cutoffDetails.sectional ? `<p style="font-size: 0.92rem; color: #475569; margin: 0 0 12px;"><strong>Sectional &amp; Eligibility Note:</strong> ${escapeHtml(col.cutoffDetails.sectional)}</p>` : ''}
        ` : ''}
        ${criteriaEntries.length > 0 ? `
          <div style="margin-top: 10px;">
            <strong style="font-size: 0.95rem; color: #0F172A;">Shortlisting &amp; Final Selection Weightage:</strong>
            <ul style="margin: 8px 0 0; padding-left: 20px; color: #334155;">
              ${criteriaEntries.map(([k, v]) => `<li><strong>${escapeHtml(k.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase()))}:</strong> ${escapeHtml(v)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </section>

      <!-- Placements & Recruiters -->
      <section id="placements" style="margin-top: 24px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px;">
        <h2 style="font-size: 1.3rem; font-weight: 800; color: #0F172A; margin: 0 0 12px;">${escapeHtml(brand)} Placements, Sector Mix &amp; Recruiters</h2>
        <p style="color: #475569; margin: 0 0 14px;">
          Placement record (${escapeHtml(col.placementSession || 'Latest Cycle')}): Average CTC stands at <strong>${escapeHtml(col.avgSalary)}</strong>, Median CTC at <strong>${escapeHtml(col.medianSalary || col.avgSalary)}</strong>, and Highest Package at <strong>${escapeHtml(col.highestSalary)}</strong>.
        </p>
        ${domainEntries.length > 0 ? `
          <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 14px;">
            ${domainEntries.map(([k, v]) => `<span style="padding: 6px 12px; background: #EEF2FF; color: #3730A3; border-radius: 6px; font-size: 0.88rem; font-weight: 600;">${escapeHtml(k.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase()))}: ${escapeHtml(v)}</span>`).join('')}
          </div>
        ` : ''}
        ${col.topRecruiters && col.topRecruiters.length > 0 ? `
          <div>
            <strong style="color: #334155; font-size: 0.94rem;">Notable Recruiters:</strong>
            <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px;">
              ${col.topRecruiters.map(r => `<span style="padding: 4px 10px; background: #F1F5F9; border-radius: 6px; font-size: 0.86rem; color: #334155;">${escapeHtml(r)}</span>`).join('')}
            </div>
          </div>
        ` : ''}
        ${facilitiesList.length > 0 ? `
          <div style="margin-top: 14px; font-size: 0.92rem; color: #475569;">
            <strong>Campus Infrastructure:</strong> ${escapeHtml(facilitiesList.join(' • '))}
          </div>
        ` : ''}
      </section>

      <!-- Peer Comparison Table -->
      ${peerColleges.length > 0 ? `
        <section id="peer-colleges" style="margin-top: 24px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px;">
          <h2 style="font-size: 1.3rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">Compare ${escapeHtml(brand)} with Similar B-Schools</h2>
          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.92rem;">
              <thead style="background: #F8FAFC; border-bottom: 2px solid #E2E8F0;">
                <tr>
                  <th style="padding: 10px 12px;">Institute</th>
                  <th style="padding: 10px 12px;">City</th>
                  <th style="padding: 10px 12px;">2-Yr Fees</th>
                  <th style="padding: 10px 12px;">Avg CTC</th>
                  <th style="padding: 10px 12px;">NIRF</th>
                </tr>
              </thead>
              <tbody>
                <tr style="border-bottom: 1px solid #E2E8F0; background: #FAF5FF;">
                  <td style="padding: 10px 12px; font-weight: 800;">${escapeHtml(brand)} (Current)</td>
                  <td style="padding: 10px 12px;">${escapeHtml(col.city)}</td>
                  <td style="padding: 10px 12px;">${escapeHtml(col.fees)}</td>
                  <td style="padding: 10px 12px; color: #15803D; font-weight: 700;">${escapeHtml(col.avgSalary)}</td>
                  <td style="padding: 10px 12px;">${col.nirfRank ? '#' + col.nirfRank : '-'}</td>
                </tr>
                ${peerColleges.map(peer => `
                  <tr style="border-bottom: 1px solid #F1F5F9;">
                    <td style="padding: 10px 12px;"><a href="/colleges/${peer.id}" style="color: #6B2CF5; font-weight: 700; text-decoration: none;">${escapeHtml(peer.name)}</a></td>
                    <td style="padding: 10px 12px;">${escapeHtml(peer.city)}</td>
                    <td style="padding: 10px 12px;">${escapeHtml(peer.fees)}</td>
                    <td style="padding: 10px 12px; color: #15803D; font-weight: 700;">${escapeHtml(peer.avgSalary)}</td>
                    <td style="padding: 10px 12px;">${peer.nirfRank ? '#' + peer.nirfRank : '-'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      ` : ''}

      <!-- Section: AEO Frequently Asked Questions -->
      <section id="faqs" style="margin-top: 24px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px;">
        <h2 style="font-size: 1.3rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">
          Frequently Asked Questions About ${escapeHtml(brand)}
        </h2>
        <div style="line-height: 1.7; color: #334155;">
          <p><strong>Q: What is the total fee for MBA/PGDM at ${escapeHtml(col.name)}?</strong><br />
          A: The 2-year total academic fee is listed at <strong>${escapeHtml(col.fees)}</strong>. ${col.officialWebsite ? `Verify updated hostel and mess fees at ${escapeHtml(col.officialWebsite)}.` : 'Confirm final hostel charges with the admissions office.'}</p>
          <p style="margin-top: 12px;"><strong>Q: What is the entrance cutoff and accepted exams for ${escapeHtml(brand)}?</strong><br />
          A: ${escapeHtml(col.name)} accepts <strong>${escapeHtml(examsList)}</strong>, with general category expectations around <strong>${escapeHtml(cutoffText)}</strong>.</p>
          <p style="margin-top: 12px;"><strong>Q: What is the average and highest salary package at ${escapeHtml(brand)}?</strong><br />
          A: Recent reported placement figures show an average CTC of <strong>${escapeHtml(col.avgSalary)}</strong>, median CTC of <strong>${escapeHtml(col.medianSalary || col.avgSalary)}</strong>, and highest package of <strong>${escapeHtml(col.highestSalary)}</strong>.</p>
        </div>
      </section>

      <!-- Contextual Internal Links Hub -->
      <section style="margin-top: 24px; background: #EEF2FF; border-radius: 12px; padding: 20px;">
        <h2 style="font-size: 1.15rem; font-weight: 800; color: #1E3A8A; margin: 0 0 12px;">Explore Related Colleges, Exams &amp; Calculators</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          ${cityIsIndexable ? `<a href="/colleges/city/${colCitySlug}" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #4338CA; font-weight: 700; text-decoration: none;">Top MBA Colleges in ${escapeHtml(col.city)} &rarr;</a>` : ''}
          <a href="${degreeHub}" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #4338CA; font-weight: 700; text-decoration: none;">${degreeHub === '/colleges/pgdm' ? 'All PGDM Colleges' : 'All University MBA Colleges'}</a>
          <a href="/exams/${mappedExam}" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #4338CA; font-weight: 700; text-decoration: none;">${mappedExam.toUpperCase()} Exam Guide</a>
          <a href="/colleges/exam/${mappedExam}" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #4338CA; font-weight: 700; text-decoration: none;">Colleges Accepting ${mappedExam.toUpperCase()}</a>
          ${col.feeNum && col.feeNum <= 8 ? `<a href="/colleges/low-fees-mba" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #047857; font-weight: 700; text-decoration: none;">Low-Fee High-ROI Colleges</a>` : ''}
          <a href="/tools/cat-college-predictor" style="padding: 8px 14px; background: #6B2CF5; border-radius: 8px; color: #FFFFFF; font-weight: 700; text-decoration: none;">Check Shortlist Chances</a>
          <a href="/scholarships" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #334155; font-weight: 600; text-decoration: none;">MBA Scholarships</a>
          <a href="/contact" style="padding: 8px 14px; background: #FFFFFF; border-radius: 8px; color: #334155; font-weight: 600; text-decoration: none;">Free Counseling</a>
        </div>
      </section>
      <p style="margin-top: 16px; font-size: 0.84rem; color: #64748B;">
        Last Updated: December 3, 2026 • Source: ${escapeHtml(col.placementSession || 'Institutional Disclosures')}${col.officialWebsite ? ` • Official Site: ${escapeHtml(col.officialWebsite)}` : ''}
      </p>
    </main>
    ${COMMON_FOOTER}
  `;

  writeStaticRoute(`/colleges/${col.id}`, generatePageHtml(meta, bodyHtml));
  count++;
}

// ==========================================
// 7b. Goal 2 Hubs, Programmatic Exam/Budget/Percentile Pages & Comparisons
// ==========================================
const collegesById = new Map(COLLEGES_DATA.map(c => [c.id, c]));

// Hub: /direct-mba-admission-2027
{
  const { DIRECT_ADMISSION_COLLEGES, DIRECT_ADMISSION_FAQS } = await import('../src/data/directAdmission2027Data.js');
  const da27BodyHtml = `
    <main class="main-content" style="max-width:1200px;margin:0 auto;padding:32px 20px;">
      <h1>Direct MBA / PGDM Admission 2027</h1>
      <p>Compare verified MBA &amp; PGDM colleges by city, total course fee, accepted exams, and placement records for the 2027 intake.</p>
      <section>
        <h2>Participating Colleges</h2>
        <ul>
          ${DIRECT_ADMISSION_COLLEGES.map(c => `<li><strong>${c.name}</strong> — ${c.city} | Fee: ${c.total_fee ? `₹${c.total_fee} Lakh` : 'Contact counsellor'} | Avg Package: ${c.average_package ? `₹${c.average_package} LPA` : 'Contact counsellor'}</li>`).join('')}
        </ul>
      </section>
      <section>
        <h2>Frequently Asked Questions</h2>
        ${DIRECT_ADMISSION_FAQS.map(f => `<div><h3>${f.question}</h3><p>${f.answer}</p></div>`).join('')}
      </section>
    </main>
  `;
  writeStaticRoute('/direct-mba-admission-2027', generatePageHtml({
    title: 'Direct MBA / PGDM Admission 2027 | Fees, Eligibility, Placements & Coupons',
    description: 'Explore Direct MBA and PGDM Admission 2027 across Delhi NCR, Pune, Bengaluru, Jaipur & more. Filter by fee, accepted exams, and apply online with counselling.',
    canonical: `${BASE_URL}/direct-mba-admission-2027`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${BASE_URL}/direct-mba-admission-2027#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Direct MBA / PGDM Admission 2027', 'item': `${BASE_URL}/direct-mba-admission-2027` }
          ]
        },
        {
          '@type': 'FAQPage',
          'mainEntity': DIRECT_ADMISSION_FAQS.map(f => ({
            '@type': 'Question',
            'name': f.question,
            'acceptedAnswer': { '@type': 'Answer', 'text': f.answer }
          }))
        }
      ]
    }
  }, da27BodyHtml));
  count++;
}

// Hub: /admissions-2027
writeStaticRoute('/admissions-2027', generatePageHtml({
  title: 'MBA Admissions 2027-29: Dates, Cutoffs & Colleges',
  description: 'Track MBA admissions 2027-29 in India: CAT 2026 results, XAT 2027, SNAP, NMAT, CMAT deadlines, cutoffs & top B-schools.',
  canonical: `${BASE_URL}/admissions-2027`,
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      baseWebSiteSchema,
      baseOrgSchema,
      {
        '@type': 'BreadcrumbList',
        '@id': `${BASE_URL}/admissions-2027#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'MBA Admissions 2027', 'item': `${BASE_URL}/admissions-2027` }
        ]
      }
    ]
  }
}, generateAdmissions2027HubBodyHtml(EXAMS_DATA, verifiedCollegesPool, BLOGS_DATA)));
count++;

// Hub: /cat-percentile-vs-colleges
writeStaticRoute('/cat-percentile-vs-colleges', generatePageHtml({
  title: 'CAT Percentile vs Colleges 2026-27: Call Guide',
  description: 'Map CAT 2026 percentile (60 to 99.9+) to eligible IIMs, IITs, FMS, MDI & top PGDM colleges with fees and cutoffs.',
  canonical: `${BASE_URL}/cat-percentile-vs-colleges`,
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      baseWebSiteSchema,
      baseOrgSchema,
      {
        '@type': 'BreadcrumbList',
        '@id': `${BASE_URL}/cat-percentile-vs-colleges#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'CAT Percentile vs Colleges', 'item': `${BASE_URL}/cat-percentile-vs-colleges` }
        ]
      }
    ]
  }
}, generateCatPercentileHubBodyHtml(verifiedCollegesPool)));
count++;

// Programmatic: /colleges/low-fees-mba
writeStaticRoute('/colleges/low-fees-mba', generatePageHtml({
  title: 'Low-Fee MBA Colleges in India Under ₹8.5L (2027)',
  description: 'Explore top low-fee high-ROI MBA colleges in India under ₹8.5 Lakhs: FMS Delhi, JBIMS, SIMSREE, PUMBA & DSE.',
  canonical: `${BASE_URL}/colleges/low-fees-mba`,
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      baseWebSiteSchema,
      baseOrgSchema,
      {
        '@type': 'BreadcrumbList',
        '@id': `${BASE_URL}/colleges/low-fees-mba#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Colleges', 'item': `${BASE_URL}/colleges` },
          { '@type': 'ListItem', 'position': 3, 'name': 'Low-Fee MBA Colleges', 'item': `${BASE_URL}/colleges/low-fees-mba` }
        ]
      }
    ]
  }
}, generateLowFeesMbaBodyHtml(verifiedCollegesPool)));
count++;

// Programmatic: /colleges/low-percentile
writeStaticRoute('/colleges/low-percentile', generatePageHtml({
  title: 'MBA Colleges with Low Percentile (50–75%ile) 2027',
  description: 'Verified MBA & PGDM colleges accepting 50 to 75 percentile in CAT, CMAT & MAT with fees and placement stats.',
  canonical: `${BASE_URL}/colleges/low-percentile`,
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      baseWebSiteSchema,
      baseOrgSchema,
      {
        '@type': 'BreadcrumbList',
        '@id': `${BASE_URL}/colleges/low-percentile#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Colleges', 'item': `${BASE_URL}/colleges` },
          { '@type': 'ListItem', 'position': 3, 'name': 'Low Percentile MBA Colleges', 'item': `${BASE_URL}/colleges/low-percentile` }
        ]
      }
    ]
  }
}, generateLowPercentileMbaBodyHtml(verifiedCollegesPool)));
count++;

// Programmatic Exam Clusters: /colleges/exam/{cat,xat,cmat,mat,snap,nmat,gmat}
for (const cfg of EXAM_CLUSTER_CONFIGS) {
  const examObj = EXAMS_DATA.find(e => e.id === cfg.examId) || null;
  const routePath = `/colleges/exam/${cfg.key}`;
  const canUrl = `${BASE_URL}${routePath}`;
  writeStaticRoute(routePath, generatePageHtml({
    title: cfg.title,
    description: cfg.desc,
    canonical: canUrl,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${canUrl}#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Colleges', 'item': `${BASE_URL}/colleges` },
            { '@type': 'ListItem', 'position': 3, 'name': `Colleges Accepting ${cfg.name}`, 'item': canUrl }
          ]
        }
      ]
    }
  }, generateExamCollegesLandingBodyHtml(cfg, verifiedCollegesPool, examObj)));
  count++;
}

// Comparison Hub: /compare
writeStaticRoute('/compare', generatePageHtml({
  title: 'Compare Top MBA Colleges in India Side-by-Side 2027',
  description: 'Side-by-side MBA college comparisons: IIM A vs IIM B, FMS vs IIM C, XLRI vs SPJIMR, IMT vs IMI & NMIMS vs SIBM.',
  canonical: `${BASE_URL}/compare`,
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      baseWebSiteSchema,
      baseOrgSchema,
      {
        '@type': 'BreadcrumbList',
        '@id': `${BASE_URL}/compare#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Compare Colleges', 'item': `${BASE_URL}/compare` }
        ]
      }
    ]
  }
}, generateCompareHubBodyHtml(COMPARISON_PAIRS, collegesById)));
count++;

// Head-to-Head Comparison Pages: /compare/<slug>
for (const pair of COMPARISON_PAIRS) {
  const colA = collegesById.get(pair.a);
  const colB = collegesById.get(pair.b);
  if (!colA || !colB) continue;
  const routePath = `/compare/${pair.slug}`;
  const canUrl = `${BASE_URL}${routePath}`;
  writeStaticRoute(routePath, generatePageHtml({
    title: `${colA.shortName} vs ${colB.shortName}: Fees & Placements 2027`,
    description: `Compare ${colA.shortName} (${colA.fees}, ${colA.avgSalary}) vs ${colB.shortName} (${colB.fees}, ${colB.avgSalary}) on cutoffs & ROI.`,
    canonical: canUrl,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        baseWebSiteSchema,
        baseOrgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${canUrl}#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Compare', 'item': `${BASE_URL}/compare` },
            { '@type': 'ListItem', 'position': 3, 'name': `${colA.shortName} vs ${colB.shortName}`, 'item': canUrl }
          ]
        }
      ]
    }
  }, generateCollegeComparisonBodyHtml(colA, colB, pair, COMPARISON_PAIRS)));
  count++;
}

// ==========================================
// 8. Generate 404.html (True HTTP 404 with noindex, nofollow)
// ==========================================
const notFoundHtml = template
  .replace(/<title>.*?<\/title>/i, '<title>Page Not Found (404) | FindMyBSchool</title>')
  .replace(/<meta name="description" content=".*?" \/>/i, '<meta name="description" content="Page not found. Explore 600+ verified MBA colleges, fee structures, cutoffs, and percentile calculators on FindMyBSchool." />')
  .replace(/<meta name="robots" content=".*?" \/>/i, '<meta name="robots" content="noindex, nofollow" />')
  .replace(/<link rel="canonical" href=".*?" \/>/i, '')
  .replace(/<meta property="og:image" content=".*?" \/>/i, `<meta property="og:image" content="${DEFAULT_OG_IMAGE}" />`)
  .replace(/<meta name="twitter:image" content=".*?" \/>/i, `<meta name="twitter:image" content="${DEFAULT_OG_IMAGE}" />`)
  .replace(/<div id="app">[\s\S]*?<\/div>\s*<\/body>/i, `
    <div id="app">
      <header style="padding: 20px 24px; border-bottom: 1px solid #E2E8F0; text-align: center; background: #FAFAFE;">
        <a href="/" style="font-weight: 800; font-size: 1.5rem; color: #6B2CF5; text-decoration: none;">FindMyBSchool</a>
        <p style="margin: 4px 0 0; color: #64748B; font-size: 0.95rem;">India’s Verified MBA &amp; PGDM Admissions Portal • Session 2027-29</p>
      </header>
      <main style="max-width: 600px; margin: 60px auto; padding: 0 20px; text-align: center; font-family: system-ui, -apple-system, sans-serif;">
        <div style="font-size: 4rem; font-weight: 900; color: #6B2CF5;">404</div>
        <h1 style="font-size: 1.8rem; font-weight: 800; color: #0F172A; margin-top: 10px;">Page Not Found</h1>
        <p style="color: #64748B; font-size: 1.05rem; line-height: 1.6; margin-top: 14px;">
          The page or college profile you are looking for has been moved, archived, or does not exist.
        </p>
        <div style="margin-top: 28px;">
          <a href="/" style="display: inline-block; padding: 12px 24px; background: #6B2CF5; color: #FFFFFF; font-weight: 700; text-decoration: none; border-radius: 8px;">Return to Homepage</a>
          <a href="/colleges" style="display: inline-block; margin-left: 12px; padding: 12px 24px; background: #F1F5F9; color: #1E293B; font-weight: 600; text-decoration: none; border-radius: 8px;">Search Colleges</a>
        </div>
      </main>
    </div>
  </body>
  `);

fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf-8');
const public404 = path.resolve(rootDir, 'public/404.html');
fs.writeFileSync(public404, notFoundHtml, 'utf-8');

console.log(`✅ Pre-rendered ${count} unique static HTML routes with rich Schema.org (@graph, FAQPage, BreadcrumbList), tables, and AEO FAQs into dist/`);
console.log(`✅ Generated 404.html with noindex, nofollow directives at dist/404.html and public/404.html`);
