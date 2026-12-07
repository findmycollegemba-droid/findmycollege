/**
 * Goal 2 Growth Pages Pre-render Generators
 * - Hub Pages: /admissions-2027, /cat-percentile-vs-colleges, /compare
 * - Programmatic Landing Pages: /colleges/low-fees-mba, /colleges/low-percentile, /colleges/exam/*
 * - Head-to-Head Comparison Pages: /compare/<slug-a>-vs-<slug-b>
 */

import { COMMON_HEADER, COMMON_FOOTER } from './prerender-helpers.mjs';

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const COMPARISON_PAIRS = [
  { slug: 'iim-ahmedabad-vs-iim-bangalore', a: 'iim-ahmedabad', b: 'iim-bangalore', verdict: 'Choose IIM Ahmedabad for consulting/finance legacy and case-study depth; choose IIM Bangalore for product management, tech strategy, and Bengaluru startup ecosystem access.' },
  { slug: 'fms-delhi-vs-iim-calcutta', a: 'fms-delhi', b: 'iim-calcutta', verdict: 'FMS Delhi wins India’s highest ROI (~₹2.0L fee for ₹34L+ CTC), while IIM Calcutta delivers Triple Crown global accreditation, campus residential life, and unmatched finance/quant roles.' },
  { slug: 'xlri-jamshedpur-vs-spjimr-mumbai', a: 'xlri-jamshedpur', b: 'spjimr-mumbai', verdict: 'XLRI Jamshedpur is India’s gold standard for HRM and legacy BM leadership via XAT; SPJIMR Mumbai excels in specialized PGDM tracks (Finance, IM, Ops) with profile-based calls and Mumbai corporate access.' },
  { slug: 'mdi-gurgaon-vs-iift-delhi', a: 'mdi-gurgaon', b: 'iift-delhi', verdict: 'MDI Gurgaon offers broader PGDM general management and HR breadth in NCR corporate hubs; IIFT Delhi provides an Institute of National Importance MBA-IB degree with strong trade, finance, and consulting outcomes.' },
  { slug: 'imt-ghaziabad-vs-imi-new-delhi', a: 'imt-ghaziabad', b: 'imi-new-delhi', verdict: 'IMT Ghaziabad leads for brand marketing, FMCG roles, and large alumni scale; IMI New Delhi stands out for compact batch sizes, South Delhi location, and finance/consulting placements.' },
  { slug: 'nmims-mumbai-vs-sibm-pune', a: 'nmims-mumbai', b: 'sibm-pune', verdict: 'SIBM Pune offers an intimate residential hilltop campus and strong ROI via SNAP; NMIMS Mumbai provides direct financial-capital access and strong BFSI/analytics placements via NMAT.' },
  { slug: 'gim-goa-vs-tapmi-manipal', a: 'gim-goa', b: 'tapmi-manipal', verdict: 'GIM Goa shines for Healthcare Management, BIFS, and Big Data Analytics with CMAT/CAT/XAT entry; TAPMI Manipal brings AACSB accreditation and disciplined finance/banking rigor.' },
  { slug: 'jbims-mumbai-vs-fms-delhi', a: 'jbims-mumbai', b: 'fms-delhi', verdict: 'FMS Delhi leads nationally on raw ROI (₹2.0L fee, ₹34L+ CTC) via CAT; JBIMS Mumbai ("The CEO Factory") is the undisputed Mumbai University finance powerhouse via MAH-CET & CMAT.' }
];

export const EXAM_CLUSTER_CONFIGS = [
  { key: 'cat', name: 'CAT', examId: 'cat', title: 'Top MBA Colleges Accepting CAT 2026 Score | FMBS', desc: 'Compare verified IIMs, IITs, FMS & top PGDM colleges accepting CAT 2026 scores. Check category cutoffs, fees & placements.', calcUrl: '/tools/cat-college-predictor', calcLabel: 'CAT Score & Call Predictor' },
  { key: 'xat', name: 'XAT', examId: 'xat', title: 'Top MBA Colleges Accepting XAT 2027 Score | FMBS', desc: 'Explore XLRI, XIMB, IMT, IMI & 100+ verified B-schools accepting XAT 2027 scores. Compare cutoffs, fees & ROI.', calcUrl: '/tools/xat-percentile-calculator', calcLabel: 'XAT Percentile Calculator' },
  { key: 'cmat', name: 'CMAT', examId: 'cmat', title: 'Top MBA Colleges Accepting CMAT 2027 Score | FMBS', desc: 'Discover JBIMS, SIMSREE, PUMBA, GIM Goa & top AICTE colleges accepting CMAT scores. Check 2027 cutoffs and fees.', calcUrl: '/tools/cmat-percentile-calculator', calcLabel: 'CMAT Score Calculator' },
  { key: 'mat', name: 'MAT', examId: 'mat', title: 'Top MBA Colleges Accepting MAT 2026-27 Score | FMBS', desc: 'Compare verified MBA & PGDM colleges accepting MAT Dec 2026 scores. Filter by fees, average CTC & AIU approval.', calcUrl: '/mock-test/dec-mat-mock-test-free', calcLabel: 'Free Dec MAT Mock Test' },
  { key: 'snap', name: 'SNAP', examId: 'snap', title: 'Top MBA Colleges Accepting SNAP 2026 Score | FMBS', desc: 'Check SIBM Pune, SCMHRD, SIIB & Symbiosis institutes accepting SNAP 2026 scores with expected cutoffs & fees.', calcUrl: '/tools/snap-score-calculator', calcLabel: 'SNAP Score Calculator' },
  { key: 'nmat', name: 'NMAT', examId: 'nmat', title: 'Top MBA Colleges Accepting NMAT 2026 Score | FMBS', desc: 'Compare NMIMS Mumbai, XIMB HR, TAPMI & K J Somaiya accepting NMAT by GMAC scores. Check cutoffs & ROI.', calcUrl: '/tools/nmat-score-predictor', calcLabel: 'NMAT Score Predictor' },
  { key: 'gmat', name: 'GMAT', examId: 'gmat', title: 'Top MBA Colleges in India Accepting GMAT 2027 | FMBS', desc: 'Explore IIMs, SPJIMR, XLRI, MDI & Executive MBA programs in India accepting GMAT Focus scores for 2027.', calcUrl: '/exams/gmat', calcLabel: 'GMAT Focus Guide' },
  { key: 'mhcet', name: 'MAH-CET', examId: 'mhcet', title: 'Top MBA Colleges Accepting MAH MBA CET 2027 | FMBS', desc: 'Compare JBIMS, SIMSREE, PUMBA, Welingkar & Sydenham accepting MAH MBA CET scores with cutoffs & fees.', calcUrl: '/exams/mhcet', calcLabel: 'MAH MBA CET Guide' },
  { key: 'cuetpg', name: 'CUET-PG', examId: 'cuetpg', title: 'Top MBA Colleges Accepting CUET PG COQP12 2027 | FMBS', desc: 'Explore TISS Mumbai, BHU FMS, DAVV Indore & central universities accepting CUET PG MBA scores.', calcUrl: '/exams/cuetpg', calcLabel: 'CUET PG MBA Guide' }
];

