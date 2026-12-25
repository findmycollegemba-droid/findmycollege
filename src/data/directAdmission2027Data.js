/**
 * Direct MBA / PGDM Admission 2027 — College & Content Data
 *
 * IMPORTANT:
 * - Replace the dummy "Sample College" entries below with real college data before launch.
 * - Never invent or estimate fees, placements, eligibility, rankings, coupon codes, or links.
 * - Leave unknown/empty fields as null or '' — the UI will show "Contact counsellor" or hide them.
 */

export const DIRECT_ADMISSION_STEPS = [
  {
    step: 1,
    title: 'Shortlist Colleges & Check Eligibility',
    description: 'Filter colleges by your preferred city, budget, and accepted entrance exam (CAT, XAT, CMAT, MAT, SNAP, NMAT, GMAT).'
  },
  {
    step: 2,
    title: 'Apply Online or Request Counselling',
    description: 'Click Apply Now to visit the official application portal (with fee-waiver coupon where available) or submit the counselling form for guided assistance.'
  },
  {
    step: 3,
    title: 'Profile Evaluation & GD-PI / Interview',
    description: 'Complete your application and appear for the college’s selection process (PI / GD-PI) as per their admission schedule.'
  },
  {
    step: 4,
    title: 'Offer Letter & Seat Confirmation',
    description: 'Receive your admission offer directly from the college and complete fee payment before the deadline to confirm your seat.'
  }
];

export const DIRECT_ADMISSION_FAQS = [
  {
    question: 'What is Direct MBA / PGDM Admission 2027?',
    answer: 'Placeholder: Final FAQ content will be provided by the site owner. Direct admission pathways allow eligible candidates to apply to participating B-schools based on entrance exam scores, academic profile, and institute-level selection rounds.'
  },
  {
    question: 'Which entrance exams are accepted?',
    answer: 'Placeholder: Participating colleges accept national-level exams such as CAT, XAT, CMAT, MAT, SNAP, NMAT, and GMAT, depending on each institute’s eligibility criteria.'
  },
  {
    question: 'Are there any extra charges for counselling?',
    answer: 'Placeholder: No, profile evaluation and admission counselling through FindMyBSchool are completely free for students.'
  },
  {
    question: 'How do I use an application fee coupon code?',
    answer: 'Placeholder: Click "Get Coupon Code" on any eligible college card or detail panel, copy the code, and apply it on the college’s official application portal before checkout.'
  }
];

/**
 * Sample / Dummy College Entries
 * Remove all "Sample College" entries before production launch.
 *
 * Fee values are in Lakhs (INR), e.g., 10 = ₹10 Lakh, 8.5 = ₹8.5 Lakh.
 * Package values are in LPA (INR), e.g., 9.2 = ₹9.2 LPA.
 */
