import { trackPageView } from './analytics.js';
import {
  isVerifiedCollege,
  normalizeCitySlug,
  getVerifiedCityCounts,
  isHighValueCitySlug,
  clampSeoTitle,
  clampSeoDescription
} from './collegeQuality.js';

const BASE_URL = 'https://findmybschool.com';
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.png`;
const AIU_CITY_SET = new Set(['delhi-ncr', 'pune', 'mumbai', 'bengaluru', 'jaipur', 'kolkata', 'dehradun', 'lucknow', 'indore']);

/**
 * Updates dynamic meta tags, titles, canonicals, Open Graph, Twitter Cards,
 * and Schema.org JSON-LD structured data.
 * Powers SEO, GEO (Generative Engine Optimization), and AEO (Answer Engine Optimization).
 */
export async function updatePageSEO(page = 'home', sub = null, params = null) {
  let meta = {
    title: 'FindMyBSchool — Top MBA & PGDM Colleges, Fees, Cutoffs & Exam Predictors',
    description: 'Find your dream MBA & PGDM business school with FindMyBSchool (findmybschool.com). Compare 600+ verified B-schools, cutoffs, tuition fees, and placements with 0% scrapers.',
    canonical: `${BASE_URL}/`,
    image: DEFAULT_OG_IMAGE,
    ogType: 'website',
    page,
    sub,
    breadcrumbs: [
      { name: 'Home', url: `${BASE_URL}/` }
    ]
  };

  const searchQuery = params?.get('search') || params?.get('q') || '';
  const cityParam = params?.get('city') || '';
  const typeParam = params?.get('type') || '';

  // Determine metadata based on route
  switch (page) {
    case 'home':
      meta.title = 'FindMyBSchool — Top MBA & PGDM Colleges, Fees, Cutoffs & Exam Predictors';
      meta.description = 'Compare 600+ verified MBA & PGDM colleges across India. Audited tuition fees, real CAT/XAT/CMAT cutoffs, placement reports, and percentile score calculators.';
      meta.canonical = `${BASE_URL}/`;
      break;

    case 'colleges': {
      let specificCollege = null;
      const collegeId = params?.get('id') || sub;
      if (collegeId) {
        const { getCollegesData } = await import('../data/collegesLoader.js');
        const colleges = await getCollegesData();
        specificCollege = colleges.find(c => c.id === collegeId || c.slug === collegeId);
      }

      if (specificCollege) {
        const verified = isVerifiedCollege(specificCollege);
        const cutoff = specificCollege.cutoffCAT !== 'N/A' ? `CAT ${specificCollege.cutoffCAT}` : (specificCollege.cutoffXAT !== 'N/A' ? `XAT ${specificCollege.cutoffXAT}` : `CMAT ${specificCollege.cutoffCMAT}`);
        const brand = (specificCollege.shortName || specificCollege.name).trim();
        meta.title = clampSeoTitle(`${brand} MBA Admission 2027: Fees & Cutoff`, 60);

        const cityStr = specificCollege.city ? ` in ${specificCollege.city}` : '';
        meta.description = verified
          ? clampSeoDescription(`Explore ${brand}${cityStr} 2027-29: fees ${specificCollege.fees}, avg CTC ${specificCollege.avgSalary}, ${cutoff} cutoff on FindMyBSchool.`, 155)
          : clampSeoDescription(`Directory profile for ${brand}${cityStr}: program type ${specificCollege.programType}, accepted exams ${specificCollege.examsAccepted?.join(', ') || 'CAT/MAT'}.`, 155);
        meta.canonical = `${BASE_URL}/colleges/${encodeURIComponent(specificCollege.id)}`;
        if (!verified) {
          meta.robots = 'noindex, follow';
        }
        meta.ogType = 'article';
        meta.collegeData = specificCollege;
        const colCitySlug = normalizeCitySlug(specificCollege.city || '');
        const [{ getCollegesData: _g, ..._rest }, { CITY_INFOGRAPHICS_DATA }] = await Promise.all([
          import('../data/collegesLoader.js'),
          import('../data/cityInfographicsData.js')
        ]);
        const allCols = await _g();
        const verifiedCityCounts = getVerifiedCityCounts(allCols);
        const featuredCitySet = new Set(CITY_INFOGRAPHICS_DATA.map(c => normalizeCitySlug(c.cityName)));
        const cityIsIndexable = colCitySlug && isHighValueCitySlug(colCitySlug, verifiedCityCounts, featuredCitySet, AIU_CITY_SET);
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Colleges', url: `${BASE_URL}/colleges` },
          ...(cityIsIndexable ? [{ name: specificCollege.city || 'MBA Colleges', url: `${BASE_URL}/colleges/city/${colCitySlug}` }] : []),
          { name: specificCollege.shortName || specificCollege.name, url: meta.canonical }
        ];
      } else if (searchQuery) {
        meta.title = clampSeoTitle(`Colleges matching "${searchQuery}" | FMBS`, 60);
        meta.description = clampSeoDescription(`Search results for "${searchQuery}" across verified business schools in India. Compare tuition fees, entrance exams, and placement packages.`, 155);
        meta.canonical = `${BASE_URL}/colleges`;
        meta.robots = 'noindex, follow';
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Colleges', url: `${BASE_URL}/colleges` },
          { name: `Search: ${searchQuery}`, url: `${BASE_URL}/colleges?search=${encodeURIComponent(searchQuery)}` }
        ];
      } else if (cityParam) {
        const [{ getCollegesData }, { CITY_INFOGRAPHICS_DATA }] = await Promise.all([
          import('../data/collegesLoader.js'),
          import('../data/cityInfographicsData.js')
        ]);
        const allCols = await getCollegesData();
        const verifiedCityCounts = getVerifiedCityCounts(allCols);
        const featuredCitySet = new Set(CITY_INFOGRAPHICS_DATA.map(c => normalizeCitySlug(c.cityName)));
        const normCityParam = normalizeCitySlug(cityParam);
        const isHighValCity = isHighValueCitySlug(normCityParam, verifiedCityCounts, featuredCitySet, AIU_CITY_SET);
        meta.title = clampSeoTitle(`Top MBA Colleges in ${cityParam}: Fees & Cutoffs 2027`, 60);
        meta.description = clampSeoDescription(`Explore top MBA & PGDM colleges in ${cityParam} for 2027-29. Compare audited fees, average CTC, and entrance cutoffs on FindMyBSchool.`, 155);
        meta.canonical = `${BASE_URL}/colleges/city/${normCityParam}`;
        if (!isHighValCity) {
          meta.robots = 'noindex, follow';
        }
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Colleges', url: `${BASE_URL}/colleges` },
          { name: cityParam, url: meta.canonical }
        ];
      } else if (typeParam) {
        const typeName = typeParam.toUpperCase();
        meta.title = `Top ${typeName} Colleges in India: Fees & Cutoffs | FMBS`;
        meta.description = `Find the best ${typeName} colleges in India for 2027-29. Compare university MBA vs autonomous PGDM institutes, audited fees, and placements.`;
        meta.canonical = `${BASE_URL}/colleges/${encodeURIComponent(typeParam.toLowerCase())}`;
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Colleges', url: `${BASE_URL}/colleges` },
          { name: typeName, url: meta.canonical }
        ];
      } else {
        meta.title = 'Explore 600+ Top MBA & PGDM Colleges in India | FMBS';
        meta.description = 'Filter and compare 600+ top Indian business schools for 2027-29 admission by fees, NIRF rank, average CTC packages, CAT/XAT cutoffs, and city locations.';
        meta.canonical = `${BASE_URL}/colleges`;
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Colleges', url: meta.canonical }
        ];
      }
      break;
    }

    case 'exams': {
      let specificExam = null;
      const examId = params?.get('exam') || sub;
      if (examId) {
        const { EXAMS_DATA } = await import('../data/examsData.js');
        specificExam = EXAMS_DATA.find(e => e.id === examId || e.name.toLowerCase() === examId.toLowerCase());
      }

      if (specificExam) {
        meta.title = `${specificExam.name} 2026-27: Dates, Syllabus & Cutoffs | FMBS`;
        let examDesc = `Guide for ${specificExam.name} 2026-27 (${specificExam.fullName}) by ${specificExam.conductingBody}. Exam date: ${specificExam.examDate}. Syllabus & cutoffs.`;
        if (examDesc.length > 158) {
          examDesc = `Guide for ${specificExam.name} 2026-27 by ${specificExam.conductingBody}. Exam date: ${specificExam.examDate}. Syllabus, fees & cutoffs on FMBS.`;
        }
        if (examDesc.length > 158) {
          examDesc = examDesc.slice(0, 155).trim() + '...';
        }
        meta.description = examDesc;
        meta.canonical = `${BASE_URL}/exams/${encodeURIComponent(specificExam.id)}`;
        meta.examData = specificExam;
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Exams', url: `${BASE_URL}/exams` },
          { name: specificExam.name, url: meta.canonical }
        ];
      } else {
        meta.title = 'Top MBA Entrance Exams 2026-27: Dates & Syllabus | FMBS';
        meta.description = 'Compare syllabus, eligibility, exam patterns, and registration deadlines for CAT, XAT, SNAP, NMAT, CMAT, MAH-CET, and CUET-PG on FindMyBSchool.';
        meta.canonical = `${BASE_URL}/exams`;
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Exams', url: meta.canonical }
        ];
      }
      break;
    }

    case 'tools': {
      const toolSub = sub || params?.get('sub') || 'cat';
      if (toolSub === 'cat') {
        meta.title = 'CAT Score Calculator 2026 & Percentile Predictor';
        meta.description = 'Calculate CAT 2026 raw score from your response sheet URL (+3/-1). Predict scaled score, slot normalization, percentile & IIM calls on FindMyBSchool.';
        meta.canonical = `${BASE_URL}/tools/cat-college-predictor`;
        meta.keywords = 'CAT score calculator, CAT score calculator 2026, CAT percentile calculator, CAT college predictor, CAT response sheet calculator, CAT answer key score calculator, CAT marks vs percentile, calculate CAT score from response sheet, IIM call predictor 2026';
        meta.toolSub = 'cat';
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Calculators & Tools', url: `${BASE_URL}/tools/cat-college-predictor` },
          { name: 'CAT Score Calculator 2026', url: meta.canonical }
        ];
      } else if (toolSub === 'xat') {
        meta.title = 'XAT Percentile Calculator 2027 & Score Predictor | FMBS';
        meta.description = 'Free XAT 2027 Score & Percentile Calculator from response sheet URL (digialm). Audits +1/-0.25/-0.10 skip penalty & predicts XLRI BM/HRM calls.';
        meta.canonical = `${BASE_URL}/tools/xat-percentile-calculator`;
        meta.keywords = 'XAT percentile calculator, XAT score calculator 2027, XAT response sheet calculator, XAT marks vs percentile 2027, XLRI cutoff predictor, XAT unattempted question penalty, XAT 2027 score calculator, cdn.digialm.com XAT response sheet, XLRI BM HRM cutoff';
        meta.toolSub = 'xat';
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Calculators & Tools', url: `${BASE_URL}/tools/cat-college-predictor` },
          { name: 'XAT Percentile Calculator 2027', url: meta.canonical }
        ];
      } else if (toolSub === 'cmat') {
        meta.title = 'CMAT 2027 Score Calculator: Percentile Predictor | FMBS';
        meta.description = 'Calculate your CMAT 2027 score out of 400 (+4/-1) from NTA response sheet URL, HTML, or manual counts. Check JBIMS, SIMSREE & GIM cutoffs.';
        meta.canonical = `${BASE_URL}/tools/cmat-percentile-calculator`;
        meta.toolSub = 'cmat';
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Calculators & Tools', url: `${BASE_URL}/tools/cat-college-predictor` },
          { name: 'CMAT 2027 Calculator', url: meta.canonical }
        ];
      } else if (toolSub === 'snap') {
        meta.title = 'SNAP 2026 Score Calculator & SIBM Percentile Predictor | FMBS';
        meta.description = 'Calculate your SNAP 60-mark score (+1/-0.25). Predict SIBM Pune, SCMHRD, and SIIB interview call cutoffs with instant percentile converter.';
        meta.canonical = `${BASE_URL}/tools/snap-score-calculator`;
        meta.toolSub = 'snap';
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Calculators & Tools', url: `${BASE_URL}/tools/cat-college-predictor` },
          { name: 'SNAP Score Calculator', url: meta.canonical }
        ];
      } else if (toolSub === 'nmat') {
        meta.title = 'NMAT Score to Percentile Calculator & NMIMS Predictor | FMBS';
        meta.description = 'Predict your NMAT by GMAC scaled score & percentile out of 360 marks. Check eligibility for NMIMS Mumbai Core (235+ score) and top B-schools.';
        meta.canonical = `${BASE_URL}/tools/nmat-score-predictor`;
        meta.toolSub = 'nmat';
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Calculators & Tools', url: `${BASE_URL}/tools/cat-college-predictor` },
          { name: 'NMAT Score Predictor', url: meta.canonical }
        ];
      } else {
        meta.title = 'MBA Score Calculators & Percentile Predictors | FMBS';
        meta.description = 'Free, accurate MBA percentile predictors and response sheet score calculators for CAT, XAT, SNAP, NMAT, and CMAT. Check your normalized scores instantly on FindMyBSchool.';
        meta.canonical = `${BASE_URL}/tools/cat-college-predictor`;
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Calculators & Tools', url: meta.canonical }
        ];
      }
      break;
    }

    case 'programs': {
      const progSub = sub || params?.get('sub');
      if (progSub === 'compare') {
        meta.title = 'MBA vs PGDM Comparison: Key Differences, AICTE & ROI | FMBS';
        meta.description = 'Understand the crucial differences between University MBA degrees and Autonomous PGDM diplomas. Compare AICTE accreditation, fees, and corporate ROI.';
        meta.canonical = `${BASE_URL}/programs/compare`;
      } else if (progSub === 'mba') {
        meta.title = 'Top University MBA Degrees in India: Fees & Placements | FMBS';
        meta.description = 'Guide to University MBA degrees in India (FMS Delhi, JBIMS, PUMBA). Compare UGC affiliations, semester syllabus, tuition fees, and corporate hiring trends.';
        meta.canonical = `${BASE_URL}/programs/mba`;
      } else if (progSub === 'pgdm') {
        meta.title = 'Top AICTE PGDM Programs in India: Colleges, Fees & ROI | FMBS';
        meta.description = 'Explore premier AICTE-approved PGDM programs (XLRI, SPJIMR, MDI, IMT). Industry-aligned curriculum, corporate internships, and executive compensation.';
        meta.canonical = `${BASE_URL}/programs/pgdm`;
      } else if (progSub === 'specializations') {
        meta.title = 'Top MBA Specializations 2027-29: Scope, Salary & Career | FMBS';
        meta.description = 'Compare high-paying MBA specializations: Finance, Marketing, Business Analytics, Strategy, Operations, and HR. Average salaries and top hiring sectors.';
        meta.canonical = `${BASE_URL}/programs/specializations`;
      } else if (progSub === 'online-executive-mba') {
        meta.title = 'Online & Executive MBA in India 2027: UGC-DEB & ROI';
        meta.description = 'Compare UGC-DEB Online MBA, Distance MBA, and 1-Year Executive MBA programs in India for 2027. Check fees, validity & career ROI.';
        meta.canonical = `${BASE_URL}/programs/online-executive-mba`;
      } else if (progSub === 'roi') {
        meta.title = 'Top High-ROI MBA Colleges in India: Low Fees & Top CTC | FMBS';
        meta.description = 'Calculate MBA Return on Investment. Discover high-ROI colleges like FMS Delhi, JBIMS, and TISS offering top placement packages at nominal tuition fees.';
        meta.canonical = `${BASE_URL}/programs/roi`;
      } else {
        meta.title = 'MBA vs PGDM Guide 2027: Differences, Fees & Placement ROI | FMBS';
        meta.description = 'Understand crucial differences between University MBA degrees and Autonomous PGDM diplomas. Compare AICTE accreditation, syllabus, and corporate ROI.';
        meta.canonical = `${BASE_URL}/programs`;
      }

      meta.breadcrumbs = [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Programs & Comparison', url: `${BASE_URL}/programs` }
      ];
      if (progSub && progSub !== 'all') {
        meta.breadcrumbs.push({ name: progSub.toUpperCase(), url: meta.canonical });
      }
      break;
    }

    case 'blog': {
      let specificBlog = null;
      const blogId = sub || params?.get('id') || params?.get('sub');
      if (blogId) {
        const { BLOGS_DATA } = await import('../data/blogsData.js');
        specificBlog = BLOGS_DATA.find(b => b.id === blogId);
      }

      if (specificBlog) {
        const cleanBlogTitle = (specificBlog.title || '').trim();
        let bTitle = cleanBlogTitle;
        if (bTitle.length > 68) {
          const colonIdx = bTitle.indexOf(':');
          if (colonIdx > 20 && colonIdx <= 65) {
            bTitle = bTitle.slice(0, colonIdx);
          } else {
            bTitle = bTitle.slice(0, 65).trim();
          }
        } else if (bTitle.length <= 54) {
          bTitle = `${bTitle} | FMBS`;
        }
        meta.title = bTitle;

        let blogDesc = specificBlog.summary || specificBlog.excerpt || specificBlog.description || 'Actionable MBA admissions insights, interview secrets, and CAT percentile strategies.';
        if (blogDesc.length > 158) {
          const truncated = blogDesc.slice(0, 155);
          const lastSpace = truncated.lastIndexOf(' ');
          blogDesc = (lastSpace > 120 ? truncated.slice(0, lastSpace) : truncated).trim() + '...';
        }
        meta.description = blogDesc;
        meta.canonical = `${BASE_URL}/blog/${encodeURIComponent(specificBlog.id)}`;
        meta.ogType = 'article';
        meta.blogData = specificBlog;
        if (specificBlog.tags && specificBlog.tags.length > 0) {
          meta.keywords = specificBlog.tags.join(', ');
        } else if (specificBlog.primaryKeyword) {
          meta.keywords = specificBlog.primaryKeyword;
        }
        if (specificBlog.image || specificBlog.coverImage) {
          meta.image = specificBlog.image || specificBlog.coverImage;
        }
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Blog', url: `${BASE_URL}/blog` },
          { name: specificBlog.title, url: meta.canonical }
        ];
      } else {
        meta.title = 'MBA Admissions Strategy Blog & Guides | FindMyBSchool';
        meta.description = 'Read expert editorial guides on CAT preparation, GD-PI interview secrets, MBA vs PGDM analysis, and top B-school placement insights on FindMyBSchool.';
        meta.canonical = `${BASE_URL}/blog`;
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Blog', url: meta.canonical }
        ];
      }
      break;
    }

    case 'contact':
      meta.title = 'Free MBA Admission Counseling & Mentorship | FindMyBSchool';
      meta.description = 'Book a 1-on-1 profile evaluation with senior MBA admission mentors. Get personalized B-school shortlists according to your budget, city, and exam scores.';
      meta.canonical = `${BASE_URL}/contact`;
      meta.breadcrumbs = [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Contact & Counseling', url: meta.canonical }
      ];
      break;

    case 'ai-chat':
      meta.title = 'AdmitIQ AI Assistant: MBA Profile Evaluator | FMBS';
      meta.description = 'Chat with AdmitIQ, India’s specialized AI MBA admissions assistant. Get immediate answers on college cutoffs, fee structures, and profile shortlist chances.';
      meta.canonical = `${BASE_URL}/ai-chat`;
      meta.robots = 'noindex, follow';
      meta.breadcrumbs = [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'AdmitIQ AI Assistant', url: meta.canonical }
      ];
      break;

    case 'mock-test': {
      let specificTest = null;
      if (sub) {
        const { MOCK_TESTS, getMockTestById } = await import('../data/mockTestsData.js');
        specificTest = getMockTestById(sub) || MOCK_TESTS.find(t => t.id === sub || t.slug === sub || (t.aliases && t.aliases.includes(sub)));
      }

      if (specificTest) {
        if (specificTest.id === 'dec-mat-mock-test-free' || sub === 'dec-mat-mock-test-free' || sub === 'mat' || sub === 'mat-2026' || sub === 'dec-mat') {
          meta.title = 'Dec MAT Mock Test Free 2026 (Official Pattern CBT) | FMBS';
          meta.description = 'Attempt 100% Free Dec MAT 2026 Mock Test with official AIMA 5-section CBT pattern, real timers, 800 composite scaled score & top 600+ B-school cutoff predictor.';
          meta.canonical = `${BASE_URL}/mock-test/dec-mat-mock-test-free`;
          meta.mockTestData = specificTest;
          meta.breadcrumbs = [
            { name: 'Home', url: `${BASE_URL}/` },
            { name: 'Free Mock Tests', url: `${BASE_URL}/mock-test` },
            { name: 'Dec MAT Mock Test Free', url: meta.canonical }
          ];
        } else {
          const shortT = specificTest.title.length > 42 ? specificTest.title.replace(/\s*\([^)]*\)/, '') : specificTest.title;
          meta.title = `${shortT} Free CBT Mock Test | FMBS`.slice(0, 68);
          meta.description = `Take free ${shortT} (${specificTest.totalQuestions} Qs, ${specificTest.fullDurationMinutes} mins) with real TCS iON CBT interface & instant score percentiles on FMBS.`;
          meta.canonical = `${BASE_URL}/mock-test/${encodeURIComponent(specificTest.id)}`;
          meta.mockTestData = specificTest;
          meta.breadcrumbs = [
            { name: 'Home', url: `${BASE_URL}/` },
            { name: 'Free Mock Tests', url: `${BASE_URL}/mock-test` },
            { name: specificTest.shortTitle || specificTest.title, url: meta.canonical }
          ];
        }
      } else {
        meta.title = 'Free MBA Mock Tests 2026-27: CAT, XAT, MAT & SNAP | FMBS';
        meta.description = 'Attempt 100% Free All-India MBA Mock Tests for CAT, XAT, Dec MAT, SNAP, NMAT & CMAT with TCS iON simulated interface, on-screen calculator, and instant score reports on FMBS.';
        meta.canonical = `${BASE_URL}/mock-test`;
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Free Mock Tests', url: meta.canonical }
        ];
      }
      break;
    }

    case 'scholarships': {
      let specificScholarship = null;
      if (sub) {
        const { SCHOLARSHIPS_DATA } = await import('../data/scholarshipsData.js');
        specificScholarship = SCHOLARSHIPS_DATA.find(s => s.id === sub || s.slug === sub);
      }

      if (specificScholarship) {
        meta.title = `${specificScholarship.title}: Grants up to ${specificScholarship.amount} | FMBS`;
        meta.description = `Apply for ${specificScholarship.title} by ${specificScholarship.provider}. Grant: ${specificScholarship.amount}. Eligibility: ${specificScholarship.eligibilitySummary ? specificScholarship.eligibilitySummary.slice(0, 65) : 'Merit criteria'}. Free guide on FindMyBSchool.`;
        meta.canonical = `${BASE_URL}/scholarships/${encodeURIComponent(specificScholarship.id)}`;
        meta.scholarshipData = specificScholarship;
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Live MBA Scholarships', url: `${BASE_URL}/scholarships` },
          { name: specificScholarship.title, url: meta.canonical }
        ];
      } else {
        meta.title = 'Live MBA Scholarships 2027-29: Grants up to ₹25 Lakhs | FMBS';
        meta.description = 'Find & apply for 14+ live MBA scholarships for Session 2027-29. Need-based, corporate, government NSP, and IIM tuition fee waivers up to 100% on FindMyBSchool.';
        meta.canonical = `${BASE_URL}/scholarships`;
        meta.breadcrumbs = [
          { name: 'Home', url: `${BASE_URL}/` },
          { name: 'Live MBA Scholarships', url: meta.canonical }
        ];
      }
      break;
    }

    case 'aiu-approved-campuses': {
      const cityKey = sub ? sub.toLowerCase() : 'all';
      const cityTitles = {
        'all': 'AIU Approved MBA Campuses in India (2027-29) | FMBS',
        'pan-india': 'All 121 AIU Approved MBA Colleges in India | FMBS',
        'delhi-ncr': 'AIU Approved MBA Colleges in Delhi NCR (2027-29) | FMBS',
        'pune': 'AIU Approved MBA Colleges in Pune: Fees & Placements | FMBS',
        'mumbai': 'AIU Approved MBA Colleges in Mumbai & Navi Mumbai | FMBS',
        'bangalore': 'AIU Approved MBA Colleges in Bangalore: Fees & Cutoff | FMBS',
        'jaipur': 'AIU Approved MBA Colleges in Jaipur: Fees & Cutoffs | FMBS',
        'kolkata': 'AIU Approved MBA Colleges in Kolkata: Fees & Placements | FMBS',
        'dehradun': 'AIU Approved MBA Colleges in Dehradun: Fees & Ranking | FMBS',
        'lucknow': 'AIU Approved MBA Colleges in Lucknow: Fees & Cutoffs | FMBS',
        'indore': 'AIU Approved MBA Colleges in Indore: Fees & Placements | FMBS'
      };

      const cityDescs = {
        'all': 'Explore verified business schools with official Association of Indian Universities (AIU) equivalence across Delhi NCR, Pune, Mumbai, Bangalore and Pan-India.',
        'pan-india': 'Explore all 121 institutions holding official Association of Indian Universities (AIU) MBA Equivalence across India, verified from the AIU Gazette.',
        'delhi-ncr': 'Compare 35 AIU-approved PGDM & 100+ MBA colleges in Delhi NCR (Noida, Gurgaon). Audited tuition fees, CAT/XAT cutoffs, and recent placement packages.',
        'pune': 'Explore 14 AIU-equivalent management institutes and 50+ colleges in Pune. Compare SIBM, Balaji, NIA, NIBM, fees, entrance cutoffs, and campus placements.',
        'mumbai': 'Find verified AIU-approved business schools and top colleges in Mumbai and Navi Mumbai. Audited 2-year fees, cutoff percentiles, and placement statistics.',
        'bangalore': 'Top AIU approved PGDM institutes and MBA colleges in Bangalore. Tech, analytics, and consulting placement data, audited tuition fees, and admission criteria.',
        'jaipur': 'AIU approved management colleges in Jaipur, Rajasthan. Compare Jaipuria Jaipur, IIHMR, IRM, audited fees, and pooled placement reports on FindMyBSchool.',
        'kolkata': 'Best AIU approved PGDM institutes and leading MBA colleges in Kolkata. Audited fees, cutoffs, and average salary packages across West Bengal.',
        'dehradun': 'Top business schools in Dehradun conferring statutory UGC MBA degrees. Compare UPES, Graphic Era, DIT, residential campus fees, and placements.',
        'lucknow': 'Explore top AIU approved management colleges in Lucknow. IIM Lucknow, Jaipuria Lucknow, university MBA fees, and placement reports.',
        'indore': 'Verified AIU approved MBA & PGDM colleges in Indore. Compare IIM Indore, Jaipuria Indore, cutoffs, and placement packages on FindMyBSchool.'
      };

      meta.title = cityTitles[cityKey] || cityTitles['all'];
      meta.description = cityDescs[cityKey] || cityDescs['all'];
      meta.canonical = sub && sub !== 'all' ? `${BASE_URL}/aiu-approved-campuses/${encodeURIComponent(sub)}` : `${BASE_URL}/aiu-approved-campuses`;
      meta.breadcrumbs = [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'AIU Approved Campuses', url: `${BASE_URL}/aiu-approved-campuses` }
      ];
      if (sub && sub !== 'all') {
        meta.breadcrumbs.push({ name: (cityTitles[cityKey] || sub.toUpperCase()).split(' (')[0], url: meta.canonical });
      }
      break;
    }

    case 'terms':
      meta.title = 'Terms and Conditions — User Agreement & Disclaimers | FindMyBSchool';
      meta.description = 'Official Terms and Conditions for using FindMyBSchool.com services, calculators, college comparisons, and admission guidance portals.';
      meta.canonical = `${BASE_URL}/terms`;
      meta.breadcrumbs = [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Terms and Conditions', url: meta.canonical }
      ];
      break;

    case 'privacy':
      meta.title = 'Privacy Policy — Student Data Protection & DPDP Compliance | FindMyBSchool';
      meta.description = 'FindMyBSchool Privacy Policy compliant with India DPDP Act 2023 and GDPR. Understand how your academic profile and contact data are securely protected.';
      meta.canonical = `${BASE_URL}/privacy`;
      meta.breadcrumbs = [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Privacy Policy', url: meta.canonical }
      ];
      break;

    case 'static-hub': {
      const existingTitle = document.title;
      const existingDesc = document.querySelector('meta[name="description"]')?.getAttribute('content');
      const existingCanon = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
      meta.title = existingTitle || meta.title;
      meta.description = existingDesc || meta.description;
      meta.canonical = existingCanon || `${BASE_URL}${sub || window.location.pathname}`;
      meta.breadcrumbs = [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: meta.title, url: meta.canonical }
      ];
      break;
    }

    case '404':
      meta.title = 'Page Not Found (404) | FindMyBSchool';
      meta.description = 'Page not found. Explore 600+ verified MBA colleges, fee structures, cutoffs, and percentile calculators on FindMyBSchool.';
      meta.canonical = null;
      meta.robots = 'noindex, nofollow';
      meta.breadcrumbs = [
        { name: 'Home', url: `${BASE_URL}/` },
        { name: 'Page Not Found', url: `${BASE_URL}/404` }
      ];
      break;
  }

  // Enforce strict SERP length limits globally (title <= 60, description <= 155)
  meta.title = clampSeoTitle(meta.title, 60);
  meta.description = clampSeoDescription(meta.description, 155);

  // 1. Apply DOM Title
  document.title = meta.title;

  // 2. Helper to set or create meta tags
  const setMeta = (nameAttr, nameVal, content) => {
    let el = document.querySelector(`meta[${nameAttr}="${nameVal}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(nameAttr, nameVal);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('name', 'title', meta.title);
  setMeta('name', 'description', meta.description);
  if (meta.keywords) {
    setMeta('name', 'keywords', meta.keywords);
  }
  const robotsDirective = meta.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';
  setMeta('name', 'robots', robotsDirective);

  // Geo Tags (only on home, contact, or Delhi routes — avoid false New Delhi tags on other cities/colleges)
  const isDelhiRoute = page === 'home' || page === 'contact' || (meta.canonical && meta.canonical.includes('delhi'));
  if (isDelhiRoute) {
    setMeta('name', 'geo.region', 'IN-DL');
    setMeta('name', 'geo.placename', 'New Delhi, India');
    setMeta('name', 'geo.position', '28.6139;77.2090');
    setMeta('name', 'ICBM', '28.6139, 77.2090');
  } else {
    ['geo.region', 'geo.placename', 'geo.position', 'ICBM'].forEach(g => {
      document.querySelector(`meta[name="${g}"]`)?.remove();
    });
  }

  // Open Graph
  const shareImage = meta.image || DEFAULT_OG_IMAGE;
  setMeta('property', 'og:title', meta.title);
  setMeta('property', 'og:description', meta.description);
  if (meta.canonical) {
    setMeta('property', 'og:url', meta.canonical);
  }
  setMeta('property', 'og:type', meta.ogType || 'website');
  setMeta('property', 'og:site_name', 'FindMyBSchool');
  setMeta('property', 'og:image', shareImage);
  setMeta('property', 'og:image:width', '1200');
  setMeta('property', 'og:image:height', '630');
  setMeta('property', 'og:image:alt', meta.title);
  setMeta('property', 'og:locale', 'en_IN');

  // Twitter Cards
  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:site', '@findmybschool');
  setMeta('name', 'twitter:creator', '@findmybschool');
  setMeta('name', 'twitter:title', meta.title);
  setMeta('name', 'twitter:description', meta.description);
  if (meta.canonical) {
    setMeta('name', 'twitter:url', meta.canonical);
  }
  setMeta('name', 'twitter:image', shareImage);

  // Canonical Link (Only for valid canonical pages; removed on 404 to avoid soft-404 canonical errors)
  let canonicalEl = document.querySelector('link[rel="canonical"]');
  if (meta.canonical) {
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', meta.canonical);
  } else if (canonicalEl) {
    canonicalEl.remove();
  }

  // 3. Inject / Update Schema.org JSON-LD Structured Data
  updateSchemaLD(meta);

  // 4. Report Virtual Page View to Google Analytics (GA4)
  trackPageView(window.location.pathname + window.location.search, meta.title);
}