/**
 * 1. MBA Admissions 2027 Hub (/admissions-2027)
 */
export function generateAdmissions2027HubBodyHtml(exams = [], verifiedColleges = [], blogs = []) {
  const topExams = exams.slice(0, 8);
  const topColleges = verifiedColleges.slice(0, 12);
  const latestBlogs = blogs.slice(0, 6);

  return `
    ${COMMON_HEADER}
    <main style="max-width: 1160px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif; color: #1E293B; line-height: 1.65;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt; <span>MBA Admissions 2027-29 Hub</span>
      </nav>

      <header style="margin-bottom: 28px;">
        <div style="display: inline-flex; align-items: center; gap: 8px; background: rgba(107, 44, 245, 0.08); color: #6B2CF5; padding: 6px 14px; border-radius: 9999px; font-size: 0.85rem; font-weight: 700; margin-bottom: 14px;">
          <span>🎓 Complete 2027-29 Admission Tracker • Updated December 3, 2026</span>
        </div>
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin: 0 0 14px;">
          MBA Admissions 2027-29 in India: Exam Dates, Cutoffs, Open Forms &amp; Top Colleges
        </h1>
        <p style="color: #475569; font-size: 1.1rem; line-height: 1.65; max-width: 960px;">
          Your central command center for the 2027-29 Indian MBA &amp; PGDM admission cycle. Track CAT 2026 response sheets and results, upcoming XAT 2027, SNAP 2026, NMAT, MAT, and CMAT deadlines, compare verified college fees and placement ROI, and shortlist target campuses by percentile or budget.
        </p>
      </header>

      <!-- Cluster Quick Links -->
      <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 14px; margin-bottom: 36px;">
        <a href="/cat-percentile-vs-colleges" style="padding: 18px; background: #EEF2FF; border: 1px solid #C7D2FE; border-radius: 12px; text-decoration: none; color: inherit;">
          <div style="font-weight: 800; color: #4338CA; font-size: 1.05rem;">🎯 CAT Percentile vs Colleges</div>
          <div style="font-size: 0.88rem; color: #475569; margin-top: 4px;">Map 60 to 99.5+ percentiles to realistic IIM &amp; non-IIM calls.</div>
        </a>
        <a href="/colleges/low-fees-mba" style="padding: 18px; background: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 12px; text-decoration: none; color: inherit;">
          <div style="font-weight: 800; color: #047857; font-size: 1.05rem;">💎 Low-Fee High-ROI Colleges</div>
          <div style="font-size: 0.88rem; color: #475569; margin-top: 4px;">Top MBA programs under ₹8 Lakhs with strong placement payback.</div>
        </a>
        <a href="/colleges/low-percentile" style="padding: 18px; background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 12px; text-decoration: none; color: inherit;">
          <div style="font-weight: 800; color: #B45309; font-size: 1.05rem;">🛡️ 50–75 Percentile B-Schools</div>
          <div style="font-size: 0.88rem; color: #475569; margin-top: 4px;">Verified options via CAT, CMAT, MAT &amp; XAT without retaking.</div>
        </a>
        <a href="/compare" style="padding: 18px; background: #FAF5FF; border: 1px solid #E9D5FF; border-radius: 12px; text-decoration: none; color: inherit;">
          <div style="font-weight: 800; color: #6B21A8; font-size: 1.05rem;">⚖️ Head-to-Head Comparisons</div>
          <div style="font-size: 0.88rem; color: #475569; margin-top: 4px;">IIM A vs B, FMS vs IIM C, XLRI vs SPJIMR, IMT vs IMI.</div>
        </a>
      </section>

      <!-- Entrance Exam Calendar -->
      <section style="margin-bottom: 36px;">
        <h2 style="font-size: 1.45rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">2026–27 MBA Entrance Exam Calendar &amp; Colleges</h2>
        <div style="overflow-x: auto; border: 1px solid #E2E8F0; border-radius: 10px;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.94rem;">
            <thead style="background: #F1F5F9;">
              <tr>
                <th style="padding: 12px 14px;">Exam</th>
                <th style="padding: 12px 14px;">Exam Date / Window</th>
                <th style="padding: 12px 14px;">Result Timeline</th>
                <th style="padding: 12px 14px;">Colleges Cluster</th>
              </tr>
            </thead>
            <tbody>
              ${topExams.map(ex => `
                <tr style="border-bottom: 1px solid #E2E8F0;">
                  <td style="padding: 12px 14px;"><a href="/exams/${ex.id}" style="color: #6B2CF5; font-weight: 700; text-decoration: none;">${escapeHtml(ex.name)}</a></td>
                  <td style="padding: 12px 14px;">${escapeHtml(ex.examDate)}</td>
                  <td style="padding: 12px 14px;">${escapeHtml(ex.resultDate)}</td>
                  <td style="padding: 12px 14px;">${['cat', 'xat', 'cmat', 'mat', 'snap', 'nmat', 'gmat'].includes(ex.id) ? `<a href="/colleges/exam/${ex.id}" style="color: #2563EB; font-weight: 600; text-decoration: none;">Colleges Accepting ${ex.id.toUpperCase()} &rarr;</a>` : `<a href="/exams/${ex.id}" style="color: #2563EB; font-weight: 600; text-decoration: none;">Guide &rarr;</a>`}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Top Verified B-Schools Snapshot -->
      <section style="margin-bottom: 36px;">
        <h2 style="font-size: 1.45rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">Top Verified Colleges for 2027-29 Admissions</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px;">
          ${topColleges.map(c => `
            <div style="padding: 14px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px;">
              <div style="font-size: 0.78rem; color: #64748B;">${escapeHtml(c.city)} ${c.nirfRank ? `• #${c.nirfRank} NIRF` : ''}</div>
              <h3 style="margin: 4px 0 6px; font-size: 1rem;"><a href="/colleges/${c.id}" style="color: #0F172A; text-decoration: none;">${escapeHtml(c.name)}</a></h3>
              <div style="font-size: 0.85rem; color: #475569;">Fees: <strong>${escapeHtml(c.fees)}</strong> • Avg CTC: <strong style="color: #10B981;">${escapeHtml(c.avgSalary)}</strong></div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Timely Admissions Alerts & Guides -->
      <section style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 22px;">
        <h2 style="font-size: 1.35rem; font-weight: 800; color: #0F172A; margin: 0 0 14px;">Latest 2027 Admissions Alerts &amp; Strategy Guides</h2>
        <ul style="padding-left: 20px; line-height: 1.85; margin: 0;">
          ${latestBlogs.map(b => `<li><a href="/blog/${b.id}" style="color: #6B2CF5; font-weight: 600; text-decoration: none;">${escapeHtml(b.title)}</a></li>`).join('')}
        </ul>
      </section>
      <p style="margin-top: 16px; font-size: 0.85rem; color: #64748B;">Last Updated: December 3, 2026 • Source: Official Exam Convenors &amp; Verified Institutional Admissions Offices</p>
    </main>
    ${COMMON_FOOTER}
  `;
}

/**
 * 2. CAT Percentile vs Colleges Hub (/cat-percentile-vs-colleges)
 */
export function generateCatPercentileHubBodyHtml(verifiedColleges = []) {
  const bands = [
    { label: '99.0 – 100 Percentile (Dream BLACKI & FMS Tier)', min: 98, max: 100, blogUrl: '/blog/cat-2026-score-vs-percentile-slot-wise', blogLabel: 'Slot-Wise Score vs Percentile', cols: verifiedColleges.filter(c => /99\.|98\./.test(c.cutoffCAT || '')).slice(0, 8) },
    { label: '90.0 – 97.9 Percentile (CAP IIMs, IITs, MDI, SPJIMR, IIFT)', min: 90, max: 97.9, blogUrl: '/blog/colleges-for-90-percentile-in-cat-2026', blogLabel: '90 Percentile Colleges Guide', cols: verifiedColleges.filter(c => /9[0-7]/.test(c.cutoffCAT || '')).slice(0, 8) },
    { label: '80.0 – 89.9 Percentile (IMT, IMI, GIM, TAPMI, FORE, Baby IIMs)', min: 80, max: 89.9, blogUrl: '/blog/colleges-for-80-percentile-in-cat-2026', blogLabel: '80 Percentile Colleges Guide', cols: verifiedColleges.filter(c => /8[0-9]/.test(c.cutoffCAT || '')).slice(0, 8) },
    { label: '60.0 – 79.9 Percentile (Accessible PGDM & Regional MBA Campuses)', min: 60, max: 79.9, blogUrl: '/blog/colleges-for-70-percentile-in-cat-2026', blogLabel: '70 Percentile Colleges Guide', cols: verifiedColleges.filter(c => /[67][0-9]/.test(c.cutoffCAT || '')).slice(0, 8) }
  ];

  return `
    ${COMMON_HEADER}
    <main style="max-width: 1160px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif; color: #1E293B; line-height: 1.65;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt;
        <a href="/admissions-2027" style="color: #6B2CF5; text-decoration: none;">Admissions 2027</a> &gt;
        <span>CAT Percentile vs Colleges</span>
      </nav>

      <header style="margin-bottom: 28px;">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin: 0 0 12px;">
          CAT Percentile vs Colleges 2026–27: Band-Wise IIM &amp; Non-IIM Call Guide
        </h1>
        <p style="color: #475569; font-size: 1.1rem; line-height: 1.65; max-width: 960px;">
          Not sure which B-schools match your expected CAT 2026 percentile? Explore verified MBA and PGDM colleges across every percentile tier from 60 to 99.9+ percentile, compare audited fees and average salaries, and verify your exact score using our <a href="/tools/cat-college-predictor" style="color: #6B2CF5; font-weight: 700;">CAT Score Calculator &amp; Call Predictor</a>.
        </p>
        <p style="color: #64748B; font-size: 0.85rem; margin-top: 8px;">📅 Last Updated: December 3, 2026 • Source: Institutional Shortlist Policies &amp; CAT 2026 Analytics</p>
      </header>

      ${bands.map(b => `
        <section style="margin-bottom: 32px; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 22px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 14px;">
            <h2 style="font-size: 1.35rem; font-weight: 800; color: #0F172A; margin: 0;">${escapeHtml(b.label)}</h2>
            <a href="${b.blogUrl}" style="color: #6B2CF5; font-weight: 700; text-decoration: none; font-size: 0.9rem;">${escapeHtml(b.blogLabel)} &rarr;</a>
          </div>
          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.92rem;">
              <thead style="background: #F8FAFC; border-bottom: 2px solid #E2E8F0;">
                <tr>
                  <th style="padding: 10px 12px;">College</th>
                  <th style="padding: 10px 12px;">City</th>
                  <th style="padding: 10px 12px;">CAT Cutoff</th>
                  <th style="padding: 10px 12px;">2-Yr Fees</th>
                  <th style="padding: 10px 12px;">Avg CTC</th>
                </tr>
              </thead>
              <tbody>
                ${b.cols.map(c => `
                  <tr style="border-bottom: 1px solid #F1F5F9;">
                    <td style="padding: 10px 12px;"><a href="/colleges/${c.id}" style="color: #6B2CF5; font-weight: 700; text-decoration: none;">${escapeHtml(c.name)}</a></td>
                    <td style="padding: 10px 12px;">${escapeHtml(c.city)}</td>
                    <td style="padding: 10px 12px; font-weight: 600; color: #D97706;">${escapeHtml(c.cutoffCAT)}</td>
                    <td style="padding: 10px 12px;">${escapeHtml(c.fees)}</td>
                    <td style="padding: 10px 12px; color: #15803D; font-weight: 700;">${escapeHtml(c.avgSalary)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      `).join('')}

      <section style="background: #EEF2FF; border-radius: 12px; padding: 20px;">
        <h2 style="font-size: 1.2rem; font-weight: 800; color: #1E3A8A; margin: 0 0 10px;">Related Tools &amp; Alternative Exam Routes</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="/tools/cat-college-predictor" style="padding: 8px 14px; background: #6B2CF5; color: #FFFFFF; border-radius: 8px; font-weight: 700; text-decoration: none;">CAT Call Predictor</a>
          <a href="/colleges/low-percentile" style="padding: 8px 14px; background: #FFFFFF; color: #4338CA; border-radius: 8px; font-weight: 700; text-decoration: none;">50–75 Percentile Colleges</a>
          <a href="/colleges/exam/xat" style="padding: 8px 14px; background: #FFFFFF; color: #4338CA; border-radius: 8px; font-weight: 700; text-decoration: none;">Colleges Accepting XAT</a>
          <a href="/colleges/exam/cmat" style="padding: 8px 14px; background: #FFFFFF; color: #4338CA; border-radius: 8px; font-weight: 700; text-decoration: none;">Colleges Accepting CMAT</a>
          <a href="/blog/mba-colleges-without-cat-2027-29" style="padding: 8px 14px; background: #FFFFFF; color: #4338CA; border-radius: 8px; font-weight: 700; text-decoration: none;">MBA Without CAT Guide</a>
        </div>
      </section>
    </main>
    ${COMMON_FOOTER}
  `;
}

/**
 * 3. Low-Fee & High-ROI MBA Colleges (/colleges/low-fees-mba)
 */
export function generateLowFeesMbaBodyHtml(verifiedColleges = []) {
  const lowFeeCols = verifiedColleges
    .filter(c => typeof c.feeNum === 'number' && c.feeNum > 0 && c.feeNum <= 8.5)
    .sort((a, b) => {
      const roiA = (a.avgSalaryNum || 0) / Math.max(0.5, a.feeNum);
      const roiB = (b.avgSalaryNum || 0) / Math.max(0.5, b.feeNum);
      return roiB - roiA;
    })
    .slice(0, 30);

  return `
    ${COMMON_HEADER}
    <main style="max-width: 1160px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif; color: #1E293B; line-height: 1.65;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt;
        <a href="/colleges" style="color: #6B2CF5; text-decoration: none;">Colleges</a> &gt;
        <span>Low-Fee MBA Colleges</span>
      </nav>

      <header style="margin-bottom: 28px;">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin: 0 0 12px;">
          Low-Fee &amp; High-ROI MBA Colleges in India (Under ₹8.5 Lakhs) — 2027
        </h1>
        <p style="color: #475569; font-size: 1.1rem; line-height: 1.65; max-width: 960px;">
          You do not need a ₹25 Lakh education loan to build a premier management career. Central university departments, Maharashtra MMS institutes, and select public B-schools offer two-year MBA programs under ₹2–8.5 Lakhs while delivering strong corporate placements led by FMS Delhi, JBIMS Mumbai, SIMSREE, PUMBA, and DSE Delhi.
        </p>
        <p style="color: #64748B; font-size: 0.85rem; margin-top: 8px;">📅 Last Updated: December 3, 2026 • Ranked by Salary-to-Fee ROI Multiple</p>
      </header>

      <section style="margin-bottom: 32px;">
        <div style="overflow-x: auto; border: 1px solid #E2E8F0; border-radius: 10px;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.92rem;">
            <thead style="background: #F1F5F9;">
              <tr>
                <th style="padding: 12px 14px;">Institute</th>
                <th style="padding: 12px 14px;">City</th>
                <th style="padding: 12px 14px;">2-Yr Fees</th>
                <th style="padding: 12px 14px;">Avg CTC</th>
                <th style="padding: 12px 14px;">Accepted Exams</th>
              </tr>
            </thead>
            <tbody>
              ${lowFeeCols.map((c, i) => `
                <tr style="border-bottom: 1px solid #E2E8F0; background: ${i % 2 === 0 ? '#FFFFFF' : '#F8FAFC'};">
                  <td style="padding: 12px 14px;"><a href="/colleges/${c.id}" style="color: #6B2CF5; font-weight: 700; text-decoration: none;">${escapeHtml(c.name)}</a></td>
                  <td style="padding: 12px 14px;">${escapeHtml(c.city)}</td>
                  <td style="padding: 12px 14px; font-weight: 700; color: #2563EB;">${escapeHtml(c.fees)}</td>
                  <td style="padding: 12px 14px; font-weight: 700; color: #15803D;">${escapeHtml(c.avgSalary)}</td>
                  <td style="padding: 12px 14px;">${escapeHtml((c.examsAccepted || []).join(', '))}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section style="background: #ECFDF5; border-radius: 12px; padding: 20px;">
        <h2 style="font-size: 1.2rem; font-weight: 800; color: #065F46; margin: 0 0 10px;">Explore Related ROI &amp; Financial Aid Pages</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="/programs/roi" style="padding: 8px 14px; background: #FFFFFF; color: #047857; border-radius: 8px; font-weight: 700; text-decoration: none;">ROI Break-Even Calculator</a>
          <a href="/scholarships" style="padding: 8px 14px; background: #FFFFFF; color: #047857; border-radius: 8px; font-weight: 700; text-decoration: none;">Live MBA Scholarships</a>
          <a href="/colleges/mba" style="padding: 8px 14px; background: #FFFFFF; color: #047857; border-radius: 8px; font-weight: 700; text-decoration: none;">University MBA Directory</a>
          <a href="/compare/jbims-mumbai-vs-fms-delhi" style="padding: 8px 14px; background: #FFFFFF; color: #047857; border-radius: 8px; font-weight: 700; text-decoration: none;">JBIMS vs FMS Delhi</a>
          <a href="/blog/iit-du-mba-admission-2027-cat-cutoffs-fees-roi" style="padding: 8px 14px; background: #FFFFFF; color: #047857; border-radius: 8px; font-weight: 700; text-decoration: none;">IIT &amp; DU MBA Guide</a>
        </div>
      </section>
    </main>
    ${COMMON_FOOTER}
  `;
}

/**
 * 4. Low-Percentile MBA Colleges (/colleges/low-percentile)
 */
export function generateLowPercentileMbaBodyHtml(verifiedColleges = []) {
  const accessibleCols = verifiedColleges.filter(c => {
    const cat = c.cutoffCAT || '';
    const m = cat.match(/(\d+(?:\.\d+)?)/);
    const num = m ? parseFloat(m[1]) : 99;
    const acceptsMatCmat = (c.examsAccepted || []).some(e => ['MAT', 'CMAT', 'ATMA'].includes(e.toUpperCase()));
    return (num > 0 && num <= 78) || acceptsMatCmat;
  }).slice(0, 30);

  return `
    ${COMMON_HEADER}
    <main style="max-width: 1160px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif; color: #1E293B; line-height: 1.65;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt;
        <a href="/colleges" style="color: #6B2CF5; text-decoration: none;">Colleges</a> &gt;
        <span>MBA Colleges for Low Percentile</span>
      </nav>

      <header style="margin-bottom: 28px;">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin: 0 0 12px;">
          MBA Colleges Accepting Low Percentile (50–75 %ile in CAT, CMAT &amp; MAT) — 2027
        </h1>
        <p style="color: #475569; font-size: 1.1rem; line-height: 1.65; max-width: 960px;">
          Scored between 50 and 78 percentile in CAT 2026 or looking for holistic profile-based admissions via MAT, CMAT, XAT, or ATMA? Below are verified AICTE-approved and UGC-recognized B-schools that weigh Personal Interviews, communication skills, and work experience alongside entrance percentiles.
        </p>
        <p style="color: #64748B; font-size: 0.85rem; margin-top: 8px;">📅 Last Updated: December 3, 2026 • Verified AICTE / AIU / UGC Institutions</p>
      </header>

      <section style="margin-bottom: 32px;">
        <div style="overflow-x: auto; border: 1px solid #E2E8F0; border-radius: 10px;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.92rem;">
            <thead style="background: #F1F5F9;">
              <tr>
                <th style="padding: 12px 14px;">Institute</th>
                <th style="padding: 12px 14px;">City</th>
                <th style="padding: 12px 14px;">2-Yr Fees</th>
                <th style="padding: 12px 14px;">Avg CTC</th>
                <th style="padding: 12px 14px;">Exams Accepted</th>
              </tr>
            </thead>
            <tbody>
              ${accessibleCols.map((c, i) => `
                <tr style="border-bottom: 1px solid #E2E8F0; background: ${i % 2 === 0 ? '#FFFFFF' : '#F8FAFC'};">
                  <td style="padding: 12px 14px;"><a href="/colleges/${c.id}" style="color: #6B2CF5; font-weight: 700; text-decoration: none;">${escapeHtml(c.name)}</a></td>
                  <td style="padding: 12px 14px;">${escapeHtml(c.city)}</td>
                  <td style="padding: 12px 14px; font-weight: 700;">${escapeHtml(c.fees)}</td>
                  <td style="padding: 12px 14px; font-weight: 700; color: #15803D;">${escapeHtml(c.avgSalary)}</td>
                  <td style="padding: 12px 14px;">${escapeHtml((c.examsAccepted || []).join(', '))}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section style="background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 12px; padding: 20px;">
        <h2 style="font-size: 1.2rem; font-weight: 800; color: #92400E; margin: 0 0 10px;">Smart Next Steps for 50–78 Percentile Aspirants</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="/blog/mba-colleges-without-cat-2027-29" style="padding: 8px 14px; background: #FFFFFF; color: #B45309; border-radius: 8px; font-weight: 700; text-decoration: none;">MBA Without CAT Guide</a>
          <a href="/colleges/exam/cmat" style="padding: 8px 14px; background: #FFFFFF; color: #B45309; border-radius: 8px; font-weight: 700; text-decoration: none;">Colleges Accepting CMAT</a>
          <a href="/colleges/exam/mat" style="padding: 8px 14px; background: #FFFFFF; color: #B45309; border-radius: 8px; font-weight: 700; text-decoration: none;">Colleges Accepting MAT</a>
          <a href="/aiu-approved-campuses" style="padding: 8px 14px; background: #FFFFFF; color: #B45309; border-radius: 8px; font-weight: 700; text-decoration: none;">Check AIU Approved Campuses</a>
          <a href="/contact" style="padding: 8px 14px; background: #6B2CF5; color: #FFFFFF; border-radius: 8px; font-weight: 700; text-decoration: none;">Get Free Profile Shortlist</a>
        </div>
      </section>
    </main>
    ${COMMON_FOOTER}
  `;
}

/**
 * 5. Programmatic Exam-Accepted Colleges Page (/colleges/exam/<exam>)
 */
export function generateExamCollegesLandingBodyHtml(cfg, verifiedColleges = [], examObj = null) {
  const matchingCols = verifiedColleges
    .filter(c => (c.examsAccepted || []).some(e => e.toUpperCase().includes(cfg.name.toUpperCase())))
    .sort((a, b) => (a.nirfRank || 999) - (b.nirfRank || 999) || (b.avgSalaryNum || 0) - (a.avgSalaryNum || 0))
    .slice(0, 35);

  return `
    ${COMMON_HEADER}
    <main style="max-width: 1160px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif; color: #1E293B; line-height: 1.65;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt;
        <a href="/colleges" style="color: #6B2CF5; text-decoration: none;">Colleges</a> &gt;
        <a href="/exams/${cfg.examId}" style="color: #6B2CF5; text-decoration: none;">${escapeHtml(cfg.name)}</a> &gt;
        <span>Colleges Accepting ${escapeHtml(cfg.name)}</span>
      </nav>

      <header style="margin-bottom: 28px;">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin: 0 0 12px;">
          Top MBA &amp; PGDM Colleges Accepting ${escapeHtml(cfg.name)} Scores (2027-29)
        </h1>
        <p style="color: #475569; font-size: 1.08rem; line-height: 1.65; max-width: 960px;">
          Explore ${matchingCols.length}+ verified Indian business schools accepting <strong>${escapeHtml(cfg.name)}</strong> (${examObj ? escapeHtml(examObj.fullName) : escapeHtml(cfg.name)}) scores for the 2027-29 intake. Compare official 2-year tuition fees, recent average CTC packages, NIRF rankings, and category cutoffs.
        </p>
        <p style="color: #64748B; font-size: 0.85rem; margin-top: 8px;">📅 Last Updated: December 3, 2026 ${examObj ? `• Exam Window: <strong>${escapeHtml(examObj.examDate)}</strong>` : ''}</p>
      </header>

      <section style="margin-bottom: 32px;">
        <div style="overflow-x: auto; border: 1px solid #E2E8F0; border-radius: 10px;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.92rem;">
            <thead style="background: #F1F5F9;">
              <tr>
                <th style="padding: 12px 14px;">Institute</th>
                <th style="padding: 12px 14px;">City</th>
                <th style="padding: 12px 14px;">2-Yr Fees</th>
                <th style="padding: 12px 14px;">Avg CTC</th>
                <th style="padding: 12px 14px;">NIRF</th>
              </tr>
            </thead>
            <tbody>
              ${matchingCols.map((c, i) => `
                <tr style="border-bottom: 1px solid #E2E8F0; background: ${i % 2 === 0 ? '#FFFFFF' : '#F8FAFC'};">
                  <td style="padding: 12px 14px;"><a href="/colleges/${c.id}" style="color: #6B2CF5; font-weight: 700; text-decoration: none;">${escapeHtml(c.name)}</a></td>
                  <td style="padding: 12px 14px;">${escapeHtml(c.city)}</td>
                  <td style="padding: 12px 14px; font-weight: 700;">${escapeHtml(c.fees)}</td>
                  <td style="padding: 12px 14px; font-weight: 700; color: #15803D;">${escapeHtml(c.avgSalary)}</td>
                  <td style="padding: 12px 14px;">${c.nirfRank ? '#' + c.nirfRank : '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 22px; margin-bottom: 24px;">
        <h2 style="font-size: 1.3rem; font-weight: 800; color: #0F172A; margin: 0 0 10px;">How ${escapeHtml(cfg.name)} Shortlisting Works for 2027-29 Admissions</h2>
        <p style="color: #475569; margin: 0 0 12px;">
          Most business schools accepting <strong>${escapeHtml(cfg.name)}</strong> evaluate applicants in two distinct stages. Stage 1 screens candidates using overall and sectional ${escapeHtml(cfg.name)} percentiles alongside academic consistency (Class 10th, 12th, and Graduation). Stage 2 combines your entrance score with Personal Interview (PI), Written Ability Test (WAT) or Group Discussion (GD), and relevant full-time work experience.
        </p>
        <p style="color: #475569; margin: 0 0 14px;">
          Always verify whether an institute requires a separate online application form before the ${escapeHtml(cfg.name)} score release—for example, premier PGDM campuses frequently close Cycle 1 deadlines before national scorecards publish, whereas CAP and university counseling portals open post-result.
        </p>
        <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 16px;">
          <h3 style="font-size: 1.05rem; font-weight: 800; color: #0F172A; margin: 0 0 8px;">${escapeHtml(cfg.name)} Admission Strategy &amp; Shortlist FAQs</h3>
          <p style="color: #475569; margin: 0 0 8px;"><strong>Do ${escapeHtml(cfg.name)} colleges enforce sectional cutoffs?</strong> Flagship institutes evaluate balanced performance across Quantitative Aptitude, Verbal Ability, and Logical Reasoning, while many Tier-2 PGDM programs shortlist strictly on overall percentile plus academic profile.</p>
          <p style="color: #475569; margin: 0;"><strong>How many B-schools should I target via ${escapeHtml(cfg.name)}?</strong> Maintain a balanced 3-tier list: 2–3 dream campuses above your expected percentile, 3–4 realistic targets matching your mock range, and 2 high-ROI safe backups within budget. Compare both tuition cost, placement median, AICTE approval, and verified alumni outcomes side by side before submitting final seat confirmations or CAP preference forms.</p>
        </div>
      </section>

      <section style="background: #EEF2FF; border-radius: 12px; padding: 20px;">
        <h2 style="font-size: 1.2rem; font-weight: 800; color: #1E3A8A; margin: 0 0 10px;">Related ${escapeHtml(cfg.name)} Tools &amp; Exam Clusters</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="/exams/${cfg.examId}" style="padding: 8px 14px; background: #FFFFFF; color: #4338CA; border-radius: 8px; font-weight: 700; text-decoration: none;">${escapeHtml(cfg.name)} Syllabus &amp; Dates</a>
          <a href="${cfg.calcUrl}" style="padding: 8px 14px; background: #6B2CF5; color: #FFFFFF; border-radius: 8px; font-weight: 700; text-decoration: none;">${escapeHtml(cfg.calcLabel)}</a>
          <a href="/colleges/low-fees-mba" style="padding: 8px 14px; background: #FFFFFF; color: #4338CA; border-radius: 8px; font-weight: 700; text-decoration: none;">Low-Fee High-ROI Colleges</a>
          <a href="/admissions-2027" style="padding: 8px 14px; background: #FFFFFF; color: #4338CA; border-radius: 8px; font-weight: 700; text-decoration: none;">Admissions 2027 Hub</a>
          <a href="/cat-percentile-vs-colleges" style="padding: 8px 14px; background: #FFFFFF; color: #4338CA; border-radius: 8px; font-weight: 700; text-decoration: none;">CAT Percentile vs Colleges</a>
        </div>
      </section>
    </main>
    ${COMMON_FOOTER}
  `;
}

/**
 * 6. College Comparison Hub (/compare)
 */
export function generateCompareHubBodyHtml(pairs, collegesById) {
  return `
    ${COMMON_HEADER}
    <main style="max-width: 1100px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif; color: #1E293B; line-height: 1.65;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt; <span>Compare B-Schools</span>
      </nav>

      <header style="margin-bottom: 28px;">
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin: 0 0 12px;">
          Compare Top MBA &amp; PGDM Colleges in India Side-by-Side (2027)
        </h1>
        <p style="color: #475569; font-size: 1.08rem; line-height: 1.65; max-width: 920px;">
          Choosing between two shortlisted B-school offers? Review side-by-side comparisons of tuition fees, average &amp; median CTC, ROI payback, NIRF ranking, accepted exams, and campus culture across India's most-compared MBA pairs.
        </p>
        <p style="color: #64748B; font-size: 0.85rem; margin-top: 8px;">📅 Last Updated: December 3, 2026 • Audited 2027-29 Institutional Data</p>
      </header>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 16px; margin-bottom: 32px;">
        ${pairs.map(p => {
          const cA = collegesById.get(p.a);
          const cB = collegesById.get(p.b);
          if (!cA || !cB) return '';
          return `
            <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 20px;">
              <h2 style="font-size: 1.15rem; font-weight: 800; margin: 0 0 8px;">
                <a href="/compare/${p.slug}" style="color: #6B2CF5; text-decoration: none;">${escapeHtml(cA.shortName)} vs ${escapeHtml(cB.shortName)}</a>
              </h2>
              <p style="font-size: 0.9rem; color: #475569; margin: 0 0 12px;">${escapeHtml(p.verdict)}</p>
              <a href="/compare/${p.slug}" style="font-size: 0.88rem; font-weight: 700; color: #0F172A; text-decoration: none;">View Full Comparison &rarr;</a>
            </div>
          `;
        }).join('')}
      </div>

      <section style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 22px; margin-bottom: 24px;">
        <h2 style="font-size: 1.3rem; font-weight: 800; color: #0F172A; margin: 0 0 10px;">How to Compare Two MBA Offers Objectively</h2>
        <p style="color: #475569; margin: 0 0 12px;">
          When evaluating two competing MBA or PGDM offers, look beyond headline highest CTC figures. Compare median CTC, total two-year outlay (tuition plus hostel), batch size, domain placement share (consulting, finance, product, marketing), and alumni concentration in your target city.
        </p>
        <p style="color: #475569; margin: 0;">
          Also verify statutory accreditation (UGC degree vs AICTE PGDM with AIU equivalence) and compute your loan break-even timeline using our <a href="/programs/roi" style="color: #6B2CF5; font-weight: 600;">MBA ROI Calculator</a>.
        </p>
      </section>

      <section style="background: #EEF2FF; border-radius: 12px; padding: 20px;">
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="/programs/compare" style="padding: 8px 14px; background: #FFFFFF; color: #4338CA; border-radius: 8px; font-weight: 700; text-decoration: none;">MBA vs PGDM Guide</a>
          <a href="/colleges/low-fees-mba" style="padding: 8px 14px; background: #FFFFFF; color: #4338CA; border-radius: 8px; font-weight: 700; text-decoration: none;">Low-Fee High-ROI Colleges</a>
          <a href="/tools/cat-college-predictor" style="padding: 8px 14px; background: #6B2CF5; color: #FFFFFF; border-radius: 8px; font-weight: 700; text-decoration: none;">CAT Call Predictor</a>
        </div>
      </section>
    </main>
    ${COMMON_FOOTER}
  `;
}

/**
 * 7. Head-to-Head College Comparison Page (/compare/<slug>)
 */
export function generateCollegeComparisonBodyHtml(colA, colB, pair, allPairs) {
  const cutoffA = colA.cutoffCAT !== 'N/A' ? `CAT ${colA.cutoffCAT}` : (colA.cutoffXAT !== 'N/A' ? `XAT ${colA.cutoffXAT}` : `CMAT ${colA.cutoffCMAT}`);
  const cutoffB = colB.cutoffCAT !== 'N/A' ? `CAT ${colB.cutoffCAT}` : (colB.cutoffXAT !== 'N/A' ? `XAT ${colB.cutoffXAT}` : `CMAT ${colB.cutoffCMAT}`);
  const related = allPairs.filter(p => p.slug !== pair.slug).slice(0, 4);

  return `
    ${COMMON_HEADER}
    <main style="max-width: 1100px; margin: 32px auto; padding: 0 20px; font-family: system-ui, -apple-system, sans-serif; color: #1E293B; line-height: 1.65;">
      <nav aria-label="Breadcrumb" style="font-size: 0.9rem; color: #64748B; margin-bottom: 16px;">
        <a href="/" style="color: #6B2CF5; text-decoration: none;">Home</a> &gt;
        <a href="/compare" style="color: #6B2CF5; text-decoration: none;">Compare</a> &gt;
        <span>${escapeHtml(colA.shortName)} vs ${escapeHtml(colB.shortName)}</span>
      </nav>

      <header style="margin-bottom: 26px;">
        <h1 style="font-size: 2.2rem; font-weight: 800; color: #0F172A; line-height: 1.25; margin: 0 0 12px;">
          ${escapeHtml(colA.shortName)} vs ${escapeHtml(colB.shortName)} (2027-29): Fees, Cutoffs, Placements &amp; ROI
        </h1>
        <p style="color: #475569; font-size: 1.08rem; line-height: 1.65;">
          Head-to-head comparison between <strong>${escapeHtml(colA.name)}</strong> (${escapeHtml(colA.city)}) and <strong>${escapeHtml(colB.name)}</strong> (${escapeHtml(colB.city)}) across 2-year fees, average &amp; median CTC, entrance cutoffs, NIRF rankings, and top corporate recruiters.
        </p>
        <p style="color: #64748B; font-size: 0.85rem; margin-top: 8px;">📅 Last Updated: December 3, 2026 • Source: NIRF &amp; Institutional Placement Reports</p>
      </header>

      <section style="margin-bottom: 30px;">
        <div style="overflow-x: auto; border: 1.5px solid #E2E8F0; border-radius: 12px;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.95rem;">
            <thead style="background: #0F172A; color: #FFFFFF;">
              <tr>
                <th style="padding: 14px 16px;">Comparison Metric</th>
                <th style="padding: 14px 16px; color: #38BDF8;">${escapeHtml(colA.shortName)}</th>
                <th style="padding: 14px 16px; color: #4ADE80;">${escapeHtml(colB.shortName)}</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #FFFFFF;">
                <td style="padding: 12px 16px; font-weight: 700;">Location</td>
                <td style="padding: 12px 16px;">${escapeHtml(colA.location)}</td>
                <td style="padding: 12px 16px;">${escapeHtml(colB.location)}</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #F8FAFC;">
                <td style="padding: 12px 16px; font-weight: 700;">Program &amp; Degree</td>
                <td style="padding: 12px 16px;">${escapeHtml(colA.programType)}</td>
                <td style="padding: 12px 16px;">${escapeHtml(colB.programType)}</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #FFFFFF;">
                <td style="padding: 12px 16px; font-weight: 700;">2-Year Total Fees</td>
                <td style="padding: 12px 16px; font-weight: 700; color: #2563EB;">${escapeHtml(colA.fees)}</td>
                <td style="padding: 12px 16px; font-weight: 700; color: #2563EB;">${escapeHtml(colB.fees)}</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #F8FAFC;">
                <td style="padding: 12px 16px; font-weight: 700;">Average CTC</td>
                <td style="padding: 12px 16px; font-weight: 700; color: #15803D;">${escapeHtml(colA.avgSalary)}</td>
                <td style="padding: 12px 16px; font-weight: 700; color: #15803D;">${escapeHtml(colB.avgSalary)}</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #FFFFFF;">
                <td style="padding: 12px 16px; font-weight: 700;">Median CTC</td>
                <td style="padding: 12px 16px;">${escapeHtml(colA.medianSalary || colA.avgSalary)}</td>
                <td style="padding: 12px 16px;">${escapeHtml(colB.medianSalary || colB.avgSalary)}</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #F8FAFC;">
                <td style="padding: 12px 16px; font-weight: 700;">Highest Package</td>
                <td style="padding: 12px 16px;">${escapeHtml(colA.highestSalary)}</td>
                <td style="padding: 12px 16px;">${escapeHtml(colB.highestSalary)}</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #FFFFFF;">
                <td style="padding: 12px 16px; font-weight: 700;">Expected Cutoff</td>
                <td style="padding: 12px 16px; font-weight: 600; color: #D97706;">${escapeHtml(cutoffA)}</td>
                <td style="padding: 12px 16px; font-weight: 600; color: #D97706;">${escapeHtml(cutoffB)}</td>
              </tr>
              <tr style="border-bottom: 1px solid #E2E8F0; background: #F8FAFC;">
                <td style="padding: 12px 16px; font-weight: 700;">NIRF Management Rank</td>
                <td style="padding: 12px 16px;">${colA.nirfRank ? '#' + colA.nirfRank : 'Top Tier'}</td>
                <td style="padding: 12px 16px;">${colB.nirfRank ? '#' + colB.nirfRank : 'Top Tier'}</td>
              </tr>
              <tr style="background: #FFFFFF;">
                <td style="padding: 12px 16px; font-weight: 700;">Top Recruiters</td>
                <td style="padding: 12px 16px; font-size: 0.88rem;">${escapeHtml((colA.topRecruiters || []).slice(0, 5).join(', '))}</td>
                <td style="padding: 12px 16px; font-size: 0.88rem;">${escapeHtml((colB.topRecruiters || []).slice(0, 5).join(', '))}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section style="background: #FAF5FF; border: 1.5px solid #D8B4FE; border-radius: 12px; padding: 22px; margin-bottom: 24px;">
        <h2 style="font-size: 1.3rem; font-weight: 800; color: #581C87; margin: 0 0 10px;">Which Should You Choose: ${escapeHtml(colA.shortName)} or ${escapeHtml(colB.shortName)}?</h2>
        <p style="color: #4C1D95; margin: 0 0 14px;">${escapeHtml(pair.verdict)}</p>
        <p style="color: #4C1D95; font-size: 0.95rem; margin: 0 0 14px;">
          When deciding between ${escapeHtml(colA.shortName)} (2-year fee ${escapeHtml(colA.fees)}, average CTC ${escapeHtml(colA.avgSalary)}) and ${escapeHtml(colB.shortName)} (2-year fee ${escapeHtml(colB.fees)}, average CTC ${escapeHtml(colB.avgSalary)}), weigh three practical factors: first-year post-MBA loan burden versus median salary, dominant recruiting sectors (consulting, finance, product management, or FMCG marketing), and long-term alumni network density in your target city.
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="/colleges/${colA.id}" style="padding: 9px 16px; background: #6B2CF5; color: #FFFFFF; border-radius: 8px; font-weight: 700; text-decoration: none;">${escapeHtml(colA.shortName)} Full Dossier &rarr;</a>
          <a href="/colleges/${colB.id}" style="padding: 9px 16px; background: #0F172A; color: #FFFFFF; border-radius: 8px; font-weight: 700; text-decoration: none;">${escapeHtml(colB.shortName)} Full Dossier &rarr;</a>
          <a href="/tools/cat-college-predictor" style="padding: 9px 16px; background: #FFFFFF; color: #4338CA; border-radius: 8px; font-weight: 700; text-decoration: none;">CAT Call Predictor</a>
          ${((colA.examsAccepted || []).includes('XAT') || (colB.examsAccepted || []).includes('XAT')) ? `<a href="/tools/xat-percentile-calculator" style="padding: 9px 16px; background: #FFFFFF; color: #BE123C; border-radius: 8px; font-weight: 700; text-decoration: none;">XAT Percentile Calculator</a>` : ''}
        </div>
      </section>

      <section style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; padding: 22px; margin-bottom: 24px;">
        <h2 style="font-size: 1.25rem; font-weight: 800; color: #0F172A; margin: 0 0 12px;">Frequently Asked Questions: ${escapeHtml(colA.shortName)} vs ${escapeHtml(colB.shortName)}</h2>
        <p style="margin: 0 0 10px;"><strong>Q: Which college has a lower fee structure and faster ROI payback?</strong><br />
        A: ${escapeHtml(colA.shortName)} charges ${escapeHtml(colA.fees)} with an average package of ${escapeHtml(colA.avgSalary)}, whereas ${escapeHtml(colB.shortName)} charges ${escapeHtml(colB.fees)} with an average package of ${escapeHtml(colB.avgSalary)}. Compare exact loan repayment timelines on our <a href="/programs/roi" style="color: #6B2CF5; font-weight: 600;">MBA ROI Calculator</a>.</p>
        <p style="margin: 0;"><strong>Q: Which entrance exams are accepted by ${escapeHtml(colA.shortName)} and ${escapeHtml(colB.shortName)}?</strong><br />
        A: ${escapeHtml(colA.shortName)} accepts ${escapeHtml((colA.examsAccepted || []).join(', '))} (${escapeHtml(cutoffA)}), while ${escapeHtml(colB.shortName)} accepts ${escapeHtml((colB.examsAccepted || []).join(', '))} (${escapeHtml(cutoffB)}).</p>
      </section>

      <section style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 20px;">
        <h2 style="font-size: 1.2rem; font-weight: 800; color: #0F172A; margin: 0 0 10px;">More B-School Comparisons</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          ${related.map(r => `<a href="/compare/${r.slug}" style="padding: 8px 14px; background: #FFFFFF; border: 1px solid #CBD5E1; border-radius: 8px; color: #6B2CF5; font-weight: 600; text-decoration: none;">${escapeHtml(r.slug.replace(/-vs-/g, ' vs ').toUpperCase())}</a>`).join('')}
        </div>
      </section>
    </main>
    ${COMMON_FOOTER}
  `;
}
