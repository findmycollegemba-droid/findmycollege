/**
 * FindMyBSchool Editorial & Admissions Playbooks Data Store
 *
 * Combines:
 * 1. CAT Percentile Series (70 %ile, 80 %ile, 90 %ile)
 * 2. Non-CAT & Speed Exams Series (National, Jaipur, Dehradun, Pune)
 * 3. Admissions Master Blueprints & Strategy (2027-29 Dates/Process, CAT vs XAT vs CMAT vs MAT, PGDM vs MBA)
 * 4. Regional Master Guides (Jaipur & Dehradun City Series)
 */

import { CAT_2026_RESULT_BLOG } from './blogs/cat2026ResultBlog.js';
import { CAT_2026_SCORE_VS_PERCENTILE_SLOT_WISE_BLOG } from './blogs/cat2026ScoreVsPercentileSlotWiseBlog.js';
import { CAT_2026_NORMALIZATION_PROCESS_BLOG } from './blogs/cat2026NormalizationProcessBlog.js';
import { MBA_FORMS_OPEN_AFTER_CAT_2026_BLOG } from './blogs/mbaFormsOpenAfterCat2026Blog.js';
import { IIM_CAP_2027_CUTOFFS_BLOG } from './blogs/iimCap2027CutoffsBlog.js';
import { IIT_DU_MBA_ADMISSION_2027_BLOG } from './blogs/iitDuMbaAdmission2027Blog.js';
import { GD_PI_WAT_PREPARATION_2027_BLOG } from './blogs/gdPiWatPreparation2027Blog.js';
import { CAT_EXAM_2026_SLOT_1_REVIEW_BLOG } from './blogs/catExam2026Slot1ReviewBlog.js';
import { CAT_SCORE_CALCULATOR_BLOG } from './blogs/catScoreCalculatorBlog.js';
import { XAT_SCORE_CALCULATOR_BLOG } from './blogs/xatScoreCalculatorBlog.js';
import { CAT_PERCENTILE_BLOGS } from './blogs/catPercentileBlogs.js';
import { NON_CAT_BLOGS } from './blogs/nonCatBlogs.js';
import { ADMISSIONS_STRATEGY_BLOGS } from './blogs/admissionsAndStrategyBlogs.js';
import { REGIONAL_SERIES_BLOGS } from './blogs/regionalSeriesBlogs.js';
import { DELHI_NCR_BLOGS } from './blogs/delhiNcrBlogs.js';
import { DRCC_ACCEPTED_MBA_COLLEGES_BLOGS } from './blogs/drccAcceptedMbaCollegesBlogs.js';
import { ADMIT_CARD_BLOGS } from './blogs/admitCardBlogs.js';
import { COLLEGE_REVIEW_BLOGS } from './blogs/collegeReviewBlogs.js';
import { FMS_DELHI_BLOGS } from './blogs/fmsDelhiBlog.js';
import { TOP_IIM_COLLEGES_2027_BLOGS } from './blogs/topIIMColleges2027Blogs.js';
import { TIER1_ELITE_COLLEGES_2027_BLOGS } from './blogs/tier1EliteColleges2027Blogs.js';
import { TOP_BSCHOOLS_2027_BLOGS } from './blogs/topBschools2027Blogs.js';
import { TRENDING_2027_BLOGS } from './blogs/trending2027Blogs.js';

export const BLOGS_DATA = [
  // Live Dec 2026 / 2027 Trending Exam Updates & Cutoffs
  ...CAT_2026_RESULT_BLOG,
  ...TRENDING_2027_BLOGS,

  // Flagship CAT 2026 Score vs Percentile Slot Wise Analysis (Slot 1, 2 & 3)
  ...CAT_2026_SCORE_VS_PERCENTILE_SLOT_WISE_BLOG,

  // Post-CAT 2026 Essential Playbooks (Normalization, Open Deadlines, CAP IIMs, IIT/DU ROI & GD-PI-WAT)
  ...CAT_2026_NORMALIZATION_PROCESS_BLOG,
  ...MBA_FORMS_OPEN_AFTER_CAT_2026_BLOG,
  ...IIM_CAP_2027_CUTOFFS_BLOG,
  ...IIT_DU_MBA_ADMISSION_2027_BLOG,
  ...GD_PI_WAT_PREPARATION_2027_BLOG,

  // Live CAT 2026 Slot 1 Exam Review & In-Depth Paper Analysis
  ...CAT_EXAM_2026_SLOT_1_REVIEW_BLOG,

  // Flagship CAT & XAT Score Calculator Masterclasses
  ...CAT_SCORE_CALCULATOR_BLOG,
  ...XAT_SCORE_CALCULATOR_BLOG,

  // Top 20 Flagship MBA College Guides 2027 (IIMs, Elite Non-IIMs & Top B-Schools)
  ...TOP_IIM_COLLEGES_2027_BLOGS,
  ...TIER1_ELITE_COLLEGES_2027_BLOGS,
  ...TOP_BSCHOOLS_2027_BLOGS,

  // Live Admissions & Application Guides (FMS Delhi 2027-29)
  ...FMS_DELHI_BLOGS,

  // Flagship 2027 College Review & Placement Series
  ...COLLEGE_REVIEW_BLOGS,

  // Live Exam Admit Card & Hall Ticket Guides
  ...ADMIT_CARD_BLOGS,

  // Delhi-NCR Flagship Masterclasses
  ...DELHI_NCR_BLOGS,

  // Bihar Student Credit Card (DRCC) Accepted MBA Colleges City Series
  ...DRCC_ACCEPTED_MBA_COLLEGES_BLOGS,

  // 10 Core 2027-29 Editorial Masterclasses
  ...CAT_PERCENTILE_BLOGS,
  ...NON_CAT_BLOGS,
  ...ADMISSIONS_STRATEGY_BLOGS,

  // Regional City Series (Jaipur & Dehradun)
  ...REGIONAL_SERIES_BLOGS
];