/**
 * Updates comprehensive Schema.org JSON-LD structured data for SEO, GEO, and AEO.
 */
function updateSchemaLD(meta) {
  let scriptEl = document.getElementById('schemaStructuredData') || document.querySelector('script[type="application/ld+json"]');
  if (scriptEl) {
    scriptEl.id = 'schemaStructuredData';
  } else {
    scriptEl = document.createElement('script');
    scriptEl.id = 'schemaStructuredData';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }

  // Remove duplicate schema tags
  const allJsonLdScripts = document.querySelectorAll('script[type="application/ld+json"]');
  allJsonLdScripts.forEach(el => {
    if (el !== scriptEl) {
      el.remove();
    }
  });

  const graph = [];

  // 1. WebSite Schema with Google Sitelinks SearchBox (Public Search)
  graph.push({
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
  });

  // 2. Organization / EducationalOrganization Schema
  graph.push({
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
      },
      {
        '@type': 'ContactPoint',
        'contactType': 'student counseling helpdesk',
        'telephone': '+91-8800126446',
        'email': 'admission@findmybschool.com',
        'availableLanguage': ['English', 'Hindi']
      }
    ],
    'sameAs': [
      'https://www.linkedin.com/company/findmybschool',
      'https://www.youtube.com/@findmybschool',
      'https://www.instagram.com/findmybschool'
    ]
  });

  // 3. BreadcrumbList Schema
  if (meta.breadcrumbs && meta.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${meta.canonical}#breadcrumb`,
      'itemListElement': meta.breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'name': b.name,
        'item': b.url
      }))
    });
  }

  // 4. Specific College Schema & AEO FAQs
  if (meta.collegeData) {
    const col = meta.collegeData;
    const collegeSchema = {
      '@type': 'CollegeOrUniversity',
      '@id': `${meta.canonical}#college`,
      'name': col.name,
      'alternateName': [col.shortName, col.name],
      'url': meta.canonical,
      'logo': `${BASE_URL}/favicon.svg`,
      'description': `${col.name} (${col.shortName}) is a premier management institute in ${col.location} offering ${col.programType}. Total 2-year fees: ${col.fees}, Average placement CTC: ${col.avgSalary}, Cutoff: ${col.cutoffCAT !== 'N/A' ? 'CAT ' + col.cutoffCAT : (col.cutoffXAT !== 'N/A' ? 'XAT ' + col.cutoffXAT : 'CMAT ' + col.cutoffCMAT)}.`,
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
    };

    if (col.officialWebsite) {
      collegeSchema.sameAs = [col.officialWebsite];
    }

    if (col.courses && col.courses.length > 0) {
      collegeSchema.hasOfferCatalog = {
        '@type': 'OfferCatalog',
        'name': `${col.shortName} MBA & Management Programs`,
        'itemListElement': col.courses.map(course => ({
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Course',
            'name': course.name,
            'description': `${course.name} at ${col.shortName}. Duration: ${course.duration}, Intake: ${course.seats} seats.`,
            'provider': {
              '@type': 'CollegeOrUniversity',
              'name': col.name
            }
          },
          'price': course.fee?.replace(/[^0-9.]/g, '') ? course.fee : col.fees,
          'priceCurrency': 'INR',
          'category': 'TuitionFees'
        }))
      };
    }
    graph.push(collegeSchema);

    // Speakable Specification for Voice Search (Google Assistant, Siri)
    graph.push({
      '@type': 'WebPage',
      '@id': `${meta.canonical}#webpage`,
      'url': meta.canonical,
      'name': meta.title,
      'speakable': {
        '@type': 'SpeakableSpecification',
        'cssSelector': ['.college-main-h1', '.aeo-factsheet-grid', '.section-text-para']
      }
    });

    // College Specific FAQ Schema
    graph.push({
      '@type': 'FAQPage',
      '@id': `${meta.canonical}#faq`,
      'mainEntity': [
        {
          '@type': 'Question',
          'name': `What are the total fees for MBA/PGDM at ${col.name}?`,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': `The audited 2-year total tuition and academic fees for the flagship management program at ${col.name} (${col.shortName}) is ${col.fees}. Living, hostel, and mess expenses may vary depending on student accommodation choices.`
          }
        },
        {
          '@type': 'Question',
          'name': `What is the entrance exam cutoff for admission to ${col.name}?`,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': `For general category candidates, the expected minimum cutoff for ${col.name} is ${col.cutoffCAT !== 'N/A' ? 'CAT ' + col.cutoffCAT : (col.cutoffXAT !== 'N/A' ? 'XAT ' + col.cutoffXAT : 'CMAT ' + col.cutoffCMAT)}. Reserved category candidates (NC-OBC, SC, ST, EWS) receive relaxed cutoff percentiles as per institutional norms.`
          }
        },
        {
          '@type': 'Question',
          'name': `What is the average and highest placement package at ${col.name}?`,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': `In the latest audited placement report, ${col.name} recorded an average CTC package of ${col.avgSalary} and a highest domestic CTC of ${col.highestSalary}. Median salary stood at ${col.medianSalary || col.avgSalary}.`
          }
        },
        {
          '@type': 'Question',
          'name': `Which entrance exams are accepted by ${col.name}?`,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': `${col.name} accepts scores from ${col.examsAccepted.join(', ')} for shortlisting candidates for the Personal Interview (PI) and Written Ability Test (WAT) admission rounds.`
          }
        },
        {
          '@type': 'Question',
          'name': `Can I get an education loan without collateral for ${col.name}?`,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': `Yes. Students admitted to ${col.name} are eligible for 100% collateral-free education loans up to ₹30-40 Lakhs under premier student loan schemes including the SBI Scholar Scheme, Axis Bank Education Loan, and HDFC Credila with zero margin money and expedited approvals.`
          }
        }
      ]
    });
  } else if (meta.toolSub === 'cat') {
    // 5. CAT College Predictor Tool
    graph.push({
      '@type': 'WebApplication',
      '@id': `${BASE_URL}/tools/cat-college-predictor#app`,
      'name': 'CAT Score Calculator 2026 & Percentile Predictor',
      'alternateName': [
        'CAT Score Calculator',
        'CAT 2026 Score Calculator',
        'CAT Percentile Calculator',
        'CAT Response Sheet Calculator',
        'CAT College Predictor'
      ],
      'url': `${BASE_URL}/tools/cat-college-predictor`,
      'applicationCategory': 'EducationalApplication',
      'applicationSubCategory': 'Score Calculator & Call Predictor',
      'operatingSystem': 'All (Web Browser, iOS, Android, macOS, Windows)',
      'browserRequirements': 'Requires modern web browser with HTML5 and JavaScript enabled',
      'description': 'Free CAT Score Calculator 2026 & Percentile Predictor. Calculate your slot 1, 2, 3 raw and scaled score from your official response sheet (cdn.digialm.com) with +3/-1 marking and predict 21 IIM calls.',
      'offers': {
        '@type': 'Offer',
        'price': '0',
        'priceCurrency': 'INR',
        'availability': 'https://schema.org/InStock'
      },
      'potentialAction': {
        '@type': 'CalculateAction',
        'target': `${BASE_URL}/tools/cat-college-predictor`,
        'query-input': 'required name=response_sheet_url'
      },
      'featureList': [
        'Automated Digialm candidate response sheet URL scanning (cdn.digialm.com)',
        'CAT 2026 Answer Key & Raw Score Calculator with +3 / -1 / 0 Marking Scheme',
        'Equipercentile slot normalization across Slot 1, Slot 2, and Slot 3',
        'Sectional raw to scaled score conversion for VARC (72M), DILR (60M), QA (66M)',
        'Estimated All-India percentile calculation based on ~2.9 lakh test-takers',
        'Interview call probability prediction for 21 IIMs and 50+ premier MBA/PGDM colleges',
        'Category-wise cutoff matching across General, NC-OBC, EWS, SC, ST, PwD',
        'Academic Profile & Diversity Composite Score Evaluator (10th, 12th, Grad, Gender, Work Ex)'
      ],
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': '4.9',
        'ratingCount': '1280',
        'reviewCount': '1280',
        'bestRating': '5',
        'worstRating': '1'
      }
    });

    graph.push({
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
          'text': 'Paste your Digialm link for automated 66-question parsing, paste raw HTML source code, or input your sectional attempts manually.',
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
    });

    graph.push({
      '@type': 'FAQPage',
      '@id': `${BASE_URL}/tools/cat-college-predictor#faq`,
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Which is the best free CAT score calculator from response sheet?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'The FindMyBSchool CAT Score Calculator is widely regarded as the most accurate free evaluation tool. It enables direct scanning of your official candidate response sheet link hosted on cdn.digialm.com via iimcat.ac.in, audits all 66 questions in under two seconds using the official +3 / -1 / 0 marking scheme, executes equipercentile normalization across Slots 1, 2, and 3, and forecasts interview call probabilities for 21 IIMs and 50+ premier B-schools without mandatory registration.'
          }
        },
        {
          '@type': 'Question',
          'name': 'What is the official formula to calculate CAT 2026 raw score?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'The official CAT raw score formula across all 66 questions is: Raw Score = (3 × Correct MCQs) + (3 × Correct Non-MCQs/TITA) − (1 × Incorrect MCQs) − (0 × Incorrect Non-MCQs). Unattempted questions carry zero penalty. The maximum achievable raw score is 198 marks across VARC (72 marks), DILR (60 marks), and QA (66 marks).'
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
            'text': 'Your Raw Score is the direct marks (+3/-1/0) earned out of 198. The Scaled Score is mathematically adjusted through equipercentile equating to account for slight difficulty variations among Slot 1, Slot 2, and Slot 3. Your Percentile indicates the percentage of total candidates nationwide who scored equal to or lower than your scaled score.'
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
            'text': 'Based on historical 66-question test administrations (~2.9 lakh candidates), an overall raw score of 82 to 94 marks out of 198 (~42%–48% aggregate marks) typically scales to the 99.0+ percentile. An estimated 60 to 74 marks corresponds to ~95 percentile, and 48 to 59 marks corresponds to ~90 percentile, depending on slot difficulty.'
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
    });
  } else if (meta.toolSub === 'xat') {
    graph.push({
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
    });
    graph.push({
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
    });
    graph.push({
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
    });
    graph.push({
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
    });
  } else if (meta.toolSub === 'cmat') {
    graph.push({
      '@type': 'WebApplication',
      '@id': `${BASE_URL}/tools/cmat-percentile-calculator#app`,
      'name': 'CMAT 2027 Score Calculator: Response Sheet & Percentile Predictor',
      'url': `${BASE_URL}/tools/cmat-percentile-calculator`,
      'applicationCategory': 'EducationalApplication',
      'operatingSystem': 'All',
      'description': 'Calculate CMAT 2027 400-mark score across 5 sections from NTA response sheet URL, HTML source, or manual entry with Shift 1 & Shift 2 normalization and JBIMS, SIMSREE, GIM Goa cutoffs.',
      'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'INR', 'availability': 'https://schema.org/InStock' }
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${BASE_URL}/tools/cmat-percentile-calculator#faq`,
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'How is the CMAT 2027 raw score calculated for MBA Admission 2027?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'CMAT 2027 consists of 100 multiple-choice questions across 5 sections (20 questions each) for a maximum of 400 marks. Each correct answer awards +4 marks, each wrong answer deducts -1 mark, and unattempted questions carry 0 marks.'
          }
        },
        {
          '@type': 'Question',
          'name': 'What CMAT 2027 score is needed for 99+ percentile and JBIMS/SIMSREE?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'A raw score of 275-295+ out of 400 typically yields a 99.0+ percentile (GIM Goa, K J Somaiya, Great Lakes). For JBIMS Mumbai (99.9+ percentile), candidates usually need 335-355+ marks, while SIMSREE Mumbai (99.7+ percentile) requires 310-325+ marks.'
          }
        }
      ]
    });
  } else if (meta.scholarshipData) {
    // 6. Specific Scholarship Schema & FAQs
    const s = meta.scholarshipData;
    graph.push({
      '@type': 'FinancialProduct',
      '@id': `${meta.canonical}#scholarship`,
      'name': s.title,
      'description': s.description || `${s.title} provided by ${s.provider}. Amount: ${s.amount}. Target institutes: ${s.targetInstitutes}.`,
      'provider': {
        '@type': 'Organization',
        'name': s.provider
      },
      'offers': {
        '@type': 'Offer',
        'price': '0',
        'priceCurrency': 'INR'
      },
      'url': meta.canonical
    });

    const faqItems = (s.faqs || []).map(f => ({
      '@type': 'Question',
      'name': f.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': f.a
      }
    }));

    if (faqItems.length === 0) {
      faqItems.push(
        {
          '@type': 'Question',
          'name': `Who is eligible for ${s.title}?`,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': `${s.eligibilitySummary}. Applicable to students admitted to ${s.targetInstitutes}.`
          }
        },
        {
          '@type': 'Question',
          'name': `What is the financial grant provided by ${s.title}?`,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': `${s.title} provides financial aid of ${s.amount}, covering ${s.coverage ? s.coverage.join(', ') : 'tuition and living grants'}.`
          }
        }
      );
    }

    graph.push({
      '@type': 'FAQPage',
      '@id': `${meta.canonical}#faq`,
      'mainEntity': faqItems
    });
  } else if (meta.page === 'scholarships') {
    // 7. Scholarships Directory Hub FAQs
    graph.push({
      '@type': 'FAQPage',
      '@id': `${BASE_URL}/scholarships#faq`,
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Which MBA scholarships provide 100% tuition fee waiver in India?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Top MBA scholarships offering up to 100% tuition waivers include the Aditya Birla Scholarship Programme (₹6 Lakhs total for IIMs/XLRI), Reliance Foundation Postgraduate Scholarship (up to ₹6 Lakhs), and Need-Based Financial Assistance (NBFA) provided directly by IIM Ahmedabad, IIM Bangalore, and IIM Calcutta for families with annual income under ₹3-6 Lakhs.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Can I apply for Government of India NSP scholarships for MBA/PGDM programs?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Yes. The Central Sector Scholarship of Top Class Education for SC/ST students, National Fellowship for OBC, and PM-YASASVI schemes on the National Scholarship Portal (NSP) provide full tuition fee coverage, living allowances (₹3,000/month), and computer grants (₹45,000 one-time) at notified institutions including all IIMs and premier universities.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Are there special MBA scholarships for women in leadership?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Yes. Notable scholarships for female management candidates include the Loreal India For Young Women In Science, Tata Housing Scholarship for Meritorious Girl Students, and institutional fee waivers of ₹2-5 Lakhs at institutions like SPJIMR Mumbai, Great Lakes, and Masters’ Union.'
          }
        },
        {
          '@type': 'Question',
          'name': 'How do I apply for MBA scholarships through FindMyBSchool?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Use the FindMyBSchool 30-Second Scholarship Matcher on findmybschool.com/scholarships to filter grants by parental income and entrance exam score. You can view complete document checklists, deadline alerts, and request free 1-on-1 application review mentorship.'
          }
        }
      ]
    });
  } else if (meta.mockTestData) {
    // 8. Specific Free CBT Mock Test Schema & FAQs
    const test = meta.mockTestData;
    graph.push({
      '@type': 'WebApplication',
      '@id': `${meta.canonical}#mockapp`,
      'name': test.title,
      'url': meta.canonical,
      'applicationCategory': 'EducationalApplication',
      'operatingSystem': 'All (Web Browser, iOS, Android, macOS, Windows)',
      'description': `Attempt 100% Free ${test.title} with real TCS iON simulated interface, sectional timers (${test.fullDurationMinutes} minutes), on-screen calculator, and instant All-India percentile report.`,
      'offers': {
        '@type': 'Offer',
        'price': '0',
        'priceCurrency': 'INR',
        'availability': 'https://schema.org/InStock'
      }
    });

    graph.push({
      '@type': 'FAQPage',
      '@id': `${meta.canonical}#faq`,
      'mainEntity': [
        {
          '@type': 'Question',
          'name': `Is this ${test.shortTitle || test.title} simulated on the official exam pattern?`,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': `Yes. The test accurately simulates the official Computer-Based Test (CBT) interface with ${test.totalQuestions} questions, ${test.fullDurationMinutes} minutes duration, official marking scheme (${test.markingScheme?.description || '+3/-1'}), and section navigation.`
          }
        },
        {
          '@type': 'Question',
          'name': 'Is this MBA mock test completely free?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Yes. All mock tests on FindMyBSchool are 100% free with no credit card required. Students receive instant score breakdowns, sectional percentiles, and step-by-step solutions.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Is an on-screen calculator provided during the mock test?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Yes. For exams that support an on-screen calculator (such as CAT), a virtual on-screen scientific calculator is built directly into the exam test interface matching the official exam environment.'
          }
        }
      ]
    });
  } else if (meta.page === 'mock-test') {
    if (meta.mockTestData) {
      const test = meta.mockTestData;
      graph.push({
        '@type': 'Quiz',
        '@id': `${meta.canonical}#quiz`,
        'name': test.title,
        'description': test.tagline,
        'timeRequired': `PT${test.fullDurationMinutes}M`,
        'educationalLevel': 'Postgraduate Management Admissions'
      });

      if (test.id === 'dec-mat-mock-test-free') {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${meta.canonical}#faq`,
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
                'text': 'Under the latest AIMA MAT pattern, the exam consists of 150 questions in 120 minutes across 5 sections (Language, Reasoning, Math, Data Analysis, and Indian & Global Environment).'
              }
            },
            {
              '@type': 'Question',
              'name': 'How is the composite score out of 800 calculated in MAT?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Raw scores in the first 4 sections are converted to scaled scores between 0 and 100, which are combined into a composite score ranging from 200 to 800. Indian & Global Environment is evaluated separately.'
              }
            },
            {
              '@type': 'Question',
              'name': 'Which top colleges accept MAT December scores?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': 'Over 600 colleges accept MAT December scores including PUMBA Pune, SIMSREE/JBIMS MMS via CAP All-India seats, BIMTECH Greater Noida, XIME, Christ University, JIMS Rohini, Alliance, and Jaipuria.'
              }
            }
          ]
        });
      }
    } else {
      // Mock Test Hub FAQs
      graph.push({
        '@type': 'FAQPage',
        '@id': `${BASE_URL}/mock-test#faq`,
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Which free MBA mock tests are available on FindMyBSchool?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'FindMyBSchool offers 100% free full-length simulated mock tests for CAT 2026 (68 questions), XAT 2027 (95 questions), NMAT by GMAC (108 questions), SNAP (60 questions), CMAT (100 questions), and Dec MAT 2026 (150 questions) with TCS iON interface and instant percentile reports.'
            }
          },
          {
            '@type': 'Question',
            'name': 'How is the mock test percentile calculated?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Percentiles are calculated based on historical score vs percentile equating curves across over 2.5 lakh historical test-takers, benchmarked against real exam results.'
            }
          }
        ]
      });
    }
  } else if (meta.examData) {
    // 10. Specific Exam Schema & FAQs
    const exam = meta.examData;
    graph.push({
      '@type': 'EducationalEvent',
      '@id': `${meta.canonical}#exam`,
      'name': exam.fullName,
      'alternateName': exam.name,
      'description': `National management entrance examination conducted by ${exam.conductingBody}. Examination date: ${exam.examDate}. Registration: ${exam.registrationPeriod}. Application fee: ${exam.applicationFee}. Total questions: ${exam.totalQuestions}, Duration: ${exam.durationMinutes} mins.`,
      'organizer': {
        '@type': 'Organization',
        'name': exam.conductingBody
      }
    });

    graph.push({
      '@type': 'FAQPage',
      '@id': `${meta.canonical}#faq`,
      'mainEntity': [
        {
          '@type': 'Question',
          'name': `What is the exam date and registration schedule for ${exam.name}?`,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': `${exam.name} (${exam.fullName}) is scheduled for ${exam.examDate}. The official registration window is ${exam.registrationPeriod}. Application fee is ${exam.applicationFee}.`
          }
        },
        {
          '@type': 'Question',
          'name': `What is the question pattern and marking scheme for ${exam.name}?`,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': `${exam.name} features ${exam.totalQuestions} questions across a ${exam.durationMinutes}-minute testing duration. Marking scheme: ${exam.negativeMarking}.`
          }
        },
        {
          '@type': 'Question',
          'name': `What are the eligibility criteria for ${exam.name}?`,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': `${exam.eligibility ? exam.eligibility.join(' ') : 'Candidates must hold a Bachelor’s degree with minimum 50% marks (45% for reserved categories). Final year graduation students are eligible.'}`
          }
        },
        {
          '@type': 'Question',
          'name': `Which top B-schools accept ${exam.name} scores?`,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': `${exam.name} scores are accepted by premier management institutions including ${exam.topColleges ? exam.topColleges.map(c => c.name).slice(0, 5).join(', ') : 'leading national B-schools'}.`
          }
        }
      ]
    });
  } else if (meta.page === 'exams') {
    // 11. Exams Hub FAQs
    graph.push({
      '@type': 'FAQPage',
      '@id': `${BASE_URL}/exams#faq`,
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Which are the most important MBA entrance exams in India?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'The premier national MBA entrance exams in India are CAT (for 21 IIMs, FMS, SPJIMR, MDI, IITs), XAT (for XLRI, XIMB, IMT), NMAT by GMAC (for NMIMS Mumbai), SNAP (for SIBM Pune, SCMHRD), CMAT (for JBIMS, GIM, SIMSREE), and MAT / MAH-CET for regional and national institutes.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Which entrance exam is easier: CAT or CMAT or MAT?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'CMAT and MAT are generally considered moderate in difficulty compared to CAT and XAT. While CAT emphasizes deep conceptual testing, reading comprehension, and complex DILR puzzles, CMAT and MAT test speed, accuracy, and fundamental arithmetic across a broader question set.'
          }
        }
      ]
    });
  } else if (meta.page === 'programs') {
    // 12. Programs (MBA vs PGDM) AEO FAQs
    graph.push({
      '@type': 'FAQPage',
      '@id': `${BASE_URL}/programs#faq`,
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'What is the exact difference between an MBA and a PGDM in India?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'An MBA (Master of Business Administration) is an academic postgraduate degree awarded by universities or affiliated colleges governed by the University Grants Commission (UGC). A PGDM (Post Graduate Diploma in Management) is a diploma awarded by autonomous institutes approved by AICTE. Both are treated as equivalent in corporate hiring and government recruitments if the PGDM is AIU-recognized.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Do top IIMs award an MBA degree or a PGDM diploma?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Following the passage of the Indian Institutes of Management Act 2017, all 21 IIMs now award a full Master of Business Administration (MBA) degree instead of the earlier Post Graduate Programme in Management (PGDM) diploma.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Is PGDM accepted for government jobs (UPSC/SSC) and PhD programs?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Yes. When a 2-year full-time PGDM program is recognized by the Association of Indian Universities (AIU) as equivalent to an MBA, it is valid for all UPSC civil services examinations, public sector undertaking (PSU) executive hiring, and PhD admissions globally.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Which has higher return on investment: MBA or PGDM?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'ROI depends on tuition fees versus campus placement packages. University MBA programs such as FMS Delhi (~₹2L fees, ₹34.1 LPA avg CTC) and JBIMS Mumbai (~₹6L fees, ₹28 LPA avg CTC) offer the highest ROI in India, while premier autonomous PGDM programs (XLRI, SPJIMR, MDI) command top tier corporate consulting and investment banking salaries.'
          }
        }
      ]
    });
  } else if (meta.blogData) {
    // 13. Blog Article Schema
    const blog = meta.blogData;
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${meta.canonical}#article`,
      'headline': blog.title,
      'description': blog.excerpt || blog.description,
      'author': {
        '@type': 'Person',
        'name': blog.author || 'FindMyBSchool Editorial Team'
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'FindMyBSchool',
        'logo': {
          '@type': 'ImageObject',
          'url': `${BASE_URL}/favicon.svg`
        }
      },
      'datePublished': blog.date || '2026-10-14',
      'dateModified': blog.date || '2026-10-14',
      'image': meta.image || DEFAULT_OG_IMAGE,
      'mainEntityOfPage': meta.canonical
    });
  } else if (meta.page === 'aiu-approved-campuses') {
    // 14. AIU Approved Campuses CollectionPage & FAQ Schema
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${meta.canonical}#collection`,
      'name': meta.title,
      'description': meta.description,
      'url': meta.canonical,
      'isPartOf': {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`
      }
    });

    graph.push({
      '@type': 'FAQPage',
      '@id': `${meta.canonical}#faq`,
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'What is the significance of AIU (Association of Indian Universities) approval for an MBA or PGDM?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'The Association of Indian Universities (AIU) evaluates 2-year full-time PGDM programs from AICTE-approved institutions and certifies that they are 100% equivalent to a Master of Business Administration (MBA) degree. This equivalence is mandatory for government examinations (UPSC, SSC), public sector recruitment (PSUs), and PhD / doctoral admissions in India and abroad.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Which major cities in India have the highest concentration of AIU-approved campuses?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'The top cities with premier AIU-approved business schools are Delhi NCR (100+ institutes including MDI, IMT, FORE, IMI), Pune (50+ institutes including SIBM, Balaji, Indira, PUMBA), Mumbai (SPJIMR, NMIMS, Welingkar, JBIMS), Bangalore (IIM Bangalore, XIME, Christ), Jaipur (Jaipuria Jaipur, MNIT), Kolkata (IIM Calcutta, IIFT, Praxis), Dehradun (UPES, Doon Business School), Lucknow (IIM Lucknow, Jaipuria Lucknow), and Indore (IIM Indore, Prestige).'
          }
        },
        {
          '@type': 'Question',
          'name': 'Is an AIU-approved PGDM eligible for UPSC civil services and PSU executive recruitment?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Yes. When an autonomous institution’s PGDM is recognized by AIU as equivalent to an MBA degree, graduates are fully eligible to apply for all UPSC examinations, State Public Service Commissions, and corporate executive openings across Maharatna and Navratna PSUs.'
          }
        },
        {
          '@type': 'Question',
          'name': 'How does FindMyBSchool verify AIU-approved campuses?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'FindMyBSchool audits college accreditations against official Gazette notifications, AICTE mandatory disclosure filings, NBA accreditation status, and AIU equivalence records to ensure 100% authentic, transparent admission data for students.'
          }
        }
      ]
    });
  } else {
    // 15. Homepage Default Flagship FAQs
    graph.push({
      '@type': 'FAQPage',
      '@id': `${BASE_URL}/#faq`,
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'What is FindMyBSchool?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'FindMyBSchool (findmybschool.com) is India’s premier verified business school search and admission guidance portal. It provides 100% human-verified data on 600+ MBA and PGDM colleges, audited 2-year tuition fees, real CAT/XAT cutoffs, and slot-normalized percentile calculators.'
          }
        },
        {
          '@type': 'Question',
          'name': 'What is the main difference between an MBA and a PGDM degree in India?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'An MBA is an academic degree awarded by university-affiliated institutions (such as FMS Delhi, JBIMS Mumbai, and PUMBA) under UGC regulations. A PGDM is an industry-focused diploma offered by autonomous B-schools (such as IIMs, XLRI Jamshedpur, SPJIMR Mumbai, and MDI Gurgaon) approved by AICTE. Both are treated as equivalent in corporate hiring and government recruitments when AIU accredited.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Which MBA colleges offer the highest Return on Investment (ROI) in India?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'The top MBA colleges with the highest ROI in India are FMS Delhi (Tuition fee ~₹2 Lakhs with average CTC of ₹34.1 LPA), JBIMS Mumbai (Tuition fee ~₹6 Lakhs with average CTC of ₹28 LPA), TISS Mumbai (Tuition fee ~₹2.5 Lakhs with average CTC of ₹27.2 LPA), and Delhi School of Economics (DSE Delhi, Tuition fee ~₹35,000 with average CTC of ₹14 LPA).'
          }
        },
        {
          '@type': 'Question',
          'name': 'What minimum percentile is required in CAT for top IIMs?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'For general category candidates, top IIMs (IIM Ahmedabad, IIM Bangalore, IIM Calcutta) typically require a minimum 99.0 to 99.8 percentile in CAT, alongside strong 10th/12th/graduation academics and gender/academic diversity points. Non-engineers and reserved category candidates may receive interview calls at 90 to 96 percentile.'
          }
        },
        {
          '@type': 'Question',
          'name': 'How does the CAT Score and Percentile Calculator on FindMyBSchool work?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'The FindMyBSchool CAT calculator parses the candidate’s official response sheet HTML, computes positive and negative marking (+3 for correct, -1 for wrong MCQ, 0 for TITA), applies sectional slot normalization across Slot 1, Slot 2, and Slot 3, and generates estimated percentiles based on historical test-taker distribution.'
          }
        }
      ]
    });
  }

  // Build root JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph
  };

  scriptEl.textContent = JSON.stringify(jsonLd, null, 2);
}