export const DIRECT_ADMISSION_COLLEGES = [
  {
    "name": "NDIM",
    "slug": "ndim",
    "region": "Delhi NCR",
    "city": "Delhi",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 14
      }
    ],
    "total_fee": 14,
    "application_fee": 1000,
    "average_package": 11.15,
    "highest_package": 17.3,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Delhi (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹11.15 LPA and highest offers up to ₹17.3 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Digital Marketing",
      "AIU Approved recognized management curriculum"
    ],
    "approvals": "AIU Approved",
    "apply_url": "https://admissions.ndimdelhi.org/",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Digital Marketing",
    "why_join": "NDIM in Delhi offers PGDM starting at ₹14 Lakh total fee and ₹11.15 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "DSB (Delhi School of Business)",
    "slug": "dsb",
    "region": "Delhi NCR",
    "city": "Delhi",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 12.5
      }
    ],
    "total_fee": 12.5,
    "application_fee": 1000,
    "average_package": 9.4,
    "highest_package": 24,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Delhi (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹9.4 LPA and highest offers up to ₹24 LPA",
      "Industry-focused specializations in Finance, Marketing, Operations & Analytics",
      "AIU Approved recognized management curriculum"
    ],
    "approvals": "AIU Approved",
    "apply_url": "https://admissions.dsb.edu.in/?_gl=1*d0bv4x*_ga*MTgxNTgxMjIxOC4xNzkxMjY2MTQw*_ga_XN3BS46K3S*czE3OTEyNjYxNDAkbzEkZzAkdDE3OTEyNjYxNDAkajYwJGwwJGgw*_ga_XBYH5BZKF9*czE3OTEyNjYxNDEkbzEkZzAkdDE3OTEyNjYxNDEkajYwJGwwJGgw&_ga=2.40044971.800317494.1791266142-1815812218.1791266140",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Finance, Marketing, Operations & Analytics",
    "why_join": "DSB (Delhi School of Business) in Delhi offers PGDM starting at ₹12.5 Lakh total fee and ₹9.4 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "FOSTIIMA",
    "slug": "fostiima",
    "region": "Delhi NCR",
    "city": "Delhi",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 11.95
      }
    ],
    "total_fee": 11.95,
    "application_fee": 1200,
    "average_package": 11.2,
    "highest_package": 30,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Delhi (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹11.2 LPA and highest offers up to ₹30 LPA",
      "Industry-focused specializations in Finance, Marketing, HR & Analytics (IIM Alumni Mentored)",
      "AIU Approved recognized management curriculum"
    ],
    "approvals": "AIU Approved",
    "apply_url": "https://www.fostiima.org/?source=123",
    "coupon_code": "FBSqnxtdogr",
    "coupon_benefit": "₹600 off on application fee",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Finance, Marketing, HR & Analytics (IIM Alumni Mentored)",
    "why_join": "FOSTIIMA in Delhi offers PGDM starting at ₹11.95 Lakh total fee and ₹11.2 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "FIIB",
    "slug": "fiib",
    "region": "Delhi NCR",
    "city": "Delhi",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 13.5
      }
    ],
    "total_fee": 13.5,
    "application_fee": 1500,
    "average_package": 9,
    "highest_package": 24,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Delhi (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹9 LPA and highest offers up to ₹24 LPA",
      "Industry-focused specializations in Finance, Marketing, Operations & Business Analytics",
      "AIU Approved recognized management curriculum"
    ],
    "approvals": "AIU Approved",
    "apply_url": "https://admissions.fiib.edu.in",
    "coupon_code": "27AKXDYC",
    "coupon_benefit": "₹0 off on application fee",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Finance, Marketing, Operations & Business Analytics",
    "why_join": "FIIB in Delhi offers PGDM starting at ₹13.5 Lakh total fee and ₹9 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "MABS",
    "slug": "mabs",
    "region": "Delhi NCR",
    "city": "Delhi",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 8.9
      }
    ],
    "total_fee": 8.9,
    "application_fee": 1200,
    "average_package": 8.05,
    "highest_package": 13.96,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Delhi (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹8.05 LPA and highest offers up to ₹13.96 LPA",
      "Industry-focused specializations in Finance, Marketing, Analytics & Consulting",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "https://apply.mabs.ac.in/",
    "coupon_code": "AC78JK53",
    "coupon_benefit": "₹600 off on application fee",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Finance, Marketing, Analytics & Consulting",
    "why_join": "MABS in Delhi offers PGDM starting at ₹8.9 Lakh total fee and ₹8.05 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Apeejay School of Management",
    "slug": "apeejay-school-of-management",
    "region": "Delhi NCR",
    "city": "Delhi",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 12.5
      }
    ],
    "total_fee": 12.5,
    "application_fee": null,
    "average_package": 8.5,
    "highest_package": 20.14,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Delhi (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹8.5 LPA and highest offers up to ₹20.14 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & International Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & International Business",
    "why_join": "Apeejay School of Management in Delhi offers PGDM starting at ₹12.5 Lakh total fee and ₹8.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "MERI",
    "slug": "meri",
    "region": "Delhi NCR",
    "city": "Delhi",
    "programs": [
      {
        "name": "Normal MBA",
        "type": "MBA",
        "total_fee": 4.11
      },
      {
        "name": "MBA + PGPM",
        "type": "MBA",
        "total_fee": 5.95
      },
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 8.1
      }
    ],
    "total_fee": 4.11,
    "application_fee": null,
    "average_package": 7.5,
    "highest_package": 14.56,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Delhi (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹7.5 LPA and highest offers up to ₹14.56 LPA",
      "Industry-focused specializations in Marketing, Finance, IT & International Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, IT & International Business",
    "why_join": "MERI in Delhi offers Normal MBA / MBA + PGPM / PGDM starting at ₹4.11 Lakh total fee and ₹7.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "IILM Lodhi Road",
    "slug": "iilm-lodhi-road",
    "region": "Delhi NCR",
    "city": "Delhi",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 14
      }
    ],
    "total_fee": 14,
    "application_fee": 1100,
    "average_package": 8.5,
    "highest_package": 20,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Delhi (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹8.5 LPA and highest offers up to ₹20 LPA",
      "Industry-focused specializations in Finance, Marketing, Entrepreneurship & Business Analytics",
      "AIU Approved recognized management curriculum"
    ],
    "approvals": "AIU Approved",
    "apply_url": "",
    "coupon_code": "IILM80",
    "coupon_benefit": "80% off on application fee",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Finance, Marketing, Entrepreneurship & Business Analytics",
    "why_join": "IILM Lodhi Road in Delhi offers PGDM starting at ₹14 Lakh total fee and ₹8.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Jaipuria School of Business",
    "slug": "jaipuria-school-of-business",
    "region": "Delhi NCR",
    "city": "Ghaziabad",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 9.2
      }
    ],
    "total_fee": 9.2,
    "application_fee": null,
    "average_package": 8.61,
    "highest_package": 26.7,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Ghaziabad (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹8.61 LPA and highest offers up to ₹26.7 LPA",
      "Industry-focused specializations in Marketing, Finance, Business Analytics & Operations",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, Business Analytics & Operations",
    "why_join": "Jaipuria School of Business in Ghaziabad offers PGDM starting at ₹9.2 Lakh total fee and ₹8.61 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Jaipuria School of Management Ghaziabad",
    "slug": "jaipuria-ghz",
    "region": "Delhi NCR",
    "city": "Ghaziabad",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 5.25
      }
    ],
    "total_fee": 5.25,
    "application_fee": null,
    "average_package": 6.5,
    "highest_package": 17.5,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Ghaziabad (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹6.5 LPA and highest offers up to ₹17.5 LPA",
      "Industry-focused specializations in Marketing, Finance, Business Analytics & Operations",
      "AIU Approved recognized management curriculum"
    ],
    "approvals": "AIU Approved",
    "apply_url": "https://jsb.jaipuria.edu.in/lp?utm_source=advik&utm_medium=&utm_campaign=",
    "coupon_code": "JSB/ACP/004",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, Business Analytics & Operations",
    "why_join": "Jaipuria School of Management Ghaziabad in Ghaziabad offers MBA starting at ₹5.25 Lakh total fee and ₹6.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "I.T.S Ghaziabad",
    "slug": "its-ghz",
    "region": "Delhi NCR",
    "city": "Ghaziabad",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 2
      },
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 6.9
      }
    ],
    "total_fee": 2,
    "application_fee": null,
    "average_package": 8.3,
    "highest_package": 30.86,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Ghaziabad (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹8.3 LPA and highest offers up to ₹30.86 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Business Analytics",
    "why_join": "I.T.S Ghaziabad in Ghaziabad offers MBA / PGDM starting at ₹2 Lakh total fee and ₹8.3 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Jaipuria Institute of Management Noida",
    "slug": "jaipuria-institute-of-management",
    "region": "Delhi NCR",
    "city": "Noida",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 16.5
      }
    ],
    "total_fee": 16.5,
    "application_fee": 1000,
    "average_package": 11.08,
    "highest_package": 27,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Noida (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹11.08 LPA and highest offers up to ₹27 LPA",
      "Industry-focused specializations in Marketing, Finance, Business Analytics & Operations",
      "AIU Approved recognized management curriculum"
    ],
    "approvals": "AIU Approved",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, Business Analytics & Operations",
    "why_join": "Jaipuria Institute of Management Noida in Noida offers PGDM starting at ₹16.5 Lakh total fee and ₹11.08 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Asian Business School (ABS) Noida",
    "slug": "asian-business-school",
    "region": "Delhi NCR",
    "city": "Noida",
    "programs": [
      {
        "name": "PGDM Pro",
        "type": "PGDM",
        "total_fee": 9.9
      }
    ],
    "total_fee": 9.9,
    "application_fee": null,
    "average_package": 8.03,
    "highest_package": 36.64,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Noida (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹8.03 LPA and highest offers up to ₹36.64 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Business Analytics",
      "AIU Approved recognized management curriculum"
    ],
    "approvals": "AIU Approved",
    "apply_url": "https://admissions.abs.edu.in/portal/av-edtech",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Business Analytics",
    "why_join": "Asian Business School (ABS) Noida in Noida offers PGDM Pro starting at ₹9.9 Lakh total fee and ₹8.03 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Hierank Business School",
    "slug": "hierank-business-school",
    "region": "Delhi NCR",
    "city": "Noida",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 3.98
      }
    ],
    "total_fee": 3.98,
    "application_fee": null,
    "average_package": 4.5,
    "highest_package": 18,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Noida (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹4.5 LPA and highest offers up to ₹18 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Business Analytics",
    "why_join": "Hierank Business School in Noida offers MBA starting at ₹3.98 Lakh total fee and ₹4.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "GL Bajaj",
    "slug": "gl-bajaj",
    "region": "Delhi NCR",
    "city": "Greater Noida",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 7.95
      }
    ],
    "total_fee": 7.95,
    "application_fee": null,
    "average_package": 10.5,
    "highest_package": 23,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Greater Noida (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹10.5 LPA and highest offers up to ₹23 LPA",
      "Industry-focused specializations in Marketing, Finance, IT & Business Analytics",
      "AIU Approved recognized management curriculum"
    ],
    "approvals": "AIU Approved",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, IT & Business Analytics",
    "why_join": "GL Bajaj in Greater Noida offers PGDM starting at ₹7.95 Lakh total fee and ₹10.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "GNIOT",
    "slug": "gniot",
    "region": "Delhi NCR",
    "city": "Greater Noida",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 4.95
      },
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 8.55
      }
    ],
    "total_fee": 4.95,
    "application_fee": null,
    "average_package": 6.5,
    "highest_package": 16.02,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Greater Noida (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹6.5 LPA and highest offers up to ₹16.02 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Business Analytics",
    "why_join": "GNIOT in Greater Noida offers MBA / PGDM starting at ₹4.95 Lakh total fee and ₹6.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Accurate Institute of Management",
    "slug": "accurate",
    "region": "Delhi NCR",
    "city": "Greater Noida",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 3
      },
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 6.95
      }
    ],
    "total_fee": 3,
    "application_fee": null,
    "average_package": 7.8,
    "highest_package": 18,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Greater Noida (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹7.8 LPA and highest offers up to ₹18 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Business Analytics",
    "why_join": "Accurate Institute of Management in Greater Noida offers MBA / PGDM starting at ₹3 Lakh total fee and ₹7.8 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "IBI Greater Noida",
    "slug": "ibi",
    "region": "Delhi NCR",
    "city": "Greater Noida",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 10.95
      }
    ],
    "total_fee": 10.95,
    "application_fee": 1200,
    "average_package": 12,
    "highest_package": 19,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Greater Noida (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹12 LPA and highest offers up to ₹19 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "https://ibusinessinstitute.nopaperforms.com/",
    "coupon_code": "DVMO368856",
    "coupon_benefit": "₹1200 off on application fee",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Business Analytics",
    "why_join": "IBI Greater Noida in Greater Noida offers PGDM starting at ₹10.95 Lakh total fee and ₹12 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "NIET",
    "slug": "niet",
    "region": "Delhi NCR",
    "city": "Greater Noida",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 7.38
      }
    ],
    "total_fee": 7.38,
    "application_fee": null,
    "average_package": 7.5,
    "highest_package": 12,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Greater Noida (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹7.5 LPA and highest offers up to ₹12 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Business Analytics",
      "AIU Approved recognized management curriculum"
    ],
    "approvals": "AIU Approved",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Business Analytics",
    "why_join": "NIET in Greater Noida offers PGDM starting at ₹7.38 Lakh total fee and ₹7.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Bennett University",
    "slug": "bennett-university",
    "region": "Delhi NCR",
    "city": "Greater Noida",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 12
      }
    ],
    "total_fee": 12,
    "application_fee": null,
    "average_package": 7.57,
    "highest_package": 25,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Greater Noida (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹7.57 LPA and highest offers up to ₹25 LPA",
      "Industry-focused specializations in Business Analytics, Finance, Marketing & Media Management",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Business Analytics, Finance, Marketing & Media Management",
    "why_join": "Bennett University in Greater Noida offers MBA starting at ₹12 Lakh total fee and ₹7.57 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "IILM Greater Noida",
    "slug": "iilm-greater-noida",
    "region": "Delhi NCR",
    "city": "Greater Noida",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 12.4
      }
    ],
    "total_fee": 12.4,
    "application_fee": 1100,
    "average_package": 8,
    "highest_package": 26,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Greater Noida (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹8 LPA and highest offers up to ₹26 LPA",
      "Industry-focused specializations in Finance, Marketing, Entrepreneurship & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "IILM80",
    "coupon_benefit": "80% off on application fee",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Finance, Marketing, Entrepreneurship & Business Analytics",
    "why_join": "IILM Greater Noida in Greater Noida offers MBA starting at ₹12.4 Lakh total fee and ₹8 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Lloyd Business School",
    "slug": "lloyd",
    "region": "Delhi NCR",
    "city": "Greater Noida",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 4
      },
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 8.5
      }
    ],
    "total_fee": 4,
    "application_fee": null,
    "average_package": 7.22,
    "highest_package": 24.8,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Greater Noida (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹7.22 LPA and highest offers up to ₹24.8 LPA",
      "Industry-focused specializations in Supply Chain Management, HR, BFSI & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Supply Chain Management, HR, BFSI & Business Analytics",
    "why_join": "Lloyd Business School in Greater Noida offers MBA / PGDM starting at ₹4 Lakh total fee and ₹7.22 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "SOIL Gurgaon",
    "slug": "soil",
    "region": "Delhi NCR",
    "city": "Gurugram",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 17.2
      },
      {
        "name": "PGPM",
        "type": "PGDM",
        "total_fee": 17.2
      }
    ],
    "total_fee": 17.2,
    "application_fee": 2000,
    "average_package": 11.83,
    "highest_package": 24.8,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Gurugram (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹11.83 LPA and highest offers up to ₹24.8 LPA",
      "Industry-focused specializations in Business Design, HR Leadership & Marketing",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "https://app.soil.edu.in/pgdm?utm_source=DIVI+Group&utm_medium=CP&utm_campaign=2027-29&utm_term=PGDM",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Business Design, HR Leadership & Marketing",
    "why_join": "SOIL Gurgaon in Gurugram offers PGDM / PGPM starting at ₹17.2 Lakh total fee and ₹11.83 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "BML Munjal University",
    "slug": "bml-munjal",
    "region": "Delhi NCR",
    "city": "Gurugram",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 15.1
      }
    ],
    "total_fee": 15.1,
    "application_fee": 2000,
    "average_package": 8.5,
    "highest_package": 17,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Gurugram (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹8.5 LPA and highest offers up to ₹17 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "https://bit.ly/4yLT6mj",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Business Analytics",
    "why_join": "BML Munjal University in Gurugram offers MBA starting at ₹15.1 Lakh total fee and ₹8.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "IILM Gurgaon",
    "slug": "iilm-gurgaon",
    "region": "Delhi NCR",
    "city": "Gurugram",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 12.9
      }
    ],
    "total_fee": 12.9,
    "application_fee": 1100,
    "average_package": 7.46,
    "highest_package": 26,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Gurugram (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹7.46 LPA and highest offers up to ₹26 LPA",
      "Industry-focused specializations in Finance, Marketing, Entrepreneurship & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "IILM80",
    "coupon_benefit": "80% off on application fee",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Finance, Marketing, Entrepreneurship & Business Analytics",
    "why_join": "IILM Gurgaon in Gurugram offers MBA starting at ₹12.9 Lakh total fee and ₹7.46 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "IBMR Gurgaon",
    "slug": "ibmr-gurgaon",
    "region": "Delhi NCR",
    "city": "Gurugram",
    "programs": [
      {
        "name": "MBA + PGDM",
        "type": "MBA",
        "total_fee": 6.6
      },
      {
        "name": "PGDM 4.0",
        "type": "PGDM",
        "total_fee": 8.4
      }
    ],
    "total_fee": 6.6,
    "application_fee": null,
    "average_package": 9,
    "highest_package": 21,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Gurugram (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹9 LPA and highest offers up to ₹21 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "https://ibmr.edumarshal.com/IBMREnquiryForm?guid=9b55d86a-5675-44ef-9943-d2905c516577",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Business Analytics",
    "why_join": "IBMR Gurgaon in Gurugram offers MBA + PGDM / PGDM 4.0 starting at ₹6.6 Lakh total fee and ₹9 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "ISBS Gurgaon",
    "slug": "isbs",
    "region": "Delhi NCR",
    "city": "Gurugram",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 4.95
      }
    ],
    "total_fee": 4.95,
    "application_fee": null,
    "average_package": 6.35,
    "highest_package": 12.8,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Gurugram (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹6.35 LPA and highest offers up to ₹12.8 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "https://isbsgurgaon.com/form",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Business Analytics",
    "why_join": "ISBS Gurgaon in Gurugram offers MBA starting at ₹4.95 Lakh total fee and ₹6.35 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "JKBS Gurgaon",
    "slug": "jkbs-gurgaon",
    "region": "Delhi NCR",
    "city": "Gurugram",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 9.13
      }
    ],
    "total_fee": 9.13,
    "application_fee": null,
    "average_package": 7,
    "highest_package": 24,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Gurugram (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹7 LPA and highest offers up to ₹24 LPA",
      "Industry-focused specializations in Fintech, Business Intelligence, Marketing & Finance",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Fintech, Business Intelligence, Marketing & Finance",
    "why_join": "JKBS Gurgaon in Gurugram offers PGDM starting at ₹9.13 Lakh total fee and ₹7 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Amity University Gurgaon",
    "slug": "amity-university-gurgaon",
    "region": "Delhi NCR",
    "city": "Gurugram",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 11.64
      }
    ],
    "total_fee": 11.64,
    "application_fee": null,
    "average_package": 5.8,
    "highest_package": 22.4,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Gurugram (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹5.8 LPA and highest offers up to ₹22.4 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & International Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & International Business",
    "why_join": "Amity University Gurgaon in Gurugram offers MBA starting at ₹11.64 Lakh total fee and ₹5.8 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Manav Rachna",
    "slug": "manav-rachna",
    "region": "Delhi NCR",
    "city": "Faridabad",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 5.5
      }
    ],
    "total_fee": 5.5,
    "application_fee": null,
    "average_package": 5.5,
    "highest_package": 10.5,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Faridabad (Delhi NCR) with strong corporate connectivity",
      "Placement track record with average package of ₹5.5 LPA and highest offers up to ₹10.5 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Business Analytics",
    "why_join": "Manav Rachna in Faridabad offers MBA starting at ₹5.5 Lakh total fee and ₹5.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Doon Business School",
    "slug": "doon-business-school",
    "region": "Dehradun",
    "city": "Dehradun",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 9.6
      }
    ],
    "total_fee": 9.6,
    "application_fee": null,
    "average_package": 8.7,
    "highest_package": 40,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Dehradun with strong corporate connectivity",
      "Placement track record with average package of ₹8.7 LPA and highest offers up to ₹40 LPA",
      "Industry-focused specializations in Business Analytics, International Business, Finance & Marketing",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Business Analytics, International Business, Finance & Marketing",
    "why_join": "Doon Business School in Dehradun offers MBA starting at ₹9.6 Lakh total fee and ₹8.7 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "UPES Dehradun",
    "slug": "upes-dehradun",
    "region": "Dehradun",
    "city": "Dehradun",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 16.5
      }
    ],
    "total_fee": 16.5,
    "application_fee": null,
    "average_package": 8,
    "highest_package": 29,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Dehradun with strong corporate connectivity",
      "Placement track record with average package of ₹8 LPA and highest offers up to ₹29 LPA",
      "Industry-focused specializations in Energy & Power, Logistics & Supply Chain, Finance & Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Energy & Power, Logistics & Supply Chain, Finance & Analytics",
    "why_join": "UPES Dehradun in Dehradun offers MBA starting at ₹16.5 Lakh total fee and ₹8 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "RIT Roorkee",
    "slug": "rit-roorkee",
    "region": "Roorkee",
    "city": "Roorkee",
    "programs": [
      {
        "name": "MBA ++",
        "type": "MBA",
        "total_fee": 3.5
      },
      {
        "name": "MBA Global",
        "type": "MBA",
        "total_fee": 5.2
      }
    ],
    "total_fee": 3.5,
    "application_fee": null,
    "average_package": 8,
    "highest_package": 22,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Roorkee with strong corporate connectivity",
      "Placement track record with average package of ₹8 LPA and highest offers up to ₹22 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Operations",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Operations",
    "why_join": "RIT Roorkee in Roorkee offers MBA ++ / MBA Global starting at ₹3.5 Lakh total fee and ₹8 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Quantum University Roorkee",
    "slug": "quantum-university-roorkee",
    "region": "Roorkee",
    "city": "Roorkee",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 4.3
      }
    ],
    "total_fee": 4.3,
    "application_fee": null,
    "average_package": 6,
    "highest_package": 33.5,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Roorkee with strong corporate connectivity",
      "Placement track record with average package of ₹6 LPA and highest offers up to ₹33.5 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Supply Chain",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Supply Chain",
    "why_join": "Quantum University Roorkee in Roorkee offers MBA starting at ₹4.3 Lakh total fee and ₹6 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Chandigarh University, Mohali",
    "slug": "chandigarh-university",
    "region": "Chandigarh & Punjab",
    "city": "Chandigarh / Punjab",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 7.2
      }
    ],
    "total_fee": 7.2,
    "application_fee": null,
    "average_package": 6.5,
    "highest_package": 28,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Chandigarh / Punjab (Chandigarh & Punjab) with strong corporate connectivity",
      "Placement track record with average package of ₹6.5 LPA and highest offers up to ₹28 LPA",
      "Industry-focused specializations in Fintech & AI, Applied Finance, Marketing & Global Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Fintech & AI, Applied Finance, Marketing & Global Business",
    "why_join": "Chandigarh University, Mohali in Chandigarh / Punjab offers MBA starting at ₹7.2 Lakh total fee and ₹6.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Lovely Professional University (LPU)",
    "slug": "lovely-professional-university-lpu",
    "region": "Chandigarh & Punjab",
    "city": "Chandigarh / Punjab",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 8.8
      }
    ],
    "total_fee": 8.8,
    "application_fee": null,
    "average_package": 8.5,
    "highest_package": 49.46,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Chandigarh / Punjab (Chandigarh & Punjab) with strong corporate connectivity",
      "Placement track record with average package of ₹8.5 LPA and highest offers up to ₹49.46 LPA",
      "Industry-focused specializations in Business Analytics, Financial Markets, Marketing & HR",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Business Analytics, Financial Markets, Marketing & HR",
    "why_join": "Lovely Professional University (LPU) in Chandigarh / Punjab offers MBA starting at ₹8.8 Lakh total fee and ₹8.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Amity University Mohali",
    "slug": "amity-university-mohali",
    "region": "Chandigarh & Punjab",
    "city": "Chandigarh / Punjab",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 9.02
      }
    ],
    "total_fee": 9.02,
    "application_fee": null,
    "average_package": 7.5,
    "highest_package": 25,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Chandigarh / Punjab (Chandigarh & Punjab) with strong corporate connectivity",
      "Placement track record with average package of ₹7.5 LPA and highest offers up to ₹25 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & International Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & International Business",
    "why_join": "Amity University Mohali in Chandigarh / Punjab offers MBA starting at ₹9.02 Lakh total fee and ₹7.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Poornima GCEC",
    "slug": "poornima-gcec",
    "region": "Jaipur",
    "city": "Jaipur",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 6.2
      }
    ],
    "total_fee": 6.2,
    "application_fee": null,
    "average_package": 10,
    "highest_package": 18,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Jaipur with strong corporate connectivity",
      "Placement track record with average package of ₹10 LPA and highest offers up to ₹18 LPA",
      "Industry-focused specializations in Entrepreneurship, Marketing, Finance & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Entrepreneurship, Marketing, Finance & Business Analytics",
    "why_join": "Poornima GCEC in Jaipur offers MBA starting at ₹6.2 Lakh total fee and ₹10 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "JECRC University",
    "slug": "jecrc-university",
    "region": "Jaipur",
    "city": "Jaipur",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 4.5
      }
    ],
    "total_fee": 4.5,
    "application_fee": null,
    "average_package": 6.45,
    "highest_package": 33,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Jaipur with strong corporate connectivity",
      "Placement track record with average package of ₹6.45 LPA and highest offers up to ₹33 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Data Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Data Analytics",
    "why_join": "JECRC University in Jaipur offers MBA starting at ₹4.5 Lakh total fee and ₹6.45 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Poddar Group of Institutions",
    "slug": "podar",
    "region": "Jaipur",
    "city": "Jaipur",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 3.4
      },
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 5.7
      },
      {
        "name": "PGDM Global",
        "type": "PGDM",
        "total_fee": 7.55
      }
    ],
    "total_fee": 3.4,
    "application_fee": null,
    "average_package": 8.5,
    "highest_package": 24,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Jaipur with strong corporate connectivity",
      "Placement track record with average package of ₹8.5 LPA and highest offers up to ₹24 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Operations",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Operations",
    "why_join": "Poddar Group of Institutions in Jaipur offers MBA / PGDM / PGDM Global starting at ₹3.4 Lakh total fee and ₹8.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Jagannath University Jaipur",
    "slug": "jagannath-university-jaipur",
    "region": "Jaipur",
    "city": "Jaipur",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 3.98
      }
    ],
    "total_fee": 3.98,
    "application_fee": null,
    "average_package": 5.5,
    "highest_package": 12,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Jaipur with strong corporate connectivity",
      "Placement track record with average package of ₹5.5 LPA and highest offers up to ₹12 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Banking",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Banking",
    "why_join": "Jagannath University Jaipur in Jaipur offers MBA starting at ₹3.98 Lakh total fee and ₹5.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "FMS-IRM Jaipur",
    "slug": "fms-irm-jaipur",
    "region": "Jaipur",
    "city": "Jaipur",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 8.5
      }
    ],
    "total_fee": 8.5,
    "application_fee": null,
    "average_package": 7.25,
    "highest_package": 22,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Jaipur with strong corporate connectivity",
      "Placement track record with average package of ₹7.25 LPA and highest offers up to ₹22 LPA",
      "Industry-focused specializations in Rural Management, Marketing, Finance & Agri-Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Rural Management, Marketing, Finance & Agri-Business",
    "why_join": "FMS-IRM Jaipur in Jaipur offers PGDM starting at ₹8.5 Lakh total fee and ₹7.25 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "IILM Jaipur",
    "slug": "iilm-jaipur",
    "region": "Jaipur",
    "city": "Jaipur",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 6.6
      }
    ],
    "total_fee": 6.6,
    "application_fee": null,
    "average_package": 6.5,
    "highest_package": 24,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Jaipur with strong corporate connectivity",
      "Placement track record with average package of ₹6.5 LPA and highest offers up to ₹24 LPA",
      "Industry-focused specializations in Finance, Marketing, Entrepreneurship & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Finance, Marketing, Entrepreneurship & Business Analytics",
    "why_join": "IILM Jaipur in Jaipur offers PGDM starting at ₹6.6 Lakh total fee and ₹6.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Amity University Jaipur",
    "slug": "amity-university-jaipur",
    "region": "Jaipur",
    "city": "Jaipur",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 8.92
      }
    ],
    "total_fee": 8.92,
    "application_fee": null,
    "average_package": 5.5,
    "highest_package": 12,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Jaipur with strong corporate connectivity",
      "Placement track record with average package of ₹5.5 LPA and highest offers up to ₹12 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & International Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & International Business",
    "why_join": "Amity University Jaipur in Jaipur offers MBA starting at ₹8.92 Lakh total fee and ₹5.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Jaipuria Institute of Management Jaipur",
    "slug": "jaipuria-institute-of-management-jaipur",
    "region": "Jaipur",
    "city": "Jaipur",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 14.75
      }
    ],
    "total_fee": 14.75,
    "application_fee": null,
    "average_package": 11.08,
    "highest_package": 24.11,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Jaipur with strong corporate connectivity",
      "Placement track record with average package of ₹11.08 LPA and highest offers up to ₹24.11 LPA",
      "Industry-focused specializations in Marketing, Finance, Business Analytics & Operations",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, Business Analytics & Operations",
    "why_join": "Jaipuria Institute of Management Jaipur in Jaipur offers PGDM starting at ₹14.75 Lakh total fee and ₹11.08 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "IIBS Bengaluru",
    "slug": "iibs-bengaluru",
    "region": "Bengaluru",
    "city": "Bengaluru",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 9.5
      },
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 9.5
      }
    ],
    "total_fee": 9.5,
    "application_fee": null,
    "average_package": 11.2,
    "highest_package": 72,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Bengaluru with strong corporate connectivity",
      "Placement track record with average package of ₹11.2 LPA and highest offers up to ₹72 LPA",
      "Industry-focused specializations in Business Analytics, Finance, Marketing & Entrepreneurship",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Business Analytics, Finance, Marketing & Entrepreneurship",
    "why_join": "IIBS Bengaluru in Bengaluru offers MBA / PGDM starting at ₹9.5 Lakh total fee and ₹11.2 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "RCM Bengaluru",
    "slug": "rcm-bengaluru",
    "region": "Bengaluru",
    "city": "Bengaluru",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 8.8
      }
    ],
    "total_fee": 8.8,
    "application_fee": null,
    "average_package": 8.25,
    "highest_package": 44,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Bengaluru with strong corporate connectivity",
      "Placement track record with average package of ₹8.25 LPA and highest offers up to ₹44 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Global Immersion",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Global Immersion",
    "why_join": "RCM Bengaluru in Bengaluru offers PGDM starting at ₹8.8 Lakh total fee and ₹8.25 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "GIBS Business School",
    "slug": "gibs-business-school",
    "region": "Bengaluru",
    "city": "Bengaluru",
    "programs": [
      {
        "name": "PGDM with International Study Tour (AICTE Approved) + PGPIRE + CPMP",
        "type": "PGDM",
        "total_fee": 12.6
      },
      {
        "name": "PGDM (AICTE Approved) + PGPIRE + CPMP",
        "type": "PGDM",
        "total_fee": 11.6
      },
      {
        "name": "MBA (Bangalore University Approved) + PGPIRE + CPMP",
        "type": "MBA",
        "total_fee": 11.6
      },
      {
        "name": "MBA with International Study Tour (Bangalore University Approved) + PGPIRE + CPMP",
        "type": "MBA",
        "total_fee": 12.6
      }
    ],
    "total_fee": 11.6,
    "application_fee": null,
    "average_package": 8.4,
    "highest_package": 21,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Bengaluru with strong corporate connectivity",
      "Placement track record with average package of ₹8.4 LPA and highest offers up to ₹21 LPA",
      "Industry-focused specializations in Innovation & Entrepreneurship, Marketing, Finance & Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Innovation & Entrepreneurship, Marketing, Finance & Analytics",
    "why_join": "GIBS Business School in Bengaluru offers PGDM with International Study Tour (AICTE Approved) + PGPIRE + CPMP / PGDM (AICTE Approved) + PGPIRE + CPMP / MBA (Bangalore University Approved) + PGPIRE + CPMP / MBA with International Study Tour (Bangalore University Approved) + PGPIRE + CPMP starting at ₹11.6 Lakh total fee and ₹8.4 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "ISME Bengaluru",
    "slug": "isme-bengaluru",
    "region": "Bengaluru",
    "city": "Bengaluru",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 11.25
      }
    ],
    "total_fee": 11.25,
    "application_fee": null,
    "average_package": 8.5,
    "highest_package": 18,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Bengaluru with strong corporate connectivity",
      "Placement track record with average package of ₹8.5 LPA and highest offers up to ₹18 LPA",
      "Industry-focused specializations in Marketing, Finance, Business Analytics & HR",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, Business Analytics & HR",
    "why_join": "ISME Bengaluru in Bengaluru offers PGDM starting at ₹11.25 Lakh total fee and ₹8.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Alliance University",
    "slug": "alliance-university",
    "region": "Bengaluru",
    "city": "Bengaluru",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 16
      }
    ],
    "total_fee": 16,
    "application_fee": null,
    "average_package": 7.8,
    "highest_package": 36,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Bengaluru with strong corporate connectivity",
      "Placement track record with average package of ₹7.8 LPA and highest offers up to ₹36 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Operations",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Operations",
    "why_join": "Alliance University in Bengaluru offers MBA starting at ₹16 Lakh total fee and ₹7.8 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Amity University Bengaluru",
    "slug": "amity-university-bengaluru",
    "region": "Bengaluru",
    "city": "Bengaluru",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 11.52
      }
    ],
    "total_fee": 11.52,
    "application_fee": null,
    "average_package": 7,
    "highest_package": 23,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Bengaluru with strong corporate connectivity",
      "Placement track record with average package of ₹7 LPA and highest offers up to ₹23 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & International Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & International Business",
    "why_join": "Amity University Bengaluru in Bengaluru offers MBA starting at ₹11.52 Lakh total fee and ₹7 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "UBS Mumbai",
    "slug": "ubs-mumbai",
    "region": "Mumbai",
    "city": "Mumbai",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 11.08
      }
    ],
    "total_fee": 11.08,
    "application_fee": null,
    "average_package": 9,
    "highest_package": 24,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Mumbai with strong corporate connectivity",
      "Placement track record with average package of ₹9 LPA and highest offers up to ₹24 LPA",
      "Industry-focused specializations in AI-Integrated Management, Finance, Marketing & Global Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "AI-Integrated Management, Finance, Marketing & Global Business",
    "why_join": "UBS Mumbai in Mumbai offers MBA starting at ₹11.08 Lakh total fee and ₹9 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "ITM Business School",
    "slug": "itm-business-school",
    "region": "Mumbai",
    "city": "Mumbai",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 11.95
      }
    ],
    "total_fee": 11.95,
    "application_fee": null,
    "average_package": 8.65,
    "highest_package": 21,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Mumbai with strong corporate connectivity",
      "Placement track record with average package of ₹8.65 LPA and highest offers up to ₹21 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & FinTech",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & FinTech",
    "why_join": "ITM Business School in Mumbai offers MBA starting at ₹11.95 Lakh total fee and ₹8.65 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "ATLAS SkillTech University",
    "slug": "atlas-skilltech-university",
    "region": "Mumbai",
    "city": "Mumbai",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 12
      }
    ],
    "total_fee": 12,
    "application_fee": null,
    "average_package": 8,
    "highest_package": 14.5,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Mumbai with strong corporate connectivity",
      "Placement track record with average package of ₹8 LPA and highest offers up to ₹14.5 LPA",
      "Industry-focused specializations in Entrepreneurship, Design Thinking, Marketing & Finance",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Entrepreneurship, Design Thinking, Marketing & Finance",
    "why_join": "ATLAS SkillTech University in Mumbai offers MBA starting at ₹12 Lakh total fee and ₹8 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "JS Kothari",
    "slug": "js-kothari",
    "region": "Mumbai",
    "city": "Mumbai",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 7
      }
    ],
    "total_fee": 7,
    "application_fee": null,
    "average_package": 6.15,
    "highest_package": 17.68,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Mumbai with strong corporate connectivity",
      "Placement track record with average package of ₹6.15 LPA and highest offers up to ₹17.68 LPA",
      "Industry-focused specializations in Finance, Marketing, HR & Operations",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Finance, Marketing, HR & Operations",
    "why_join": "JS Kothari in Mumbai offers PGDM starting at ₹7 Lakh total fee and ₹6.15 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Amity University Mumbai",
    "slug": "amity-university-mumbai",
    "region": "Mumbai",
    "city": "Mumbai",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 16
      }
    ],
    "total_fee": 16,
    "application_fee": null,
    "average_package": 7,
    "highest_package": 28,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Mumbai with strong corporate connectivity",
      "Placement track record with average package of ₹7 LPA and highest offers up to ₹28 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & International Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & International Business",
    "why_join": "Amity University Mumbai in Mumbai offers MBA starting at ₹16 Lakh total fee and ₹7 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "ISMS Pune",
    "slug": "isms-pune",
    "region": "Pune",
    "city": "Pune",
    "programs": [
      {
        "name": "MBA PGP",
        "type": "MBA",
        "total_fee": 7.5
      },
      {
        "name": "PGDM with International Tour",
        "type": "PGDM",
        "total_fee": 8.4
      },
      {
        "name": "PGDM with UK Immersion Program",
        "type": "PGDM",
        "total_fee": 11.5
      },
      {
        "name": "Global MBA",
        "type": "MBA",
        "total_fee": 20,
        "fee_display": "₹4,60,000 + £14,000"
      }
    ],
    "total_fee": 7.5,
    "application_fee": null,
    "average_package": 7.5,
    "highest_package": 19,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Pune with strong corporate connectivity",
      "Placement track record with average package of ₹7.5 LPA and highest offers up to ₹19 LPA",
      "Industry-focused specializations in International Business, Marketing, Finance & AI Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "International Business, Marketing, Finance & AI Analytics",
    "why_join": "ISMS Pune in Pune offers MBA PGP / PGDM with International Tour / PGDM with UK Immersion Program / Global MBA starting at ₹7.5 Lakh total fee and ₹7.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "RIIM Pune",
    "slug": "riim-pune",
    "region": "Pune",
    "city": "Pune",
    "programs": [
      {
        "name": "PGDM – IBEP (Dubai)",
        "type": "PGDM",
        "total_fee": 8.96
      },
      {
        "name": "PGDM + SAP (The RIIM-CXO Programme)",
        "type": "PGDM",
        "total_fee": 11.66
      },
      {
        "name": "PGDM + Wealth Management (The RIIM-CXO Programme)",
        "type": "PGDM",
        "total_fee": 9.95
      },
      {
        "name": "PGDM + Agri-Business Management (ABM)",
        "type": "PGDM",
        "total_fee": 7.43
      },
      {
        "name": "PGDM + Pharmaceutical Management (Pharma)",
        "type": "PGDM",
        "total_fee": 7.43
      },
      {
        "name": "Global MBA – Dubai (UAE)",
        "type": "MBA",
        "total_fee": 19,
        "fee_display": "AED 86,500"
      },
      {
        "name": "Global MBA – University of South Wales (UK)",
        "type": "MBA",
        "total_fee": 14.5
      }
    ],
    "total_fee": 7.43,
    "application_fee": null,
    "average_package": 7.5,
    "highest_package": 24,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Pune with strong corporate connectivity",
      "Placement track record with average package of ₹7.5 LPA and highest offers up to ₹24 LPA",
      "Industry-focused specializations in Marketing, Finance, Business Analytics & International Exposure",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, Business Analytics & International Exposure",
    "why_join": "RIIM Pune in Pune offers PGDM – IBEP (Dubai) / PGDM + SAP (The RIIM-CXO Programme) / PGDM + Wealth Management (The RIIM-CXO Programme) / PGDM + Agri-Business Management (ABM) / PGDM + Pharmaceutical Management (Pharma) / Global MBA – Dubai (UAE) / Global MBA – University of South Wales (UK) starting at ₹7.43 Lakh total fee and ₹7.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Lexicon MILE",
    "slug": "lexicon-mile",
    "region": "Pune",
    "city": "Pune",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 6.95
      },
      {
        "name": "Global MBA",
        "type": "MBA",
        "total_fee": 6.95
      }
    ],
    "total_fee": 6.95,
    "application_fee": null,
    "average_package": 8.25,
    "highest_package": 19,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Pune with strong corporate connectivity",
      "Placement track record with average package of ₹8.25 LPA and highest offers up to ₹19 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Global MBA",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Global MBA",
    "why_join": "Lexicon MILE in Pune offers PGDM / Global MBA starting at ₹6.95 Lakh total fee and ₹8.25 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Dr. D. Y. Patil B-School",
    "slug": "dy-patil-pune",
    "region": "Pune",
    "city": "Pune",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 8.7
      }
    ],
    "total_fee": 8.7,
    "application_fee": null,
    "average_package": 7.5,
    "highest_package": 21.5,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Pune with strong corporate connectivity",
      "Placement track record with average package of ₹7.5 LPA and highest offers up to ₹21.5 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Healthcare/Pharma Management",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Healthcare/Pharma Management",
    "why_join": "Dr. D. Y. Patil B-School in Pune offers PGDM starting at ₹8.7 Lakh total fee and ₹7.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "IIEBM Pune",
    "slug": "iiebm-pune",
    "region": "Pune",
    "city": "Pune",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 11.9
      }
    ],
    "total_fee": 11.9,
    "application_fee": null,
    "average_package": 7.5,
    "highest_package": 30,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Pune with strong corporate connectivity",
      "Placement track record with average package of ₹7.5 LPA and highest offers up to ₹30 LPA",
      "Industry-focused specializations in Marketing, Finance, Supply Chain & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, Supply Chain & Business Analytics",
    "why_join": "IIEBM Pune in Pune offers PGDM starting at ₹11.9 Lakh total fee and ₹7.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "ASM IBMR Pune",
    "slug": "asm-ibmr-pune",
    "region": "Pune",
    "city": "Pune",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 4
      },
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 7.2
      }
    ],
    "total_fee": 4,
    "application_fee": null,
    "average_package": 7.5,
    "highest_package": 24,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Pune with strong corporate connectivity",
      "Placement track record with average package of ₹7.5 LPA and highest offers up to ₹24 LPA",
      "Industry-focused specializations in Marketing, Finance, Digital Marketing & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, Digital Marketing & Business Analytics",
    "why_join": "ASM IBMR Pune in Pune offers MBA / PGDM starting at ₹4 Lakh total fee and ₹7.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "AKEMI Pune",
    "slug": "akemi-pune",
    "region": "Pune",
    "city": "Pune",
    "programs": [
      {
        "name": "MBA Plus",
        "type": "MBA",
        "total_fee": 4.11
      },
      {
        "name": "MBA C2C",
        "type": "MBA",
        "total_fee": 5.73
      }
    ],
    "total_fee": 4.11,
    "application_fee": null,
    "average_package": 4.5,
    "highest_package": 18,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Pune with strong corporate connectivity",
      "Placement track record with average package of ₹4.5 LPA and highest offers up to ₹18 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Business Leadership",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Business Leadership",
    "why_join": "AKEMI Pune in Pune offers MBA Plus / MBA C2C starting at ₹4.11 Lakh total fee and ₹4.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "ASM IIBR Pune",
    "slug": "asm-iibr-pune",
    "region": "Pune",
    "city": "Pune",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 4.5
      },
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 6.9
      }
    ],
    "total_fee": 4.5,
    "application_fee": null,
    "average_package": 7,
    "highest_package": 24,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Pune with strong corporate connectivity",
      "Placement track record with average package of ₹7 LPA and highest offers up to ₹24 LPA",
      "Industry-focused specializations in Marketing, Finance, Digital Marketing & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, Digital Marketing & Business Analytics",
    "why_join": "ASM IIBR Pune in Pune offers MBA / PGDM starting at ₹4.5 Lakh total fee and ₹7 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Sai Balaji Group (IIMS & SBIIMS)",
    "slug": "sai-balaji-group-iims-sbiims",
    "region": "Pune",
    "city": "Pune",
    "programs": [
      {
        "name": "PGDM (AIU MBA Equivalence)",
        "type": "PGDM",
        "total_fee": 9
      },
      {
        "name": "PGDM (AICTE Approved)",
        "type": "PGDM",
        "total_fee": 8.55
      },
      {
        "name": "PGDM – Agri-Business Management (ABM)",
        "type": "PGDM",
        "total_fee": 7.56
      },
      {
        "name": "MBA – SBIIMS",
        "type": "MBA",
        "total_fee": 6
      },
      {
        "name": "MBA – HRD (SBIIMS)",
        "type": "MBA",
        "total_fee": 4.5
      }
    ],
    "total_fee": 4.5,
    "application_fee": null,
    "average_package": 6.5,
    "highest_package": 26.1,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Pune with strong corporate connectivity",
      "Placement track record with average package of ₹6.5 LPA and highest offers up to ₹26.1 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Operations",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Operations",
    "why_join": "Sai Balaji Group (IIMS & SBIIMS) in Pune offers PGDM (AIU MBA Equivalence) / PGDM (AICTE Approved) / PGDM – Agri-Business Management (ABM) / MBA – SBIIMS / MBA – HRD (SBIIMS) starting at ₹4.5 Lakh total fee and ₹6.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Mulshi Institute of Business Management (MIBM)",
    "slug": "mulshi-institute-of-business-management-mibm",
    "region": "Pune",
    "city": "Pune",
    "programs": [
      {
        "name": "PGDM (Dual Specialization) - Flagship Full-Time Program (120 Seats)",
        "type": "PGDM",
        "total_fee": 10.6
      }
    ],
    "total_fee": 10.6,
    "application_fee": null,
    "average_package": 8.5,
    "highest_package": 30,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Pune with strong corporate connectivity",
      "Placement track record with average package of ₹8.5 LPA and highest offers up to ₹30 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & Operations",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & Operations",
    "why_join": "Mulshi Institute of Business Management (MIBM) in Pune offers PGDM (Dual Specialization) - Flagship Full-Time Program (120 Seats) starting at ₹10.6 Lakh total fee and ₹8.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Dnyaan Prasad Global University (DPGU)",
    "slug": "dnyaan-prasad-global-university-dpgu",
    "region": "Pune",
    "city": "Pune",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 6.9
      }
    ],
    "total_fee": 6.9,
    "application_fee": null,
    "average_package": 8,
    "highest_package": 28,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Pune with strong corporate connectivity",
      "Placement track record with average package of ₹8 LPA and highest offers up to ₹28 LPA",
      "Industry-focused specializations in Fintech, Agribusiness, Pharma & General Management",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Fintech, Agribusiness, Pharma & General Management",
    "why_join": "Dnyaan Prasad Global University (DPGU) in Pune offers MBA starting at ₹6.9 Lakh total fee and ₹8 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Amity University Gwalior",
    "slug": "amity-university-gwalior",
    "region": "Other",
    "city": "Gwalior",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 7.5
      }
    ],
    "total_fee": 7.5,
    "application_fee": null,
    "average_package": 5.5,
    "highest_package": 21.55,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Gwalior (Other) with strong corporate connectivity",
      "Placement track record with average package of ₹5.5 LPA and highest offers up to ₹21.55 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & International Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & International Business",
    "why_join": "Amity University Gwalior in Gwalior offers MBA starting at ₹7.5 Lakh total fee and ₹5.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Amity University Lucknow",
    "slug": "amity-university-lucknow",
    "region": "Other",
    "city": "Lucknow",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 10.92
      }
    ],
    "total_fee": 10.92,
    "application_fee": null,
    "average_package": 7,
    "highest_package": 45,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Lucknow (Other) with strong corporate connectivity",
      "Placement track record with average package of ₹7 LPA and highest offers up to ₹45 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & International Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & International Business",
    "why_join": "Amity University Lucknow in Lucknow offers MBA starting at ₹10.92 Lakh total fee and ₹7 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "IILM Lucknow",
    "slug": "iilm-lucknow",
    "region": "Other",
    "city": "Lucknow",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 6.6
      }
    ],
    "total_fee": 6.6,
    "application_fee": null,
    "average_package": 6.25,
    "highest_package": 12,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Lucknow (Other) with strong corporate connectivity",
      "Placement track record with average package of ₹6.25 LPA and highest offers up to ₹12 LPA",
      "Industry-focused specializations in Finance, Marketing, Entrepreneurship & Business Analytics",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Finance, Marketing, Entrepreneurship & Business Analytics",
    "why_join": "IILM Lucknow in Lucknow offers PGDM starting at ₹6.6 Lakh total fee and ₹6.25 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Jaipuria Institute of Management Lucknow",
    "slug": "jaipuria-institute-of-management-lucknow",
    "region": "Other",
    "city": "Lucknow",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 15.25
      }
    ],
    "total_fee": 15.25,
    "application_fee": null,
    "average_package": 11.08,
    "highest_package": 27,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Lucknow (Other) with strong corporate connectivity",
      "Placement track record with average package of ₹11.08 LPA and highest offers up to ₹27 LPA",
      "Industry-focused specializations in Marketing, Finance, Business Analytics & Operations",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, Business Analytics & Operations",
    "why_join": "Jaipuria Institute of Management Lucknow in Lucknow offers PGDM starting at ₹15.25 Lakh total fee and ₹11.08 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Amity University Raipur",
    "slug": "amity-university-raipur",
    "region": "Other",
    "city": "Raipur",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 6.12
      }
    ],
    "total_fee": 6.12,
    "application_fee": null,
    "average_package": 4.5,
    "highest_package": 12,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Raipur (Other) with strong corporate connectivity",
      "Placement track record with average package of ₹4.5 LPA and highest offers up to ₹12 LPA",
      "Industry-focused specializations in Marketing, Finance, HR & International Business",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, HR & International Business",
    "why_join": "Amity University Raipur in Raipur offers MBA starting at ₹6.12 Lakh total fee and ₹4.5 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Jaipuria Institute of Management Indore",
    "slug": "jaipuria-institute-of-management-indore",
    "region": "Other",
    "city": "Indore",
    "programs": [
      {
        "name": "PGDM",
        "type": "PGDM",
        "total_fee": 13.5
      }
    ],
    "total_fee": 13.5,
    "application_fee": null,
    "average_package": 11.08,
    "highest_package": 24.11,
    "placement_year": "2025-26",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Indore (Other) with strong corporate connectivity",
      "Placement track record with average package of ₹11.08 LPA and highest offers up to ₹24.11 LPA",
      "Industry-focused specializations in Marketing, Finance, Business Analytics & Operations",
      "Practical case-study pedagogy with live projects & internships"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Marketing, Finance, Business Analytics & Operations",
    "why_join": "Jaipuria Institute of Management Indore in Indore offers PGDM starting at ₹13.5 Lakh total fee and ₹11.08 LPA average placement, backed by industry-aligned curriculum and corporate mentorship."
  },
  {
    "name": "Chandigarh University, Unnao",
    "slug": "chandigarh-university-unnao",
    "region": "Other",
    "city": "Unnao",
    "programs": [
      {
        "name": "MBA",
        "type": "MBA",
        "total_fee": 6.26
      }
    ],
    "total_fee": 6.26,
    "application_fee": null,
    "average_package": null,
    "highest_package": null,
    "placement_year": "",
    "eligibility": "",
    "accepted_exams": [],
    "usp": [
      "Located in Unnao (Uttar Pradesh) with modern university campus",
      "Placement track record with average package of strong corporate placements and highest offers top corporate offers",
      "Specializations in Fintech & AI, Applied Finance, Marketing & Global Business"
    ],
    "approvals": "",
    "apply_url": "",
    "coupon_code": "",
    "coupon_benefit": "",
    "coupon_expiry": "",
    "last_date": "",
    "logo": "",
    "image": "",
    "famous_for": "Fintech & AI, Applied Finance, Marketing & Global Business",
    "why_join": "Chandigarh University, Unnao in Unnao offers MBA starting at ₹6.26 Lakh total fee and strong corporate placements average placement, backed by industry-aligned curriculum and corporate mentorship."
  }
];
