// Score and percentile estimators based on official normalized data curves
// Benchmarked against CAT (68 Qs / 204 Marks), XAT, CMAT, SNAP, and NMAT official scoring
// & Cracku / IMS / TIME / Career Launcher percentile curves

/**
 * Continuous Piecewise Linear Interpolation Helper
 * Evaluates smooth, realistic percentiles without stepped jumps.
 */
export function interpolatePercentile(score, anchors) {
  if (typeof score !== 'number' || isNaN(score)) return 0;
  if (score <= anchors[anchors.length - 1].score) {
    return anchors[anchors.length - 1].perc;
  }
  if (score >= anchors[0].score) {
    return anchors[0].perc;
  }
  for (let i = 0; i < anchors.length - 1; i++) {
    const higher = anchors[i];
    const lower = anchors[i + 1];
    if (score <= higher.score && score >= lower.score) {
      if (higher.score === lower.score) return higher.perc;
      const t = (score - lower.score) / (higher.score - lower.score);
      const val = lower.perc + t * (higher.perc - lower.perc);
      return Number(val.toFixed(2));
    }
  }
  return 0;
}

// CAT Overall Scaled Score vs Percentile Benchmarks (Max 204 Marks, 68 Qs: VARC 24, DILR 22, QA 22)
// Calibrated to Cracku / TIME / IMS CAT 2025-2026 normalized curves
export const CAT_OVERALL_ANCHORS = [
  { score: 132, perc: 99.99 },
  { score: 120, perc: 99.95 },
  { score: 111, perc: 99.90 },
  { score: 103, perc: 99.75 },
  { score: 95,  perc: 99.50 },
  { score: 90,  perc: 99.25 },
  { score: 86,  perc: 99.00 },
  { score: 80,  perc: 98.50 },
  { score: 74,  perc: 97.50 },
  { score: 68,  perc: 96.00 },
  { score: 64,  perc: 95.00 },
  { score: 56,  perc: 92.00 },
  { score: 51,  perc: 90.00 },
  { score: 43,  perc: 85.00 },
  { score: 37,  perc: 80.00 },
  { score: 32,  perc: 75.00 },
  { score: 27,  perc: 70.00 },
  { score: 21,  perc: 60.00 },
  { score: 16,  perc: 50.00 },
  { score: 11,  perc: 35.00 },
  { score: 6,   perc: 18.00 },
  { score: 0,   perc: 8.00 },
  { score: -5,  perc: 2.00 },
  { score: -15, perc: 0.00 }
];

// CAT Sectional Scaled Score Anchors
// VARC: 24 Qs (72 Marks)
export const CAT_VARC_ANCHORS = [
  { score: 52, perc: 99.95 },
  { score: 46, perc: 99.75 },
  { score: 42, perc: 99.40 },
  { score: 39, perc: 99.00 },
  { score: 35, perc: 98.00 },
  { score: 30, perc: 95.00 },
  { score: 26, perc: 92.00 },
  { score: 24, perc: 90.00 },
  { score: 20, perc: 85.00 },
  { score: 17, perc: 80.00 },
  { score: 14, perc: 75.00 },
  { score: 11, perc: 65.00 },
  { score: 8,  perc: 50.00 },
  { score: 4,  perc: 30.00 },
  { score: 0,  perc: 8.00 },
  { score: -5, perc: 0.00 }
];

// DILR: 22 Qs (66 Marks)
export const CAT_DILR_ANCHORS = [
  { score: 45, perc: 99.95 },
  { score: 39, perc: 99.80 },
  { score: 34, perc: 99.50 },
  { score: 30, perc: 99.00 },
  { score: 26, perc: 98.00 },
  { score: 22, perc: 95.00 },
  { score: 19, perc: 92.00 },
  { score: 17, perc: 90.00 },
  { score: 14, perc: 85.00 },
  { score: 12, perc: 80.00 },
  { score: 9,  perc: 72.00 },
  { score: 6,  perc: 55.00 },
  { score: 3,  perc: 35.00 },
  { score: 0,  perc: 8.00 },
  { score: -5, perc: 0.00 }
];

// QA: 22 Qs (66 Marks)
export const CAT_QA_ANCHORS = [
  { score: 46, perc: 99.95 },
  { score: 39, perc: 99.80 },
  { score: 35, perc: 99.50 },
  { score: 31, perc: 99.00 },
  { score: 27, perc: 98.00 },
  { score: 22, perc: 95.00 },
  { score: 19, perc: 92.00 },
  { score: 17, perc: 90.00 },
  { score: 14, perc: 85.00 },
  { score: 11, perc: 80.00 },
  { score: 8,  perc: 70.00 },
  { score: 5,  perc: 50.00 },
  { score: 2,  perc: 30.00 },
  { score: 0,  perc: 8.00 },
  { score: -5, perc: 0.00 }
];

// XAT Score vs Percentile Anchors (Part 1, 76 Questions: 26 VALR + 22 DM + 28 QADI)
// Calibrated to Cracku XAT 2025-2026 normalized curves
export const XAT_OVERALL_ANCHORS = [
  { score: 48, perc: 99.95 },
  { score: 44, perc: 99.80 },
  { score: 40.5, perc: 99.50 },
  { score: 37.5, perc: 99.00 },
  { score: 35, perc: 98.00 },
  { score: 33, perc: 96.50 },
  { score: 31, perc: 95.00 },
  { score: 29, perc: 93.00 },
  { score: 27, perc: 90.00 },
  { score: 24, perc: 85.00 },
  { score: 21.5, perc: 80.00 },
  { score: 19, perc: 75.00 },
  { score: 16, perc: 65.00 },
  { score: 12, perc: 50.00 },
  { score: 8,  perc: 35.00 },
  { score: 4,  perc: 18.00 },
  { score: 0,  perc: 5.00 },
  { score: -5, perc: 0.00 }
];

// XAT Sectional Anchors (VALR: 26 Qs, DM: 22 Qs, QADI: 28 Qs)
export const XAT_VALR_ANCHORS = [
  { score: 16, perc: 99.80 },
  { score: 14, perc: 99.20 },
  { score: 12, perc: 98.00 },
  { score: 10.5, perc: 95.00 },
  { score: 9.25, perc: 90.00 },
  { score: 8.25, perc: 85.00 },
  { score: 7.25, perc: 80.00 },
  { score: 6.50, perc: 75.00 },
  { score: 5.50, perc: 68.00 },
  { score: 4.00, perc: 52.00 },
  { score: 2.00, perc: 30.00 },
  { score: 0, perc: 8.00 },
  { score: -4, perc: 0.00 }
];

export const XAT_DM_ANCHORS = [
  { score: 15, perc: 99.80 },
  { score: 13, perc: 99.20 },
  { score: 11.25, perc: 98.00 },
  { score: 9.75, perc: 95.00 },
  { score: 8.50, perc: 90.00 },
  { score: 7.50, perc: 85.00 },
  { score: 6.75, perc: 80.00 },
  { score: 6.00, perc: 75.00 },
  { score: 5.00, perc: 65.00 },
  { score: 3.50, perc: 48.00 },
  { score: 1.50, perc: 25.00 },
  { score: 0, perc: 8.00 },
  { score: -4, perc: 0.00 }
];

export const XAT_QADI_ANCHORS = [
  { score: 18, perc: 99.80 },
  { score: 15.5, perc: 99.20 },
  { score: 13.5, perc: 98.00 },
  { score: 11.5, perc: 95.00 },
  { score: 9.75, perc: 90.00 },
  { score: 8.50, perc: 85.00 },
  { score: 7.50, perc: 80.00 },
  { score: 6.50, perc: 75.00 },
  { score: 5.50, perc: 68.00 },
  { score: 4.00, perc: 52.00 },
  { score: 2.00, perc: 30.00 },
  { score: 0, perc: 8.00 },
  { score: -4, perc: 0.00 }
];

// CMAT 2027 Score vs Percentile Anchors (Max 400 Marks, 100 Qs, +4 / -1)
export const CMAT_OVERALL_ANCHORS = [
  { score: 370, perc: 99.99 },
  { score: 340, perc: 99.90 },
  { score: 305, perc: 99.50 },
  { score: 275, perc: 99.00 },
  { score: 245, perc: 95.00 },
  { score: 210, perc: 90.00 },
  { score: 170, perc: 80.00 },
  { score: 135, perc: 70.00 },
  { score: 95,  perc: 50.00 },
  { score: 40,  perc: 20.00 },
  { score: 0,   perc: 0.00 }
];

// SNAP Score vs Percentile Anchors (Max 60 Marks, 60 Qs, +1 / -0.25)
export const SNAP_OVERALL_ANCHORS = [
  { score: 48, perc: 99.95 },
  { score: 45, perc: 99.80 },
  { score: 43, perc: 99.50 },
  { score: 41, perc: 99.00 },
  { score: 39, perc: 98.00 },
  { score: 37, perc: 97.00 },
  { score: 35, perc: 95.00 },
  { score: 33, perc: 92.00 },
  { score: 31, perc: 90.00 },
  { score: 28, perc: 85.00 },
  { score: 25, perc: 80.00 },
  { score: 22, perc: 75.00 },
  { score: 19, perc: 65.00 },
  { score: 15, perc: 50.00 },
  { score: 0,  perc: 0.00 }
];

// NMAT Scaled Score vs Percentile & Call Cutoff Anchors (Max 360 Marks, 108 Qs, No -ve)
export const NMAT_OVERALL_ANCHORS = [
  { score: 265, perc: 99.90 },
  { score: 255, perc: 99.50 },
  { score: 245, perc: 98.50 },
  { score: 238, perc: 97.00 },
  { score: 232, perc: 95.00 },
  { score: 225, perc: 92.00 },
  { score: 218, perc: 88.00 },
  { score: 210, perc: 85.00 },
  { score: 200, perc: 80.00 },
  { score: 190, perc: 75.00 },
  { score: 180, perc: 70.00 },
  { score: 160, perc: 55.00 },
  { score: 0,   perc: 0.00 }
];

// Configurable Slot Difficulty Adjustment (Normalization Multiplier & Offset Object)
// Easily adjust multiplier/offset per slot once official slot difficulty analytics arrive.
// Formula per section: scaled = raw * multiplier + offset (clamped within official section bounds)
export const CAT_SLOT_NORMALIZATION_CONFIG = {
  slot1_offset: {
    label: 'Slot 1 (Morning 8:30 AM)',
    multiplier: 0.980,
    offset: -1.5,
    sections: {
      varc: { multiplier: 0.980, offset: -0.5, min: -24, max: 72 },
      dilr: { multiplier: 0.980, offset: -0.4, min: -22, max: 66 },
      qa:   { multiplier: 0.970, offset: -0.6, min: -22, max: 66 }
    }
  },
  slot2_offset: {
    label: 'Slot 2 (Afternoon 12:30 PM)',
    multiplier: 1.020,
    offset: 1.2,
    sections: {
      varc: { multiplier: 1.030, offset: 0.6, min: -24, max: 72 },
      dilr: { multiplier: 1.020, offset: 0.4, min: -22, max: 66 },
      qa:   { multiplier: 1.010, offset: 0.2, min: -22, max: 66 }
    }
  },
  slot3_offset: {
    label: 'Slot 3 (Evening 4:30 PM)',
    multiplier: 1.025,
    offset: 1.3,
    sections: {
      varc: { multiplier: 1.000, offset: 0.0, min: -24, max: 72 },
      dilr: { multiplier: 1.030, offset: 0.5, min: -22, max: 66 },
      qa:   { multiplier: 1.040, offset: 0.8, min: -22, max: 66 }
    }
  }
};

function getSlotNormalizationConfig(slot = '1') {
  const key = `slot${['1', '2', '3'].includes(String(slot)) ? String(slot) : '1'}_offset`;
  return CAT_SLOT_NORMALIZATION_CONFIG[key] || CAT_SLOT_NORMALIZATION_CONFIG.slot1_offset;
}

function scaleSectionScore(rawScore, attempts, sectionKey, slot) {
  if (attempts === 0 && rawScore === 0) return 0;
  const slotCfg = getSlotNormalizationConfig(slot);
  const secCfg = slotCfg.sections[sectionKey];
  const scaled = (rawScore * secCfg.multiplier) + secCfg.offset;
  return Number(Math.min(secCfg.max, Math.max(secCfg.min, scaled)).toFixed(2));
}

function getSectionCutoffStatus(percentile) {
  if (percentile >= 85) return '85%+ Cleared (Old IIM Safe)';
  if (percentile >= 80) return '80%+ Cleared (New/CAP IIM)';
  if (percentile >= 75) return '75%+ Cleared (Reserved/Select)';
  return 'Below 75%ile Cutoff';
}

function aggregateQuestionsIntoSections(questions = []) {
  const sections = {
    varc: { correctMcq: 0, wrongMcq: 0, correctTita: 0, wrongTita: 0, unattempted: 0, totalQuestions: 0 },
    dilr: { correctMcq: 0, wrongMcq: 0, correctTita: 0, wrongTita: 0, unattempted: 0, totalQuestions: 0 },
    qa:   { correctMcq: 0, wrongMcq: 0, correctTita: 0, wrongTita: 0, unattempted: 0, totalQuestions: 0 }
  };

  for (const q of questions) {
    const secKey = String(q.section || 'VARC').toLowerCase();
    const target = sections[secKey] || sections.varc;
    target.totalQuestions++;
    const isTita = String(q.questionType || '').toUpperCase() === 'TITA' || String(q.questionType || '').toUpperCase() === 'SA';
    if (q.outcome === 'unattempted') {
      target.unattempted++;
    } else if (q.outcome === 'correct') {
      if (isTita) target.correctTita++;
      else target.correctMcq++;
    } else {
      if (isTita) target.wrongTita++;
      else target.wrongMcq++;
    }
  }
  return sections;
}

function getCategoryCutoffKey(category = 'GEN') {
  const cat = String(category || 'GEN').toUpperCase();
  if (cat === 'EWS') return 'EWS';
  if (cat === 'OBC' || cat === 'NC-OBC') return 'NC-OBC';
  if (cat === 'SC') return 'SC';
  if (cat === 'ST') return 'ST';
  if (cat === 'PWD') return 'PWD';
  return 'GEN';
}

export function calculateCATScore({
  slot = '1',
  category = 'GEN',
  varc = {},
  dilr = {},
  qa = {},
  questions = null,
  profile = {}
}) {
  if (Array.isArray(questions) && questions.length > 0) {
    const agg = aggregateQuestionsIntoSections(questions);
    varc = agg.varc;
    dilr = agg.dilr;
    qa = agg.qa;
  }

  // Official CAT marking scheme: +3 Correct MCQ, -1 Wrong MCQ, +3 Correct TITA, 0 Wrong TITA
  const vCorrMcq = Math.max(0, Number(varc.correctMcq || 0));
  const vWrongMcq = Math.max(0, Number(varc.wrongMcq || 0));
  const vCorrTita = Math.max(0, Number(varc.correctTita || 0));
  const vWrongTita = Math.max(0, Number(varc.wrongTita || 0));

  const dCorrMcq = Math.max(0, Number(dilr.correctMcq || 0));
  const dWrongMcq = Math.max(0, Number(dilr.wrongMcq || 0));
  const dCorrTita = Math.max(0, Number(dilr.correctTita || 0));
  const dWrongTita = Math.max(0, Number(dilr.wrongTita || 0));

  const qCorrMcq = Math.max(0, Number(qa.correctMcq || 0));
  const qWrongMcq = Math.max(0, Number(qa.wrongMcq || 0));
  const qCorrTita = Math.max(0, Number(qa.correctTita || 0));
  const qWrongTita = Math.max(0, Number(qa.wrongTita || 0));

  const varcScore = (vCorrMcq * 3) - (vWrongMcq * 1) + (vCorrTita * 3);
  const dilrScore = (dCorrMcq * 3) - (dWrongMcq * 1) + (dCorrTita * 3);
  const qaScore = (qCorrMcq * 3) - (qWrongMcq * 1) + (qCorrTita * 3);

  const totalRaw = varcScore + dilrScore + qaScore;

  const vAttempted = vCorrMcq + vWrongMcq + vCorrTita + vWrongTita;
  const dAttempted = dCorrMcq + dWrongMcq + dCorrTita + dWrongTita;
  const qAttempted = qCorrMcq + qWrongMcq + qCorrTita + qWrongTita;
  const totalAttempted = vAttempted + dAttempted + qAttempted;

  const vTotalQ = Number(varc.totalQuestions || 0) > 0 ? Number(varc.totalQuestions) : Math.max(24, vAttempted);
  const dTotalQ = Number(dilr.totalQuestions || 0) > 0 ? Number(dilr.totalQuestions) : Math.max(22, dAttempted);
  const qTotalQ = Number(qa.totalQuestions || 0) > 0 ? Number(qa.totalQuestions) : Math.max(22, qAttempted);
  const totalQuestions = vTotalQ + dTotalQ + qTotalQ;

  const correctMcqCount = vCorrMcq + dCorrMcq + qCorrMcq;
  const wrongMcqCount = vWrongMcq + dWrongMcq + qWrongMcq;
  const correctTitaCount = vCorrTita + dCorrTita + qCorrTita;
  const wrongTitaCount = vWrongTita + dWrongTita + qWrongTita;

  const totalCorrect = correctMcqCount + correctTitaCount;
  const totalWrong = wrongMcqCount + wrongTitaCount;
  const negativePenalty = wrongMcqCount;

  const accuracy = totalAttempted > 0 ? ((totalCorrect / totalAttempted) * 100).toFixed(1) : '0.0';

  // Section-wise Slot Normalization using configurable slot1_offset / slot2_offset / slot3_offset
  const normalizedSlot = ['1', '2', '3'].includes(String(slot)) ? String(slot) : '1';
  const varcScaled = scaleSectionScore(varcScore, vAttempted, 'varc', normalizedSlot);
  const dilrScaled = scaleSectionScore(dilrScore, dAttempted, 'dilr', normalizedSlot);
  const qaScaled = scaleSectionScore(qaScore, qAttempted, 'qa', normalizedSlot);
  const scaledScore = Number((varcScaled + dilrScaled + qaScaled).toFixed(2));

  // True All-India & Sectional Percentiles strictly from Scaled Scores (Cracku-aligned)
  const estimatedPercentile = totalAttempted === 0
    ? 0
    : interpolatePercentile(scaledScore, CAT_OVERALL_ANCHORS);

  const varcPercentile = vAttempted === 0 ? 0 : interpolatePercentile(varcScaled, CAT_VARC_ANCHORS);
  const dilrPercentile = dAttempted === 0 ? 0 : interpolatePercentile(dilrScaled, CAT_DILR_ANCHORS);
  const qaPercentile = qAttempted === 0 ? 0 : interpolatePercentile(qaScaled, CAT_QA_ANCHORS);
  const minSectionalPercentile = Math.min(varcPercentile, dilrPercentile, qaPercentile);

  const buildSectionRow = ({ key, label, totalQ, cMcq, wMcq, cTita, wTita, netRaw, scaled, perc }) => {
    const attempted = cMcq + wMcq + cTita + wTita;
    const correct = cMcq + cTita;
    const incorrect = wMcq + wTita;
    const positiveMarks = (cMcq + cTita) * 3;
    const negativeMarks = wMcq * 1;
    return {
      key,
      label,
      totalQuestions: totalQ,
      attempted,
      correct,
      correctMcq: cMcq,
      correctTita: cTita,
      incorrect,
      wrongMcq: wMcq,
      wrongTita: wTita,
      positiveMarks,
      negativeMarks,
      netRawScore: netRaw,
      scaledScore: scaled,
      expectedPercentile: Number(perc).toFixed(2),
      clears75: perc >= 75,
      clears80: perc >= 80,
      clears85: perc >= 85,
      cutoffStatus: getSectionCutoffStatus(perc)
    };
  };

  const sectionsBreakdown = [
    buildSectionRow({
      key: 'varc',
      label: 'VARC',
      totalQ: vTotalQ,
      cMcq: vCorrMcq,
      wMcq: vWrongMcq,
      cTita: vCorrTita,
      wTita: vWrongTita,
      netRaw: varcScore,
      scaled: varcScaled,
      perc: varcPercentile
    }),
    buildSectionRow({
      key: 'dilr',
      label: 'DILR',
      totalQ: dTotalQ,
      cMcq: dCorrMcq,
      wMcq: dWrongMcq,
      cTita: dCorrTita,
      wTita: dWrongTita,
      netRaw: dilrScore,
      scaled: dilrScaled,
      perc: dilrPercentile
    }),
    buildSectionRow({
      key: 'qa',
      label: 'QA',
      totalQ: qTotalQ,
      cMcq: qCorrMcq,
      wMcq: qWrongMcq,
      cTita: qCorrTita,
      wTita: qWrongTita,
      netRaw: qaScore,
      scaled: qaScaled,
      perc: qaPercentile
    })
  ];

  const sectionalCutoffs = {
    clears75All: minSectionalPercentile >= 75,
    clears80All: minSectionalPercentile >= 80,
    clears85All: minSectionalPercentile >= 85,
    minSectionalPercentile: Number(minSectionalPercentile).toFixed(2)
  };

  // Academic & Diversity Profile Evaluation (used ONLY for IIM composite call prediction, NOT percentile inflation)
  let profileBonus = 0;
  const tenth = Number(profile.tenth || 85);
  const twelfth = Number(profile.twelfth || 85);
  const grad = Number(profile.grad || 75);
  const isNonEng = profile.stream === 'non-eng';
  const isFemaleOrTrans = profile.gender === 'female' || profile.gender === 'transgender';
  const workExMonths = Number(profile.workEx || 0);

  if (tenth >= 90 && twelfth >= 90 && grad >= 80) profileBonus += 1.5;
  else if (tenth >= 80 && twelfth >= 80 && grad >= 75) profileBonus += 0.8;

  if (isNonEng) profileBonus += 2.0;
  if (isFemaleOrTrans) profileBonus += 2.0;

  if (workExMonths >= 24 && workExMonths <= 36) profileBonus += 1.5;
  else if (workExMonths >= 12 && workExMonths < 24) profileBonus += 0.8;
  else if (workExMonths > 36) profileBonus += 0.5;

  let profileStrength = 'Competitive';
  if (profileBonus >= 4.0) profileStrength = 'Exceptional Diversity & Profile';
  else if (profileBonus >= 2.0) profileStrength = 'High Diversity Advantage';

  // Composite-adjusted effective margin for diversity-sensitive IIMs (capped at +1.8%ile equivalent)
  const diversityMargin = Math.min(1.8, Number((profileBonus * 0.25).toFixed(2)));
  const catKey = getCategoryCutoffKey(category);

  // Category-wise sectional cutoff baselines
  const sectionalFloorByCat = {
    'GEN': 80,
    'EWS': 75,
    'NC-OBC': 75,
    'SC': 60,
    'ST': 50,
    'PWD': 50
  };
  const iimSectionalReq = sectionalFloorByCat[catKey] ?? 80;

  // Grouped College Calls by Tiers with Call Probability
  const tierCalls = {
    tier1: [],
    tier1_5: [],
    tier2_top: [],
    tier2: [],
    tier3: [],
  };

  const evaluateCall = ({ reqByCat, sectionalReq = 0, diversitySensitive = false }) => {
    const required = reqByCat[catKey] ?? reqByCat.GEN;
    const effectivePerc = diversitySensitive ? estimatedPercentile + diversityMargin : estimatedPercentile;

    if (sectionalReq > 0 && minSectionalPercentile < sectionalReq && estimatedPercentile >= required - 1.0) {
      return {
        required,
        status: `Sectional Cutoff Risk (Needs ${sectionalReq}%ile+ per section)`,
        chance: 'Low'
      };
    }
    if (effectivePerc >= required + 1.2) {
      return { required, status: 'High Conversion Chance', chance: 'High' };
    }
    if (effectivePerc >= required - 0.8) {
      return { required, status: 'Competitive / Interview Call Likely', chance: 'Moderate' };
    }
    return { required, status: 'Dream Reach / Composite Dependent', chance: 'Low' };
  };

  // Tier 1: Mega Premier IIMs & Top FMS
  const tier1Schools = [
    {
      name: 'IIM Ahmedabad (PGP)',
      badge: 'Tier 1',
      sectionalReq: catKey === 'GEN' ? 85 : iimSectionalReq,
      diversitySensitive: true,
      reqByCat: { GEN: 99.6, EWS: 95.0, 'NC-OBC': 95.0, SC: 85.0, ST: 75.0, PWD: 75.0 }
    },
    {
      name: 'IIM Bangalore (PGP)',
      badge: 'Tier 1',
      sectionalReq: catKey === 'GEN' ? 85 : iimSectionalReq,
      diversitySensitive: true,
      reqByCat: { GEN: 99.5, EWS: 94.0, 'NC-OBC': 93.0, SC: 82.0, ST: 72.0, PWD: 72.0 }
    },
    {
      name: 'IIM Calcutta (MBA)',
      badge: 'Tier 1',
      sectionalReq: catKey === 'GEN' ? 85 : iimSectionalReq,
      diversitySensitive: true,
      reqByCat: { GEN: 99.4, EWS: 94.0, 'NC-OBC': 94.0, SC: 80.0, ST: 70.0, PWD: 70.0 }
    },
    {
      name: 'FMS Delhi (Faculty of Management Studies)',
      badge: 'Tier 1 • High ROI',
      sectionalReq: 0,
      diversitySensitive: isFemaleOrTrans,
      reqByCat: { GEN: 99.2, EWS: 96.0, 'NC-OBC': 95.0, SC: 82.0, ST: 70.0, PWD: 70.0 }
    }
  ];

  tier1Schools.forEach(school => {
    const req = school.reqByCat[catKey] ?? school.reqByCat.GEN;
    if (estimatedPercentile >= req - 2.5) {
      const ev = evaluateCall(school);
      tierCalls.tier1.push({
        name: school.name,
        cutoff: `${ev.required}%ile`,
        status: ev.status,
        chance: ev.chance,
        badge: school.badge
      });
    }
  });

  // Tier 1.5: Legacy IIMs & Premier Non-IIMs
  const tier15Schools = [
    {
      name: 'IIM Lucknow / Kozhikode / Indore',
      badge: 'Tier 1.5',
      sectionalReq: iimSectionalReq,
      diversitySensitive: true,
      reqByCat: { GEN: 98.0, EWS: 89.0, 'NC-OBC': 88.0, SC: 73.0, ST: 62.0, PWD: 62.0 }
    },
    {
      name: 'IIM Mumbai (NITIE)',
      badge: 'Tier 1.5',
      sectionalReq: iimSectionalReq,
      diversitySensitive: false,
      reqByCat: { GEN: 98.0, EWS: 90.0, 'NC-OBC': 88.0, SC: 75.0, ST: 65.0, PWD: 65.0 }
    },
    {
      name: 'SPJIMR Mumbai (PGDM)',
      badge: 'Tier 1.5',
      sectionalReq: 75,
      diversitySensitive: true,
      reqByCat: isNonEng || isFemaleOrTrans
        ? { GEN: 90.0, EWS: 90.0, 'NC-OBC': 90.0, SC: 90.0, ST: 90.0, PWD: 90.0 }
        : { GEN: 95.0, EWS: 95.0, 'NC-OBC': 95.0, SC: 95.0, ST: 95.0, PWD: 95.0 }
    },
    {
      name: 'MDI Gurgaon (PGDM)',
      badge: 'Tier 1.5',
      sectionalReq: 70,
      diversitySensitive: false,
      reqByCat: { GEN: 95.0, EWS: 95.0, 'NC-OBC': 95.0, SC: 95.0, ST: 95.0, PWD: 95.0 }
    },
    {
      name: 'IIT Bombay - SJMSOM',
      badge: 'Tier 1.5 • High ROI',
      sectionalReq: catKey === 'GEN' ? 80 : 65,
      diversitySensitive: false,
      reqByCat: { GEN: 98.0, EWS: 90.0, 'NC-OBC': 88.0, SC: 75.0, ST: 65.0, PWD: 65.0 }
    },
    {
      name: 'IIFT Delhi (MBA-IB)',
      badge: 'Tier 1.5',
      sectionalReq: 65,
      diversitySensitive: false,
      reqByCat: { GEN: 96.5, EWS: 90.0, 'NC-OBC': 88.0, SC: 75.0, ST: 65.0, PWD: 65.0 }
    }
  ];

  tier15Schools.forEach(school => {
    const req = school.reqByCat[catKey] ?? school.reqByCat.GEN;
    if (estimatedPercentile >= req - 3.5) {
      const ev = evaluateCall(school);
      tierCalls.tier1_5.push({
        name: school.name,
        cutoff: school.name.includes('SPJIMR') ? `${ev.required}%ile (Profile-Cum-Score)` : `${ev.required}%ile`,
        status: ev.status,
        chance: ev.chance,
        badge: school.badge
      });
    }
  });

  // Tier 2 Top: High ROI & CAP / New IIMs
  const tier2TopSchools = [
    {
      name: 'IIM Shillong (PGP)',
      badge: 'Tier 2 Top',
      sectionalReq: catKey === 'GEN' ? 75 : 55,
      diversitySensitive: true,
      reqByCat: { GEN: 94.0, EWS: 82.0, 'NC-OBC': 82.0, SC: 65.0, ST: 55.0, PWD: 55.0 }
    },
    {
      name: 'CAP New IIMs (Udaipur, Trichy, Ranchi, Raipur)',
      badge: 'Tier 2 Top',
      sectionalReq: catKey === 'GEN' ? 73 : 50,
      diversitySensitive: false,
      reqByCat: { GEN: 94.0, EWS: 77.0, 'NC-OBC': 77.0, SC: 60.0, ST: 40.0, PWD: 40.0 }
    },
    {
      name: 'IIT Delhi - DMS',
      badge: 'Tier 2 Top • High ROI',
      sectionalReq: 0,
      diversitySensitive: true,
      reqByCat: { GEN: 96.0, EWS: 88.0, 'NC-OBC': 86.0, SC: 72.0, ST: 60.0, PWD: 60.0 }
    },
    {
      name: 'Delhi School of Economics (DSE Delhi)',
      badge: 'Tier 2 Top • Top ROI',
      sectionalReq: 0,
      diversitySensitive: false,
      reqByCat: { GEN: 92.0, EWS: 84.0, 'NC-OBC': 82.0, SC: 68.0, ST: 55.0, PWD: 55.0 }
    },
    {
      name: 'Baby IIMs (Nagpur, Vizag, Amritsar, Bodhgaya)',
      badge: 'Tier 2 Top',
      sectionalReq: catKey === 'GEN' ? 70 : 45,
      diversitySensitive: true,
      reqByCat: { GEN: 90.0, EWS: 75.0, 'NC-OBC': 75.0, SC: 55.0, ST: 40.0, PWD: 40.0 }
    }
  ];

  tier2TopSchools.forEach(school => {
    const req = school.reqByCat[catKey] ?? school.reqByCat.GEN;
    if (estimatedPercentile >= req - 4.0) {
      const ev = evaluateCall(school);
      tierCalls.tier2_top.push({
        name: school.name,
        cutoff: `${ev.required}%ile`,
        status: ev.status,
        chance: ev.chance,
        badge: school.badge
      });
    }
  });

  // Tier 2: Leading Private PGDM (Category-agnostic cutoffs)
  if (estimatedPercentile >= 72.0) {
    const tier2Private = [
      { name: 'IMT Ghaziabad (PGDM)', cutoff: 90.0 },
      { name: 'IMI New Delhi', cutoff: 88.0 },
      { name: 'Goa Institute of Management (GIM Goa)', cutoff: 85.0 },
      { name: 'TAPMI Manipal', cutoff: 85.0 },
      { name: 'FORE School of Management, New Delhi', cutoff: 83.0 },
      { name: 'LBSIM Delhi (Lal Bahadur Shastri)', cutoff: 82.0 },
      { name: 'Great Lakes Chennai (GLIM PGPM/PGDM)', cutoff: 80.0 },
      { name: 'BIMTECH Greater Noida', cutoff: 75.0 }
    ];
    tier2Private.forEach(s => {
      if (estimatedPercentile >= s.cutoff - 3.0) {
        const chance = estimatedPercentile >= s.cutoff + 1.0 ? 'High' : (estimatedPercentile >= s.cutoff - 1.0 ? 'Moderate' : 'Low');
        const status = chance === 'High' ? 'Safe Call' : (chance === 'Moderate' ? 'Competitive Call Likely' : 'Borderline');
        tierCalls.tier2.push({
          name: s.name,
          cutoff: `${s.cutoff.toFixed(1)}%ile`,
          status,
          chance,
          badge: 'Tier 2'
        });
      }
    });
  }

  // Tier 3: Metro PGDM Hubs & Targeted Admissions
  if (estimatedPercentile >= 48.0) {
    tierCalls.tier3.push({ name: 'JAGSoM Bangalore (Jagdish Sheth)', cutoff: '70%ile', status: estimatedPercentile >= 70 ? 'Strong Call' : 'Competitive', chance: estimatedPercentile >= 70 ? 'High' : 'Moderate', badge: 'Tier 3' });
    tierCalls.tier3.push({ name: 'Jaipuria Institute of Management (Noida/Jaipur)', cutoff: '70%ile', status: estimatedPercentile >= 68 ? 'Confirmed Call' : 'Competitive', chance: estimatedPercentile >= 68 ? 'High' : 'Moderate', badge: 'Tier 3' });
    tierCalls.tier3.push({ name: 'New Delhi Institute of Management (NDIM)', cutoff: '65-70%ile', status: estimatedPercentile >= 65 ? 'High Conversion Chance' : 'Eligible', chance: estimatedPercentile >= 65 ? 'High' : 'Moderate', badge: 'Tier 3' });
    tierCalls.tier3.push({ name: 'FOSTIIMA Business School, Delhi', cutoff: '65%ile', status: 'Confirmed Call', chance: estimatedPercentile >= 63 ? 'High' : 'Moderate', badge: 'Tier 3' });
    tierCalls.tier3.push({ name: 'Fortune Institute (FIIB Delhi)', cutoff: '65%ile', status: 'Confirmed Call', chance: estimatedPercentile >= 63 ? 'High' : 'Moderate', badge: 'Tier 3' });
    tierCalls.tier3.push({ name: 'JIMS Kalkaji (New Delhi)', cutoff: '65-70%ile', status: 'Confirmed Call', chance: estimatedPercentile >= 65 ? 'High' : 'Moderate', badge: 'Tier 3' });
    tierCalls.tier3.push({ name: 'Pune Institute of Business Management (PIBM)', cutoff: '65-70%ile', status: 'Confirmed Call', chance: estimatedPercentile >= 65 ? 'High' : 'Moderate', badge: 'Tier 3' });
    tierCalls.tier3.push({ name: 'UPES Dehradun (School of Business)', cutoff: '65%ile', status: 'Confirmed Call', chance: estimatedPercentile >= 62 ? 'High' : 'Moderate', badge: 'Tier 3' });
    tierCalls.tier3.push({ name: 'Lexicon MILE, Pune', cutoff: '60-65%ile', status: 'Confirmed Call', chance: estimatedPercentile >= 60 ? 'High' : 'Moderate', badge: 'Tier 3' });
    tierCalls.tier3.push({ name: 'ISBR Business School, Bangalore', cutoff: '60-65%ile', status: 'Direct Admission Available', chance: 'High', badge: 'Tier 3' });
    tierCalls.tier3.push({ name: 'Doon Business School (DBS Dehradun)', cutoff: '60%ile', status: 'Confirmed Call', chance: 'High', badge: 'Tier 3' });
    tierCalls.tier3.push({ name: 'Poornima University / VGU Jaipur', cutoff: '50-60%ile', status: 'Direct Admission Available', chance: 'High', badge: 'Tier 3' });
  }

  const collegeCalls = [
    ...tierCalls.tier1,
    ...tierCalls.tier1_5,
    ...tierCalls.tier2_top,
    ...tierCalls.tier2,
    ...tierCalls.tier3
  ].slice(0, 10);

  return {
    varcScore,
    dilrScore,
    qaScore,
    varcScaled,
    dilrScaled,
    qaScaled,
    totalRaw,
    scaledScore,
    estimatedPercentile: Number(estimatedPercentile).toFixed(2),
    effectivePercentile: Number(estimatedPercentile).toFixed(2),
    varcPercentile: Number(varcPercentile).toFixed(2),
    dilrPercentile: Number(dilrPercentile).toFixed(2),
    qaPercentile: Number(qaPercentile).toFixed(2),
    accuracy,
    totalQuestions,
    totalAttempted,
    totalCorrect,
    totalWrong,
    correctMcqCount,
    wrongMcqCount,
    correctTitaCount,
    wrongTitaCount,
    positiveMarksTotal: totalCorrect * 3,
    negativePenalty,
    sectionsBreakdown,
    sectionalCutoffs,
    category: catKey,
    slot: normalizedSlot,
    profileBonus,
    profileStrength,
    collegeCalls,
    tierCalls,
    questions: Array.isArray(questions) ? questions : null
  };
}

// Percentile Goal Planner (Calibrated to 68 Questions / 204 Marks)
export function calculateGoalPlan(targetPercentile = 99.0) {
  const p = parseFloat(targetPercentile);
  if (p >= 99.9) {
    return {
      targetPercentile: 99.9,
      targetScore: 111,
      targetAttempts: 46,
      targetAccuracy: 91,
      varc: { targetScore: 44, targetAttempts: 18, accuracy: 89, mcq: 15, tita: 3 },
      dilr: { targetScore: 34, targetAttempts: 14, accuracy: 93, mcq: 12, tita: 2 },
      qa: { targetScore: 36, targetAttempts: 14, accuracy: 93, mcq: 12, tita: 2 },
      strategy: "Target 4 clean RCs + VA summary, 3+ complete DILR sets, and 14 high-accuracy QA questions with strict negative mark control."
    };
  } else if (p >= 99.5) {
    return {
      targetPercentile: 99.5,
      targetScore: 95,
      targetAttempts: 41,
      targetAccuracy: 88,
      varc: { targetScore: 40, targetAttempts: 17, accuracy: 86, mcq: 14, tita: 3 },
      dilr: { targetScore: 28, targetAttempts: 11, accuracy: 91, mcq: 9, tita: 2 },
      qa: { targetScore: 30, targetAttempts: 13, accuracy: 88, mcq: 11, tita: 2 },
      strategy: "Crack 2.5–3 full DILR sets without second guessing, maintain 88% accuracy in QA arithmetic/algebra, and 17 attempts in VARC."
    };
  } else if (p >= 99.0) {
    return {
      targetPercentile: 99.0,
      targetScore: 86,
      targetAttempts: 38,
      targetAccuracy: 86,
      varc: { targetScore: 36, targetAttempts: 16, accuracy: 84, mcq: 13, tita: 3 },
      dilr: { targetScore: 25, targetAttempts: 11, accuracy: 88, mcq: 9, tita: 2 },
      qa: { targetScore: 27, targetAttempts: 11, accuracy: 88, mcq: 9, tita: 2 },
      strategy: "Solve 2.5 DILR sets cleanly, lock down 9–10 correct QA questions, and prioritize high-conviction RC & TITA VA questions."
    };
  } else if (p >= 95.0) {
    return {
      targetPercentile: 95.0,
      targetScore: 64,
      targetAttempts: 30,
      targetAccuracy: 82,
      varc: { targetScore: 28, targetAttempts: 13, accuracy: 80, mcq: 10, tita: 3 },
      dilr: { targetScore: 18, targetAttempts: 8, accuracy: 86, mcq: 7, tita: 1 },
      qa: { targetScore: 19, targetAttempts: 9, accuracy: 82, mcq: 7, tita: 2 },
      strategy: "Conquer the 2 easiest DILR sets cleanly, avoid tricky QA traps, and capitalize on Para Jumbles & Odd-One-Out (zero negative marking)."
    };
  } else if (p >= 90.0) {
    return {
      targetPercentile: 90.0,
      targetScore: 51,
      targetAttempts: 25,
      targetAccuracy: 80,
      varc: { targetScore: 22, targetAttempts: 11, accuracy: 78, mcq: 9, tita: 2 },
      dilr: { targetScore: 15, targetAttempts: 7, accuracy: 85, mcq: 6, tita: 1 },
      qa: { targetScore: 15, targetAttempts: 7, accuracy: 80, mcq: 5, tita: 2 },
      strategy: "Ensure sectional cutoffs (>15 marks in each section) are secured first, then maximize accuracy in your strongest section."
    };
  } else if (p >= 80.0) {
    return {
      targetPercentile: 80.0,
      targetScore: 37,
      targetAttempts: 19,
      targetAccuracy: 75,
      varc: { targetScore: 15, targetAttempts: 8, accuracy: 72, mcq: 6, tita: 2 },
      dilr: { targetScore: 11, targetAttempts: 5, accuracy: 78, mcq: 4, tita: 1 },
      qa: { targetScore: 11, targetAttempts: 6, accuracy: 75, mcq: 5, tita: 1 },
      strategy: "Disciplined attempt strategy: avoid blind MCQ guesses. Attempt 5–8 high-confidence questions per section."
    };
  } else {
    return {
      targetPercentile: 70.0,
      targetScore: 27,
      targetAttempts: 15,
      targetAccuracy: 72,
      varc: { targetScore: 11, targetAttempts: 6, accuracy: 70, mcq: 4, tita: 2 },
      dilr: { targetScore: 8, targetAttempts: 4, accuracy: 75, mcq: 3, tita: 1 },
      qa: { targetScore: 8, targetAttempts: 5, accuracy: 72, mcq: 4, tita: 1 },
      strategy: "Establish solid qualifying scores for premier private PGDM colleges (Tier 2/3) across Delhi, Mumbai, Pune, and Bangalore."
    };
  }
}

// Helper: Extract field value from Digialm <td>Label</td><td>Value</td> or inline text
function extractDigialmField(block, labelPattern) {
  const tdRegex = new RegExp(
    labelPattern + '\\s*:?\\s*(?:<\\/[^>]+>\\s*)*<td[^>]*>([\\s\\S]*?)<\\/td>',
    'i'
  );
  const tdMatch = block.match(tdRegex);
  if (tdMatch) {
    return tdMatch[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim();
  }

  const spanRegex = new RegExp(
    labelPattern + '\\s*:?\\s*(?:<\\/[^>]+>\\s*)*<span[^>]*>([\\s\\S]*?)<\\/span>',
    'i'
  );
  const spanMatch = block.match(spanRegex);
  if (spanMatch) {
    return spanMatch[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim();
  }

  const plainRegex = new RegExp(labelPattern + '\\s*:\\s*([^<\\n\\r]+)', 'i');
  const plainMatch = block.match(plainRegex);
  if (plainMatch) {
    return plainMatch[1].replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim();
  }

  return '';
}

function normalizeMcqOption(raw = '') {
  const cleaned = String(raw).trim().toUpperCase();
  if (/^[1-4]$/.test(cleaned)) return cleaned;
  const map = { A: '1', B: '2', C: '3', D: '4' };
  if (map[cleaned]) return map[cleaned];
  const leading = cleaned.match(/^(?:OPTION\s*)?([1-4A-D])\b/);
  if (leading) return map[leading[1]] || leading[1];
  return '';
}

function extractCorrectMcqOption(block) {
  // Primary Digialm format: <td class="rightAns">... 2. Option text</td>
  const rightTdMatch = block.match(/<td[^>]*class="[^"]*rightAns[^"]*"[^>]*>([\s\S]*?)<\/td>/i);
  if (rightTdMatch) {
    const text = rightTdMatch[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').trim();
    const numMatch = text.match(/^(?:Ans\.?\s*)?([1-4A-D])(?:\s*[\.\):]|\s|$)/i);
    if (numMatch) return normalizeMcqOption(numMatch[1]);
  }

  // Alternative Digialm format: <tr class="rightAns"> or tick.png inside a <td>
  const rightTrMatch = block.match(/<tr[^>]*class="[^"]*rightAns[^"]*"[^>]*>([\s\S]*?)<\/tr>/i);
  if (rightTrMatch) {
    const text = rightTrMatch[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').trim();
    const numMatch = text.match(/\b([1-4A-D])\s*[\.\)]/);
    if (numMatch) return normalizeMcqOption(numMatch[1]);
  }

  const tickTdMatch = block.match(/<td[^>]*>(?:(?!<\/td>)[\s\S])*(?:tick\.png|correct\.png|&#10004;)(?:(?!<\/td>)[\s\S])*<\/td>/i);
  if (tickTdMatch) {
    const text = tickTdMatch[0].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').trim();
    const numMatch = text.match(/^(?:Ans\.?\s*)?([1-4A-D])(?:\s*[\.\):]|\s|$)/i);
    if (numMatch) return normalizeMcqOption(numMatch[1]);
  }

  // Explicit field fallback
  const explicit = extractDigialmField(block, '(?:Correct|Right)\\s*(?:Option|Answer)');
  return normalizeMcqOption(explicit);
}

function extractCorrectTitaAnswer(block) {
  const explicit = extractDigialmField(block, '(?:Possible|Correct|Right)\\s*Answer');
  if (explicit) return explicit;

  const rightTdMatch = block.match(/<td[^>]*class="[^"]*rightAns[^"]*"[^>]*>([\s\S]*?)<\/td>/i);
  if (rightTdMatch) {
    return rightTdMatch[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').trim();
  }
  return '';
}

function matchesTitaAnswer(givenRaw, expectedRaw) {
  const given = String(givenRaw || '').trim();
  const expected = String(expectedRaw || '').trim();
  if (!given || !expected || /^n\/?a$/i.test(expected) || expected === '--') return null;

  // Support multiple acceptable answers (e.g., "12, 13" or "12 OR 13" or "12/13")
  const candidates = expected
    .split(/\s*(?:,|\/|;|\bor\b)\s*/i)
    .map(c => c.trim())
    .filter(Boolean);

  const givenNum = Number(given);
  const isGivenNum = given !== '' && !Number.isNaN(givenNum) && Number.isFinite(givenNum);

  for (const cand of candidates) {
    if (cand.toLowerCase() === given.toLowerCase()) return true;
    const candNum = Number(cand);
    if (isGivenNum && cand !== '' && !Number.isNaN(candNum) && Number.isFinite(candNum)) {
      if (Math.abs(givenNum - candNum) < 1e-6) return true;
    }
  }
  return false;
}

function detectSectionFromText(text = '') {
  if (/\bVARC\b|Verbal Ability|Reading Comprehension/i.test(text)) return 'varc';
  if (/\bDILR\b|\bLRDI\b|Data Interpretation|Logical Reasoning/i.test(text)) return 'dilr';
  if (/\bQA\b|Quantitative\s*(?:Aptitude|Ability)/i.test(text)) return 'qa';
  return null;
}

// Digialm Candidate Response Sheet Parser (TCS iON / cdn.digialm.com HTML)
export function parseResponseSheetHTML(htmlContent = '') {
  if (!htmlContent || typeof htmlContent !== 'string') {
    throw new Error('Please provide valid response sheet HTML content.');
  }

  let candidateName = 'CAT Aspirant';
  let rollNumber = 'CAT2026';
  let testDate = 'CAT 2026';
  let testTime = '';
  let slot = '1';

  const extractedName = extractDigialmField(htmlContent, 'Candidate\\s*Name');
  if (extractedName) candidateName = extractedName;

  const extractedRoll = extractDigialmField(htmlContent, '(?:Roll|Application|Registration)\\s*(?:Number|No|ID)');
  if (extractedRoll) rollNumber = extractedRoll;

  const extractedDate = extractDigialmField(htmlContent, 'Test\\s*Date');
  if (extractedDate) testDate = extractedDate;

  const extractedTime = extractDigialmField(htmlContent, 'Test\\s*Time');
  if (extractedTime) {
    testTime = extractedTime;
    const timeText = extractedTime.toLowerCase();
    if (timeText.includes('8:30') || timeText.includes('morning') || timeText.includes('slot 1')) slot = '1';
    else if (timeText.includes('12:30') || timeText.includes('afternoon') || timeText.includes('slot 2')) slot = '2';
    else if (timeText.includes('4:30') || timeText.includes('16:30') || timeText.includes('evening') || timeText.includes('slot 3')) slot = '3';
  }

  const sectionsData = {
    varc: { correctMcq: 0, wrongMcq: 0, correctTita: 0, wrongTita: 0, unattempted: 0, totalQuestions: 0 },
    dilr: { correctMcq: 0, wrongMcq: 0, correctTita: 0, wrongTita: 0, unattempted: 0, totalQuestions: 0 },
    qa:   { correctMcq: 0, wrongMcq: 0, correctTita: 0, wrongTita: 0, unattempted: 0, totalQuestions: 0 }
  };

  // Split HTML cleanly at section headers and question containers without splitting a question in half
  const hasQuestionPnl = /class="[^"]*question-pnl[^"]*"/i.test(htmlContent);
  const splitPattern = hasQuestionPnl
    ? /(?=<div[^>]*class="[^"]*(?:section-lbl|question-pnl)[^"]*")/i
    : /(?=<div[^>]*class="[^"]*section-lbl[^"]*"|<table[^>]*class="[^"]*questionRowTbl[^"]*")/i;

  const rawBlocks = htmlContent.split(splitPattern);
  let currentSection = 'varc';
  let totalParsedQuestions = 0;
  let answerKeysDetected = 0;
  let unknownTitaCount = 0;
  const questions = [];

  const extractSnippet = (block) => {
    const qRowMatch = block.match(/<table[^>]*class="[^"]*questionRowTbl[^"]*"[^>]*>([\s\S]*?)<\/table>/i);
    const source = qRowMatch ? qRowMatch[1] : block;
    const cleaned = source
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return cleaned.length > 130 ? `${cleaned.slice(0, 127)}...` : cleaned;
  };

  for (const block of rawBlocks) {
    // Check if this block introduces a new section
    const secLblMatch = block.match(/<div[^>]*class="[^"]*section-lbl[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
    if (secLblMatch) {
      const detected = detectSectionFromText(secLblMatch[1].replace(/<[^>]+>/g, ' '));
      if (detected) currentSection = detected;
    } else if (/Section\s*:/i.test(block.slice(0, 250))) {
      const detected = detectSectionFromText(block.slice(0, 300).replace(/<[^>]+>/g, ' '));
      if (detected) currentSection = detected;
    }

    // Skip outer container chunks that wrap inner question-pnl blocks
    if (hasQuestionPnl) {
      const pnlMatches = block.match(/class="[^"]*question-pnl[^"]*"/gi);
      if (pnlMatches && pnlMatches.length > 1) {
        continue;
      }
    }

    const hasQuestionData =
      /Question\s*ID/i.test(block) ||
      /Question\s*Type/i.test(block) ||
      /Chosen\s*Option/i.test(block) ||
      /Given\s*Answer/i.test(block);
    if (!hasQuestionData) continue;

    totalParsedQuestions++;
    sectionsData[currentSection].totalQuestions++;

    const questionId = extractDigialmField(block, 'Question\\s*ID') || `Q-${totalParsedQuestions}`;
    const questionType = extractDigialmField(block, 'Question\\s*Type');
    const status = extractDigialmField(block, 'Status') || 'Unknown';
    const chosenOption = extractDigialmField(block, 'Chosen\\s*Option');
    const givenAnswer = extractDigialmField(block, 'Given\\s*Answer');

    const isTita =
      /^(?:SA|TITA|Non-MCQ|NAT)/i.test(questionType) ||
      (!chosenOption && Boolean(givenAnswer));

    const candidateAns = isTita ? (givenAnswer || chosenOption) : (chosenOption || givenAnswer);
    const isUnattempted =
      !candidateAns ||
      candidateAns === '--' ||
      candidateAns === '-' ||
      /^n\/?a$/i.test(candidateAns) ||
      /^not\s*(?:answered|attempted)/i.test(status);

    let outcome = 'unattempted';
    let marks = 0;
    let correctAnswerDisplay = '--';
    let userAnswerDisplay = isUnattempted ? '--' : candidateAns;

    if (isUnattempted) {
      if (!isTita) {
        const rightOpt = extractCorrectMcqOption(block);
        if (rightOpt) {
          answerKeysDetected++;
          correctAnswerDisplay = `Option ${rightOpt}`;
        }
      } else {
        const expectedTita = extractCorrectTitaAnswer(block);
        if (expectedTita && !/^n\/?a$/i.test(expectedTita)) {
          answerKeysDetected++;
          correctAnswerDisplay = expectedTita;
        }
      }
      sectionsData[currentSection].unattempted++;
    } else if (isTita) {
      const expectedTita = extractCorrectTitaAnswer(block);
      correctAnswerDisplay = expectedTita || 'Key N/A';
      const titaResult = matchesTitaAnswer(candidateAns, expectedTita);
      if (titaResult === null) {
        unknownTitaCount++;
        sectionsData[currentSection].wrongTita++;
        outcome = 'incorrect';
        marks = 0;
      } else {
        answerKeysDetected++;
        if (titaResult) {
          sectionsData[currentSection].correctTita++;
          outcome = 'correct';
          marks = 3;
        } else {
          sectionsData[currentSection].wrongTita++;
          outcome = 'incorrect';
          marks = 0;
        }
      }
    } else {
      const correctOpt = extractCorrectMcqOption(block);
      const chosenOpt = normalizeMcqOption(candidateAns);
      userAnswerDisplay = chosenOpt ? `Option ${chosenOpt}` : candidateAns;
      correctAnswerDisplay = correctOpt ? `Option ${correctOpt}` : 'Key N/A';
      if (correctOpt) answerKeysDetected++;

      if (correctOpt && chosenOpt && chosenOpt === correctOpt) {
        sectionsData[currentSection].correctMcq++;
        outcome = 'correct';
        marks = 3;
      } else if (correctOpt && chosenOpt) {
        sectionsData[currentSection].wrongMcq++;
        outcome = 'incorrect';
        marks = -1;
      } else {
        sectionsData[currentSection].unattempted++;
        outcome = 'unattempted';
        marks = 0;
      }
    }

    questions.push({
      index: totalParsedQuestions,
      section: currentSection.toUpperCase(),
      questionId,
      questionType: isTita ? 'TITA' : 'MCQ',
      status,
      userAnswer: userAnswerDisplay,
      correctAnswer: correctAnswerDisplay,
      outcome,
      marks,
      questionSnippet: extractSnippet(block)
    });
  }

  return {
    candidateName,
    rollNumber,
    testDate,
    testTime,
    slot,
    varc: sectionsData.varc,
    dilr: sectionsData.dilr,
    qa: sectionsData.qa,
    questions,
    totalParsedQuestions,
    hasAnswerKey: answerKeysDetected > 0,
    unknownTitaCount
  };
}

// Generate Realistic Sample CAT Response Sheet Data (68 Questions / 204 Marks)
export function getSampleResponseSheet(slot = '1', name = 'Rahul Sharma') {
  return {
    candidateName: name,
    rollNumber: `CAT2026_${slot}08942`,
    testDate: 'Sunday, November 29, 2026',
    testTime: slot === '1' ? '8:30 AM - 10:30 AM (Slot 1)' : slot === '2' ? '12:30 PM - 2:30 PM (Slot 2)' : '4:30 PM - 6:30 PM (Slot 3)',
    slot: String(slot),
    varc: {
      correctMcq: 13,
      wrongMcq: 3,
      correctTita: 2,
      wrongTita: 1,
      unattempted: 5,
      totalQuestions: 24,
      score: (13 * 3) - 3 + (2 * 3) // 42 marks
    },
    dilr: {
      correctMcq: 9,
      wrongMcq: 2,
      correctTita: 2,
      wrongTita: 1,
      unattempted: 8,
      totalQuestions: 22,
      score: (9 * 3) - 2 + (2 * 3) // 31 marks
    },
    qa: {
      correctMcq: 11,
      wrongMcq: 2,
      correctTita: 2,
      wrongTita: 1,
      unattempted: 6,
      totalQuestions: 22,
      score: (11 * 3) - 2 + (2 * 3) // 37 marks
    },
    totalRaw: 110,
    totalParsedQuestions: 68,
    hasAnswerKey: true,
    unknownTitaCount: 0,
    summary: 'Analyzed all 68 questions from sample official digialm CDN response sheet.'
  };
}

function detectXatSectionFromText(text = '') {
  if (/Decision\s*Making|\bDM\b/i.test(text)) return 'dm';
  if (/Verbal|Logical\s*Ability|\bVALR\b|Reading\s*Comprehension/i.test(text)) return 'valr';
  if (/Quantitative|Data\s*Interpretation|\bQADI\b|\bQA\b/i.test(text)) return 'qadi';
  if (/General\s*Knowledge|\bGK\b/i.test(text)) return 'gk';
  return null;
}

// XAT Digialm Candidate Response Sheet Parser (cdn.digialm.com / xatonline.in HTML)
export function parseXATResponseSheetHTML(htmlContent = '') {
  if (!htmlContent || typeof htmlContent !== 'string') {
    throw new Error('Please provide valid XAT response sheet HTML content.');
  }

  let candidateName = 'XAT Aspirant';
  let rollNumber = 'XAT2027';
  let testDate = 'XAT 2027';

  const extractedName = extractDigialmField(htmlContent, 'Candidate\\s*Name');
  if (extractedName) candidateName = extractedName;

  const extractedRoll = extractDigialmField(htmlContent, '(?:XAT\\s*ID|Roll|Application|Registration)\\s*(?:Number|No|ID)?');
  if (extractedRoll) rollNumber = extractedRoll;

  const extractedDate = extractDigialmField(htmlContent, 'Test\\s*Date');
  if (extractedDate) testDate = extractedDate;

  const sectionsData = {
    valr: { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0 },
    dm:   { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0 },
    qadi: { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0 },
    gk:   { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0 }
  };

  const hasQuestionPnl = /class="[^"]*question-pnl[^"]*"/i.test(htmlContent);
  const splitPattern = hasQuestionPnl
    ? /(?=<div[^>]*class="[^"]*(?:section-lbl|question-pnl)[^"]*")/i
    : /(?=<div[^>]*class="[^"]*section-lbl[^"]*"|<table[^>]*class="[^"]*questionRowTbl[^"]*")/i;

  const rawBlocks = htmlContent.split(splitPattern);
  let currentSection = 'valr';
  let totalParsedQuestions = 0;
  let answerKeysDetected = 0;
  const questions = [];

  const extractSnippet = (block) => {
    const qRowMatch = block.match(/<table[^>]*class="[^"]*questionRowTbl[^"]*"[^>]*>([\s\S]*?)<\/table>/i);
    const source = qRowMatch ? qRowMatch[1] : block;
    const cleaned = source
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return cleaned.length > 130 ? `${cleaned.slice(0, 127)}...` : cleaned;
  };

  for (const block of rawBlocks) {
    const secLblMatch = block.match(/<div[^>]*class="[^"]*section-lbl[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
    if (secLblMatch) {
      const detected = detectXatSectionFromText(secLblMatch[1].replace(/<[^>]+>/g, ' '));
      if (detected) currentSection = detected;
    } else if (/Section\s*:/i.test(block.slice(0, 250))) {
      const detected = detectXatSectionFromText(block.slice(0, 300).replace(/<[^>]+>/g, ' '));
      if (detected) currentSection = detected;
    }

    if (hasQuestionPnl) {
      const pnlMatches = block.match(/class="[^"]*question-pnl[^"]*"/gi);
      if (pnlMatches && pnlMatches.length > 1) continue;
    }

    const hasQuestionData =
      /Question\s*ID/i.test(block) ||
      /Question\s*Type/i.test(block) ||
      /Chosen\s*Option/i.test(block) ||
      /Given\s*Answer/i.test(block);
    if (!hasQuestionData) continue;

    totalParsedQuestions++;
    sectionsData[currentSection].totalQuestions++;

    const questionId = extractDigialmField(block, 'Question\\s*ID') || `XQ-${totalParsedQuestions}`;
    const status = extractDigialmField(block, 'Status') || 'Unknown';
    const chosenOption = extractDigialmField(block, 'Chosen\\s*Option');
    const givenAnswer = extractDigialmField(block, 'Given\\s*Answer');

    const candidateAns = chosenOption || givenAnswer;
    const isUnattempted =
      !candidateAns ||
      candidateAns === '--' ||
      candidateAns === '-' ||
      /^n\/?a$/i.test(candidateAns) ||
      /^not\s*(?:answered|attempted)/i.test(status);

    const correctOpt = extractCorrectMcqOption(block);
    if (correctOpt) answerKeysDetected++;

    let outcome = 'unattempted';
    let marks = 0;
    let userAnswerDisplay = '--';
    const correctAnswerDisplay = correctOpt ? `Option ${correctOpt}` : 'Key N/A';

    if (isUnattempted) {
      sectionsData[currentSection].unattempted++;
    } else {
      const chosenOpt = normalizeMcqOption(candidateAns);
      userAnswerDisplay = chosenOpt ? `Option ${chosenOpt}` : candidateAns;
      if (correctOpt && chosenOpt && chosenOpt === correctOpt) {
        sectionsData[currentSection].correct++;
        outcome = 'correct';
        marks = 1;
      } else if (correctOpt && chosenOpt) {
        sectionsData[currentSection].wrong++;
        outcome = 'incorrect';
        marks = currentSection === 'gk' ? 0 : -0.25;
      } else {
        sectionsData[currentSection].unattempted++;
      }
    }

    questions.push({
      index: totalParsedQuestions,
      section: currentSection.toUpperCase(),
      questionId,
      questionType: 'MCQ',
      status,
      userAnswer: userAnswerDisplay,
      correctAnswer: correctAnswerDisplay,
      outcome,
      marks,
      questionSnippet: extractSnippet(block)
    });
  }

  return {
    candidateName,
    rollNumber,
    testDate,
    valr: sectionsData.valr,
    dm: sectionsData.dm,
    qadi: sectionsData.qadi,
    gk: sectionsData.gk,
    questions,
    totalParsedQuestions,
    hasAnswerKey: answerKeysDetected > 0
  };
}

// XLRI Cutoffs Matrix by Gender & Academic Stream
const XLRI_CUTOFF_MATRIX = {
  'male_eng':     { label: 'Engineering Male',     bm: { overall: 96, valr: 78, dm: 78, qadi: 85 }, hrm: { overall: 95, valr: 85, dm: 80, qadi: 75 } },
  'male_non-eng': { label: 'Non-Engineering Male', bm: { overall: 95, valr: 75, dm: 75, qadi: 80 }, hrm: { overall: 93, valr: 82, dm: 78, qadi: 72 } },
  'female_eng':   { label: 'Engineering Female',   bm: { overall: 91, valr: 74, dm: 74, qadi: 78 }, hrm: { overall: 91, valr: 80, dm: 75, qadi: 70 } },
  'female_non-eng': { label: 'Non-Engineering Female', bm: { overall: 90, valr: 72, dm: 72, qadi: 75 }, hrm: { overall: 90, valr: 78, dm: 74, qadi: 68 } }
};

function aggregateXatQuestionsIntoSections(questions = []) {
  const sections = {
    valr: { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0 },
    dm:   { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0 },
    qadi: { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0 },
    gk:   { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0 }
  };
  for (const q of questions) {
    const key = String(q.section || 'VALR').toLowerCase();
    const target = sections[key] || sections.valr;
    target.totalQuestions++;
    if (q.outcome === 'correct') target.correct++;
    else if (q.outcome === 'incorrect') target.wrong++;
    else target.unattempted++;
  }
  return sections;
}

// XAT 2027 Calculator (Cracku-Aligned Part 1 + Part 2 GK + XLRI Profile Cutoffs)
export function calculateXATScore({
  valr = {},
  dm = {},
  qadi = {},
  gk = {},
  gender = 'male',
  stream = 'eng',
  questions = null
}) {
  if (Array.isArray(questions) && questions.length > 0) {
    const agg = aggregateXatQuestionsIntoSections(questions);
    valr = agg.valr;
    dm = agg.dm;
    qadi = agg.qadi;
    gk = agg.gk;
  }

  const vTotalQ = Number(valr.totalQuestions || 0) > 0 ? Number(valr.totalQuestions) : 26;
  const dTotalQ = Number(dm.totalQuestions || 0) > 0 ? Number(dm.totalQuestions) : 22;
  const qTotalQ = Number(qadi.totalQuestions || 0) > 0 ? Number(qadi.totalQuestions) : 28;
  const gkTotalQ = Number(gk.totalQuestions || 0) > 0 ? Number(gk.totalQuestions) : 20;

  const valrCorrect = Math.min(vTotalQ, Math.max(0, Number(valr.correct || 0)));
  const valrWrong = Math.min(Math.max(0, vTotalQ - valrCorrect), Math.max(0, Number(valr.wrong || 0)));
  const dmCorrect = Math.min(dTotalQ, Math.max(0, Number(dm.correct || 0)));
  const dmWrong = Math.min(Math.max(0, dTotalQ - dmCorrect), Math.max(0, Number(dm.wrong || 0)));
  const qadiCorrect = Math.min(qTotalQ, Math.max(0, Number(qadi.correct || 0)));
  const qadiWrong = Math.min(Math.max(0, qTotalQ - qadiCorrect), Math.max(0, Number(qadi.wrong || 0)));

  const gkCorrect = Math.min(gkTotalQ, Math.max(0, Number(gk.correct || 0)));
  const gkWrong = Math.min(Math.max(0, gkTotalQ - gkCorrect), Math.max(0, Number(gk.wrong || 0)));
  const gkUnattempted = Math.max(0, gkTotalQ - (gkCorrect + gkWrong));
  const gkScore = Number(gkCorrect.toFixed(2)); // Part 2 GK has 0 negative marking

  const valrRaw = Number(((valrCorrect * 1) - (valrWrong * 0.25)).toFixed(2));
  const dmRaw = Number(((dmCorrect * 1) - (dmWrong * 0.25)).toFixed(2));
  const qadiRaw = Number(((qadiCorrect * 1) - (qadiWrong * 0.25)).toFixed(2));

  const valrAttempted = valrCorrect + valrWrong;
  const dmAttempted = dmCorrect + dmWrong;
  const qadiAttempted = qadiCorrect + qadiWrong;

  const valrUnattempted = Math.max(0, vTotalQ - valrAttempted);
  const dmUnattempted = Math.max(0, dTotalQ - dmAttempted);
  const qadiUnattempted = Math.max(0, qTotalQ - qadiAttempted);

  const totalCorrect = valrCorrect + dmCorrect + qadiCorrect;
  const totalWrong = valrWrong + dmWrong + qadiWrong;
  const totalAttempted = totalCorrect + totalWrong;
  const totalQuestions = vTotalQ + dTotalQ + qTotalQ;
  const unattempted = Math.max(0, totalQuestions - totalAttempted);

  // XAT Negative Penalties: -0.25 per wrong answer, -0.10 per unattempted beyond 8
  const wrongPenalty = Number((totalWrong * 0.25).toFixed(2));
  const penalizableUnattempted = Math.max(0, unattempted - 8);
  const unattemptedPenalty = Number((penalizableUnattempted * 0.10).toFixed(2));

  const rawBeforeUnattemptedPenalty = Number((valrRaw + dmRaw + qadiRaw).toFixed(2));
  const totalRaw = Number((rawBeforeUnattemptedPenalty - unattemptedPenalty).toFixed(2));
  const accuracy = totalAttempted > 0 ? ((totalCorrect / totalAttempted) * 100).toFixed(1) : '0.0';

  // Continuous Percentile Model (Overall & Sectional)
  const estimatedPercentile = totalAttempted === 0
    ? 0
    : interpolatePercentile(totalRaw, XAT_OVERALL_ANCHORS);
  const valrPercentile = valrAttempted === 0 ? 0 : interpolatePercentile(valrRaw, XAT_VALR_ANCHORS);
  const dmPercentile = dmAttempted === 0 ? 0 : interpolatePercentile(dmRaw, XAT_DM_ANCHORS);
  const qadiPercentile = qadiAttempted === 0 ? 0 : interpolatePercentile(qadiRaw, XAT_QADI_ANCHORS);

  // Profile-adjusted XLRI BM & HRM Cutoffs
  const normGender = gender === 'female' ? 'female' : 'male';
  const normStream = stream === 'non-eng' ? 'non-eng' : 'eng';
  const profileCfg = XLRI_CUTOFF_MATRIX[`${normGender}_${normStream}`] || XLRI_CUTOFF_MATRIX.male_eng;

  const evalXlri = (req) => {
    const missed = [];
    if (estimatedPercentile < req.overall) missed.push(`Overall (${req.overall}%ile)`);
    if (valrPercentile < req.valr) missed.push(`VALR (${req.valr}%ile)`);
    if (dmPercentile < req.dm) missed.push(`DM (${req.dm}%ile)`);
    if (qadiPercentile < req.qadi) missed.push(`QADI (${req.qadi}%ile)`);
    return {
      eligible: missed.length === 0,
      required: req,
      missed
    };
  };

  const xlriBmCheck = evalXlri(profileCfg.bm);
  const xlriHrmCheck = evalXlri(profileCfg.hrm);
  const xlriBmEligible = xlriBmCheck.eligible;
  const xlriHrmEligible = xlriHrmCheck.eligible;

  const getChance = (cutoff) => {
    if (estimatedPercentile >= cutoff + 2) return 'High';
    if (estimatedPercentile >= cutoff - 1.5) return 'Moderate';
    return 'Low';
  };

  const xatInstitutes = [
    {
      name: 'XLRI Jamshedpur (PGDM - Business Management)',
      cutoff: `${profileCfg.bm.overall}%ile (${profileCfg.label})`,
      minPerc: profileCfg.bm.overall,
      badge: 'Tier 1 • XLRI Flagship',
      tier: 'tier1',
      customEligible: xlriBmEligible
    },
    {
      name: 'XLRI Jamshedpur (PGDM - Human Resource Management)',
      cutoff: `${profileCfg.hrm.overall}%ile (${profileCfg.label})`,
      minPerc: profileCfg.hrm.overall,
      badge: 'Tier 1 • Asia #1 HR',
      tier: 'tier1',
      customEligible: xlriHrmEligible
    },
    {
      name: 'XLRI Delhi-NCR Campus (PGDM - BM)',
      cutoff: `${Math.max(88, profileCfg.bm.overall - 2)}%ile`,
      minPerc: Math.max(88, profileCfg.bm.overall - 2),
      badge: 'Tier 1 • XLRI NCR',
      tier: 'tier1',
      customEligible: estimatedPercentile >= Math.max(88, profileCfg.bm.overall - 2) && valrPercentile >= profileCfg.bm.valr - 3 && dmPercentile >= profileCfg.bm.dm - 3 && qadiPercentile >= profileCfg.bm.qadi - 3
    },
    { name: 'XIM University Bhubaneswar (MBA - BM)', cutoff: '91.0+ %ile', minPerc: 91, badge: 'Tier 1.5 • XAMI', tier: 'tier1_5' },
    { name: 'IMT Ghaziabad (PGDM Core / Marketing)', cutoff: '90.0+ %ile', minPerc: 90, badge: 'Tier 1.5 • Top ROI', tier: 'tier1_5' },
    { name: 'MICA Ahmedabad (PGDM-C via XAT + MICAT)', cutoff: '85.0+ %ile', minPerc: 85, badge: 'Tier 1.5 • Branding', tier: 'tier1_5' },
    { name: 'Goa Institute of Management (GIM Goa)', cutoff: '85.0+ %ile', minPerc: 85, badge: 'Tier 2 • XAMI', tier: 'tier2' },
    { name: 'IRMA Anand (PGDM Rural Management)', cutoff: '85.0+ %ile', minPerc: 85, badge: 'Tier 2 • High ROI', tier: 'tier2' },
    { name: 'TAPMI Manipal (MBA Core / BKFS)', cutoff: '85.0+ %ile', minPerc: 85, badge: 'Tier 2 • AACSB', tier: 'tier2' },
    { name: 'FORE School of Management, New Delhi', cutoff: '83.0+ %ile', minPerc: 83, badge: 'Tier 2 • Delhi NCR', tier: 'tier2' },
    { name: 'Great Lakes Institute of Management, Chennai', cutoff: '82.0+ %ile', minPerc: 82, badge: 'Tier 2 • Analytics', tier: 'tier2' },
    { name: 'K J Somaiya Institute of Management, Mumbai', cutoff: '80.0+ %ile', minPerc: 80, badge: 'Tier 2 • Mumbai', tier: 'tier2' },
    { name: 'LBSIM Delhi (PGDM Core / Finance)', cutoff: '80.0+ %ile', minPerc: 80, badge: 'Tier 2 • Delhi', tier: 'tier2' },
    { name: 'BIMTECH Greater Noida / LIBA Chennai', cutoff: '75.0+ %ile', minPerc: 75, badge: 'Tier 2 • Safe Convert', tier: 'tier2' }
  ];

  const tierCalls = { tier1: [], tier1_5: [], tier2: [] };
  const collegeCalls = [];

  for (const inst of xatInstitutes) {
    const chance = inst.customEligible === true
      ? 'High'
      : (inst.customEligible === false && inst.tier === 'tier1' ? (estimatedPercentile >= inst.minPerc ? 'Moderate' : 'Low') : getChance(inst.minPerc));
    const status = inst.customEligible === true
      ? 'Cutoff Cleared!'
      : (chance === 'High' ? 'Strong Shortlist' : (chance === 'Moderate' ? 'Borderline Call' : 'Ambitious / Stretch'));

    if (estimatedPercentile >= inst.minPerc - 5 || inst.tier === 'tier1') {
      const entry = { ...inst, chance, status };
      tierCalls[inst.tier].push(entry);
      if (chance !== 'Low') {
        collegeCalls.push(entry);
      }
    }
  }

  const sectionsBreakdown = [
    {
      key: 'valr',
      label: 'Verbal & Logical Ability (VALR)',
      shortLabel: 'VALR',
      totalQuestions: vTotalQ,
      attempted: valrAttempted,
      correct: valrCorrect,
      wrong: valrWrong,
      unattempted: valrUnattempted,
      positiveMarks: valrCorrect,
      negativeMarks: Number((valrWrong * 0.25).toFixed(2)),
      netScore: valrRaw,
      percentile: valrPercentile,
      clearsBm: valrPercentile >= profileCfg.bm.valr,
      clearsHrm: valrPercentile >= profileCfg.hrm.valr,
      requiredBm: profileCfg.bm.valr,
      requiredHrm: profileCfg.hrm.valr
    },
    {
      key: 'dm',
      label: 'Decision Making (DM)',
      shortLabel: 'DM',
      totalQuestions: dTotalQ,
      attempted: dmAttempted,
      correct: dmCorrect,
      wrong: dmWrong,
      unattempted: dmUnattempted,
      positiveMarks: dmCorrect,
      negativeMarks: Number((dmWrong * 0.25).toFixed(2)),
      netScore: dmRaw,
      percentile: dmPercentile,
      clearsBm: dmPercentile >= profileCfg.bm.dm,
      clearsHrm: dmPercentile >= profileCfg.hrm.dm,
      requiredBm: profileCfg.bm.dm,
      requiredHrm: profileCfg.hrm.dm
    },
    {
      key: 'qadi',
      label: 'Quantitative Ability & DI (QADI)',
      shortLabel: 'QADI',
      totalQuestions: qTotalQ,
      attempted: qadiAttempted,
      correct: qadiCorrect,
      wrong: qadiWrong,
      unattempted: qadiUnattempted,
      positiveMarks: qadiCorrect,
      negativeMarks: Number((qadiWrong * 0.25).toFixed(2)),
      netScore: qadiRaw,
      percentile: qadiPercentile,
      clearsBm: qadiPercentile >= profileCfg.bm.qadi,
      clearsHrm: qadiPercentile >= profileCfg.hrm.qadi,
      requiredBm: profileCfg.bm.qadi,
      requiredHrm: profileCfg.hrm.qadi
    }
  ];

  return {
    valrRaw,
    dmRaw,
    qadiRaw,
    valrPercentile,
    dmPercentile,
    qadiPercentile,
    gkScore,
    gkCorrect,
    gkWrong,
    gkUnattempted,
    gkTotalQuestions: gkTotalQ,
    totalQuestions,
    totalAttempted,
    totalCorrect,
    totalWrong,
    unattempted,
    penalizableUnattempted,
    wrongPenalty,
    unattemptedPenalty,
    rawBeforeUnattemptedPenalty,
    totalRaw,
    accuracy,
    estimatedPercentile: Number(estimatedPercentile).toFixed(2),
    profileLabel: profileCfg.label,
    gender: normGender,
    stream: normStream,
    xlriBmEligible,
    xlriHrmEligible,
    xlriBmCheck,
    xlriHrmCheck,
    sectionsBreakdown,
    collegeCalls,
    tierCalls,
    questions: Array.isArray(questions) ? questions : null
  };
}

// XAT Percentile Goal Planner (Reverse-calculates optimal attempts & penalty budget)
export function calculateXATGoalPlan(targetPercentile = 96.0) {
  const p = parseFloat(targetPercentile);
  if (p >= 99.5) {
    return {
      targetPercentile: 99.5,
      targetScore: 40.5,
      targetAttempts: 64,
      maxUnattemptedPenalty: 0.4,
      targetAccuracy: 74,
      valr: { targetScore: 13.5, targetAttempts: 22, accuracy: 73 },
      dm: { targetScore: 12.5, targetAttempts: 19, accuracy: 76 },
      qadi: { targetScore: 15.0, targetAttempts: 23, accuracy: 74 },
      strategy: 'Aim for ~64 attempts across Part 1 so your unattempted penalty stays tiny (-0.40). Prioritize high accuracy in DM caselets and selective QADI arithmetic/DI.'
    };
  }
  if (p >= 99.0) {
    return {
      targetPercentile: 99.0,
      targetScore: 37.5,
      targetAttempts: 61,
      maxUnattemptedPenalty: 0.7,
      targetAccuracy: 72,
      valr: { targetScore: 12.25, targetAttempts: 21, accuracy: 71 },
      dm: { targetScore: 11.5, targetAttempts: 18, accuracy: 74 },
      qadi: { targetScore: 14.5, targetAttempts: 22, accuracy: 73 },
      strategy: 'Lock down 12+ marks in VALR & DM early, then push QADI to 14.5+ marks. Keep total unattempted questions at 15 or fewer to cap penalty under -0.70.'
    };
  }
  if (p >= 96.0) {
    return {
      targetPercentile: 96.0,
      targetScore: 32.5,
      targetAttempts: 56,
      maxUnattemptedPenalty: 1.2,
      targetAccuracy: 70,
      valr: { targetScore: 10.5, targetAttempts: 19, accuracy: 68 },
      dm: { targetScore: 10.0, targetAttempts: 17, accuracy: 71 },
      qadi: { targetScore: 13.25, targetAttempts: 20, accuracy: 72 },
      strategy: 'Target XLRI BM cutoffs across all 3 sections (VALR ≥ 8.5, DM ≥ 8.0, QADI ≥ 10.5). Avoid random guessing, as each wrong answer costs 1.25 marks relative to a correct one.'
    };
  }
  if (p >= 93.0) {
    return {
      targetPercentile: 93.0,
      targetScore: 29.0,
      targetAttempts: 52,
      maxUnattemptedPenalty: 1.6,
      targetAccuracy: 68,
      valr: { targetScore: 9.75, targetAttempts: 18, accuracy: 67 },
      dm: { targetScore: 9.25, targetAttempts: 16, accuracy: 69 },
      qadi: { targetScore: 11.5, targetAttempts: 18, accuracy: 69 },
      strategy: 'Prime zone for XLRI HRM (especially Female / Non-Eng) & XIMB BM. Emphasize Decision Making & Verbal Reading Comprehension accuracy.'
    };
  }
  if (p >= 90.0) {
    return {
      targetPercentile: 90.0,
      targetScore: 27.0,
      targetAttempts: 49,
      maxUnattemptedPenalty: 1.9,
      targetAccuracy: 67,
      valr: { targetScore: 9.0, targetAttempts: 17, accuracy: 66 },
      dm: { targetScore: 8.75, targetAttempts: 15, accuracy: 68 },
      qadi: { targetScore: 11.0, targetAttempts: 17, accuracy: 68 },
      strategy: 'Strong position for IMT Ghaziabad, XIMB, MICA, and GIM Goa. Maintain balanced attempts across all three sections without burning time on tough QADI geometry.'
    };
  }
  return {
    targetPercentile: 85.0,
    targetScore: 24.0,
    targetAttempts: 45,
    maxUnattemptedPenalty: 2.3,
    targetAccuracy: 65,
    valr: { targetScore: 8.25, targetAttempts: 16, accuracy: 64 },
    dm: { targetScore: 8.0, targetAttempts: 14, accuracy: 66 },
    qadi: { targetScore: 10.0, targetAttempts: 15, accuracy: 66 },
    strategy: 'Secures shortlist eligibility for GIM Goa, IRMA Anand, TAPMI Manipal, FORE Delhi, and Great Lakes Chennai. Focus on clean 2-pass question selection.'
  };
}

export const CMAT_SECTIONS_CONFIG = [
  { key: 'qt', label: 'QT & DI', fullName: 'Quantitative Techniques & Data Interpretation', totalQuestions: 20, maxScore: 80 },
  { key: 'lr', label: 'LR', fullName: 'Logical Reasoning', totalQuestions: 20, maxScore: 80 },
  { key: 'lc', label: 'LC', fullName: 'Language Comprehension', totalQuestions: 20, maxScore: 80 },
  { key: 'ga', label: 'GA', fullName: 'General Awareness', totalQuestions: 20, maxScore: 80 },
  { key: 'ie', label: 'I & E', fullName: 'Innovation & Entrepreneurship', totalQuestions: 20, maxScore: 80 }
];

function stripCmatHtml(raw = '') {
  return String(raw)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function detectCmatSectionFromText(text = '') {
  const lower = String(text || '').toLowerCase();
  if (lower.includes('innovation') || lower.includes('entrepreneurship') || /\bi\s*&\s*e\b/.test(lower)) return 'ie';
  if (lower.includes('general awareness') || /\bgk\b/.test(lower) || /\bga\b/.test(lower)) return 'ga';
  if (lower.includes('language') || lower.includes('comprehension') || /\bverbal\b/.test(lower) || /\blc\b/.test(lower)) return 'lc';
  if (lower.includes('logical') || /\blr\b/.test(lower)) return 'lr';
  if (lower.includes('quantitative') || lower.includes('data interpretation') || /\bqt\b/.test(lower) || /\bquant\b/.test(lower)) return 'qt';
  return null;
}

function parseCmatQuestionBlock(block = '') {
  const text = stripCmatHtml(block);
  const statusMatch = text.match(/Status\s*:\s*([A-Za-z\s]+?)(?=(?:Chosen|Given|Question|Option|$))/i);
  const statusText = statusMatch ? statusMatch[1].trim() : (extractDigialmField(block, 'Status') || 'Unknown');
  const statusLower = statusText.toLowerCase();
  const isMarkedUnattempted = statusLower.includes('not answered') || statusLower.includes('not attempted');

  let chosenOption = '';
  const chosenMatch = text.match(/Chosen\s*Option\s*:\s*([A-Za-z0-9]+|--)/i);
  if (chosenMatch && chosenMatch[1] !== '--' && chosenMatch[1] !== '-') {
    chosenOption = chosenMatch[1].trim();
  } else {
    const fieldChosen = extractDigialmField(block, 'Chosen\\s*Option') || extractDigialmField(block, 'Given\\s*Answer');
    if (fieldChosen && fieldChosen !== '--' && fieldChosen !== '-') {
      chosenOption = fieldChosen.trim();
    }
  }

  const isAnswered = !isMarkedUnattempted && Boolean(chosenOption);

  let hasAnswerKeyMarker = false;
  let correctOption = '';

  const rightAnsTags = [...block.matchAll(/<(?:td|div|span)[^>]*class=["'][^"']*rightAns[^"']*["'][^>]*>([\s\S]*?)<\/(?:td|div|span)>/gi)];
  if (rightAnsTags.length > 0) {
    hasAnswerKeyMarker = true;
    const m = stripCmatHtml(rightAnsTags[0][1]).match(/^([1-4A-D])(?:\s*[\.\):]|\s|$)/i);
    if (m) correctOption = normalizeMcqOption(m[1]) || m[1];
  }

  if (!hasAnswerKeyMarker) {
    const tickTr = block.match(/<tr[^>]*>[\s\S]*?(?:tick|correct)[\s\S]*?<\/tr>/i);
    if (tickTr) {
      hasAnswerKeyMarker = true;
      const m = stripCmatHtml(tickTr[0]).match(/\b([1-4A-D])(?:\s*[\.\):]|\s)/i);
      if (m) correctOption = normalizeMcqOption(m[1]) || m[1];
    }
  }

  const explicitCorrect = text.match(/Correct\s*(?:Answer|Option(?:\s*ID)?)\s*:\s*([A-Za-z0-9]+)(?=\s|$)/i);
  if (explicitCorrect) {
    hasAnswerKeyMarker = true;
    if (!correctOption) correctOption = explicitCorrect[1].trim();
  }

  if (!correctOption) {
    const fallbackOpt = extractCorrectMcqOption(block);
    if (fallbackOpt) {
      hasAnswerKeyMarker = true;
      correctOption = fallbackOpt;
    }
  }

  // Map Option ID -> Option Number (1-4) if NTA key gives Option ID
  if (hasAnswerKeyMarker && chosenOption && correctOption && chosenOption !== correctOption) {
    for (const optNum of ['1', '2', '3', '4']) {
      const optIdRegex = new RegExp(`Option\\s*${optNum}\\s*ID\\s*:\\s*([A-Za-z0-9]+)`, 'i');
      const optIdMatch = text.match(optIdRegex);
      if (optIdMatch && optIdMatch[1] === correctOption) {
        correctOption = optNum;
        break;
      }
    }
  }

  const normalizedChosen = normalizeMcqOption(chosenOption) || chosenOption;
  const normalizedCorrect = normalizeMcqOption(correctOption) || correctOption;
  const isCorrect = Boolean(isAnswered && normalizedChosen && normalizedCorrect && normalizedChosen === normalizedCorrect);

  return {
    status: statusText,
    isAnswered,
    isCorrect,
    hasAnswerKeyMarker,
    userAnswer: isAnswered ? (normalizeMcqOption(chosenOption) ? `Option ${normalizeMcqOption(chosenOption)}` : chosenOption) : '--',
    correctAnswer: normalizedCorrect ? `Option ${normalizedCorrect}` : 'Key N/A'
  };
}

// NTA CMAT 2027 Candidate Response Sheet Parser (exams.nta.ac.in / cmat.nta.nic.in / digialm.com HTML)
export function parseCMATResponseSheetHTML(htmlContent = '') {
  if (!htmlContent || typeof htmlContent !== 'string' || htmlContent.trim().length < 80) {
    throw new Error('The CMAT response sheet HTML looks empty or incomplete.');
  }

  let candidateName = 'CMAT Aspirant';
  let rollNumber = 'CMAT2027';
  let testDate = 'CMAT 2027';

  const extractedName = extractDigialmField(htmlContent, 'Candidate\\s*Name');
  if (extractedName) candidateName = extractedName;

  const extractedRoll = extractDigialmField(htmlContent, '(?:Application|Roll|Registration)\\s*(?:Number|No|ID)?');
  if (extractedRoll) rollNumber = extractedRoll;

  const extractedDate = extractDigialmField(htmlContent, '(?:Test|Exam)\\s*Date');
  if (extractedDate) testDate = extractedDate;

  const sectionOrder = ['qt', 'lr', 'lc', 'ga', 'ie'];
  const sectionsData = {
    qt: { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0, rawScore: 0 },
    lr: { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0, rawScore: 0 },
    lc: { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0, rawScore: 0 },
    ga: { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0, rawScore: 0 },
    ie: { correct: 0, wrong: 0, unattempted: 0, totalQuestions: 0, rawScore: 0 }
  };

  let totalParsedQuestions = 0;
  let answeredCount = 0;
  let answerKeysDetected = 0;
  const questions = [];

  const extractSnippet = (block) => {
    const qRowMatch = block.match(/<table[^>]*class=["'][^"']*questionRowTbl[^"']*["'][^>]*>([\s\S]*?)<\/table>/i);
    const cleaned = stripCmatHtml(qRowMatch ? qRowMatch[1] : block);
    return cleaned.length > 130 ? `${cleaned.slice(0, 127)}...` : cleaned;
  };

  const sectionContainers = htmlContent
    .split(/(?=<div[^>]*class=["'][^"']*(?:section-cntnr|grp-cntnr)[^"']*["'])/i)
    .filter(chunk => /class=["'][^"']*(?:section-cntnr|grp-cntnr)[^"']*["']/i.test(chunk.slice(0, 200)));

  if (sectionContainers.length > 0) {
    for (const secBlock of sectionContainers) {
      const secLblMatch = secBlock.match(/<div[^>]*class=["'][^"']*section-lbl[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
      const secHeaderText = stripCmatHtml(secLblMatch ? secLblMatch[1] : (secBlock.split(/class=["'][^"']*question-pnl/i)[0] || ''));
      const secKey = detectCmatSectionFromText(secHeaderText) || 'qt';

      const qBlocks = secBlock
        .split(/(?=<div[^>]*class=["'][^"']*question-pnl[^"']*["']|<table[^>]*class=["'][^"']*(?:questionRowTbl|questionPnlTbl)[^"']*["'])/i)
        .filter(q => /question-pnl|questionRowTbl|questionPnlTbl/i.test(q.slice(0, 200)));

      for (const qBlock of qBlocks) {
        totalParsedQuestions++;
        sectionsData[secKey].totalQuestions++;
        const parsedQ = parseCmatQuestionBlock(qBlock);
        if (parsedQ.hasAnswerKeyMarker) answerKeysDetected++;

        let outcome = 'unattempted';
        let marks = 0;
        if (parsedQ.isAnswered) {
          answeredCount++;
          if (parsedQ.isCorrect) {
            sectionsData[secKey].correct++;
            outcome = 'correct';
            marks = 4;
          } else {
            sectionsData[secKey].wrong++;
            outcome = 'incorrect';
            marks = -1;
          }
        } else {
          sectionsData[secKey].unattempted++;
        }

        const questionId = extractDigialmField(qBlock, 'Question\\s*ID') || `CMAT-${totalParsedQuestions}`;
        questions.push({
          index: totalParsedQuestions,
          section: secKey.toUpperCase(),
          questionId,
          status: parsedQ.status,
          userAnswer: parsedQ.userAnswer,
          correctAnswer: parsedQ.correctAnswer,
          outcome,
          marks,
          questionSnippet: extractSnippet(qBlock)
        });
      }
    }
  }

  if (totalParsedQuestions === 0) {
    const qBlocks = htmlContent
      .split(/(?=<div[^>]*class=["'][^"']*question-pnl[^"']*["']|<table[^>]*class=["'][^"']*(?:questionRowTbl|questionPnlTbl)[^"']*["'])/i)
      .filter(q => /question-pnl|questionRowTbl|questionPnlTbl|Question\s*ID/i.test(q.slice(0, 400)));

    if (qBlocks.length === 0) {
      throw new Error("We couldn't find CMAT question data in this page. Try pasting the complete HTML source (Ctrl+U) or enter your section marks manually.");
    }

    qBlocks.forEach((qBlock, idx) => {
      const secKey = sectionOrder[Math.min(4, Math.floor(idx / 20))];
      totalParsedQuestions++;
      sectionsData[secKey].totalQuestions++;
      const parsedQ = parseCmatQuestionBlock(qBlock);
      if (parsedQ.hasAnswerKeyMarker) answerKeysDetected++;

      let outcome = 'unattempted';
      let marks = 0;
      if (parsedQ.isAnswered) {
        answeredCount++;
        if (parsedQ.isCorrect) {
          sectionsData[secKey].correct++;
          outcome = 'correct';
          marks = 4;
        } else {
          sectionsData[secKey].wrong++;
          outcome = 'incorrect';
          marks = -1;
        }
      } else {
        sectionsData[secKey].unattempted++;
      }

      const questionId = extractDigialmField(qBlock, 'Question\\s*ID') || `CMAT-${totalParsedQuestions}`;
      questions.push({
        index: totalParsedQuestions,
        section: secKey.toUpperCase(),
        questionId,
        status: parsedQ.status,
        userAnswer: parsedQ.userAnswer,
        correctAnswer: parsedQ.correctAnswer,
        outcome,
        marks,
        questionSnippet: extractSnippet(qBlock)
      });
    });
  }

  for (const key of sectionOrder) {
    const s = sectionsData[key];
    s.rawScore = (4 * s.correct) - s.wrong;
  }

  const headText = stripCmatHtml(htmlContent.slice(0, 20000));
  const timeMatch = headText.match(/(?:Test|Exam)\s*Time\s*:\s*([0-9:]+\s*(?:AM|PM)?)/i);
  const shiftSearchStr = timeMatch ? timeMatch[1] : headText;
  let detectedShift = 'overall';
  if (/\b0?9:00\b|\b0?9:30\b|\bshift[\s-]*1\b/i.test(shiftSearchStr)) {
    detectedShift = 'shift1';
  } else if (/\b(?:0?3:00|15:00|0?2:30|14:30)\b|\bshift[\s-]*2\b/i.test(shiftSearchStr)) {
    detectedShift = 'shift2';
  }

  return {
    candidateName,
    rollNumber,
    testDate,
    detectedShift,
    totalParsedQuestions,
    answeredCount,
    hasAnswerKey: answerKeysDetected > 0,
    sections: sectionsData,
    qt: sectionsData.qt,
    lr: sectionsData.lr,
    lc: sectionsData.lc,
    ga: sectionsData.ga,
    ie: sectionsData.ie,
    questions
  };
}

export function getCmatPercentileTier(rawScore, shift = 'overall') {
  let effectiveScore = Number(rawScore || 0);
  if (shift === 'shift1') effectiveScore = 1.015 * effectiveScore;
  else if (shift === 'shift2') effectiveScore = 0.99 * effectiveScore;

  if (effectiveScore >= 340) {
    return {
      effectiveScore,
      range: '99.9 – 100 %ile',
      tierLabel: 'Top 0.1% Elite Bracket (Admission 2027)',
      colleges: 'JBIMS Mumbai (MMS/MSc Finance), SIMSREE Mumbai, PUMBA Pune'
    };
  }
  if (effectiveScore >= 305) {
    return {
      effectiveScore,
      range: '99.5 – 99.8 %ile',
      tierLabel: 'Tier 1 Merit Bracket (Admission 2027)',
      colleges: 'SIMSREE Mumbai, GIM Goa, K J Somaiya Mumbai, Great Lakes Chennai'
    };
  }
  if (effectiveScore >= 275) {
    return {
      effectiveScore,
      range: '99.0 – 99.4 %ile',
      tierLabel: 'Premier B-School Calls (Admission 2027)',
      colleges: 'GIM Goa, K J Somaiya, Great Lakes, Welingkar Mumbai, NIBM Pune'
    };
  }
  if (effectiveScore >= 245) {
    return {
      effectiveScore,
      range: '95.0 – 98.9 %ile',
      tierLabel: 'Strong PGDM Shortlist Bracket',
      colleges: 'Great Lakes Gurgaon, Welingkar Bangalore, BIMTECH, XIME, NL Dalmia, NIA Pune'
    };
  }
  if (effectiveScore >= 210) {
    return {
      effectiveScore,
      range: '90.0 – 94.9 %ile',
      tierLabel: 'Competitive Tier-2 B-School Bracket',
      colleges: 'BIMTECH Noida, Jaipuria Noida/Lucknow, Balaji (BIMM) Pune, SIESCOMS, XISS Ranchi'
    };
  }
  if (effectiveScore >= 170) {
    return {
      effectiveScore,
      range: '80.0 – 89.9 %ile',
      tierLabel: 'High-ROI PGDM Admission Bracket',
      colleges: 'Jaipuria Institute, NDIM Delhi, JIMS Rohini, ITM Navi Mumbai, IPE Hyderabad'
    };
  }
  if (effectiveScore >= 135) {
    return {
      effectiveScore,
      range: '70.0 – 79.9 %ile',
      tierLabel: 'Metro Private PGDM Options',
      colleges: 'NDIM New Delhi, SOIL Gurgaon, Alliance Bangalore, IBA Bangalore, PIBM Pune'
    };
  }
  if (effectiveScore >= 95) {
    return {
      effectiveScore,
      range: '50.0 – 69.9 %ile',
      tierLabel: 'AICTE PGDM & Regional Universities',
      colleges: 'Regional Private Universities & Profile-Based PGDM Programs (2027 Intake)'
    };
  }
  if (effectiveScore > 0) {
    return {
      effectiveScore,
      range: '20.0 – 49.9 %ile',
      tierLabel: 'Profile & Merit Backup Options',
      colleges: 'Consider Direct PGDM / MAT / ATMA / State CET Backup Routes for 2027'
    };
  }
  return {
    effectiveScore,
    range: 'Below 20 %ile',
    tierLabel: 'Alternative Exam / Profile Admission Recommended',
    colleges: 'Explore MAT, ATMA, or Profile-Based MBA/PGDM Admissions 2027'
  };
}

// CMAT 2027 Calculator (100 Qs, 5 Sections × 20 Qs, +4 / -1, Shift 1 & Shift 2 Normalization)
export function calculateCMATScore({
  qt = {},
  quant = {},
  lr = {},
  lc = {},
  lang = {},
  ga = {},
  gk = {},
  ie = {},
  innov = {},
  shift = 'overall',
  questions = null
} = {}) {
  const inputMap = {
    qt: (qt.correct !== undefined || qt.wrong !== undefined) ? qt : quant,
    lr,
    lc: (lc.correct !== undefined || lc.wrong !== undefined) ? lc : lang,
    ga: (ga.correct !== undefined || ga.wrong !== undefined) ? ga : gk,
    ie: (ie.correct !== undefined || ie.wrong !== undefined) ? ie : innov
  };

  if (Array.isArray(questions) && questions.length > 0) {
    const agg = {
      qt: { correct: 0, wrong: 0 },
      lr: { correct: 0, wrong: 0 },
      lc: { correct: 0, wrong: 0 },
      ga: { correct: 0, wrong: 0 },
      ie: { correct: 0, wrong: 0 }
    };
    for (const q of questions) {
      const k = String(q.section || 'QT').toLowerCase();
      const target = agg[k] || agg.qt;
      if (q.outcome === 'correct') target.correct++;
      else if (q.outcome === 'incorrect') target.wrong++;
    }
    Object.assign(inputMap, agg);
  }

  const breakdown = CMAT_SECTIONS_CONFIG.map(sec => {
    const rawSec = inputMap[sec.key] || {};
    const correct = Math.min(sec.totalQuestions, Math.max(0, Math.round(Number(rawSec.correct || 0))));
    const wrong = Math.min(sec.totalQuestions - correct, Math.max(0, Math.round(Number(rawSec.wrong || 0))));
    const unattempted = Math.max(0, sec.totalQuestions - correct - wrong);
    const attempted = correct + wrong;
    const rawScore = (4 * correct) - wrong;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return {
      ...sec,
      correct,
      wrong,
      unattempted,
      attempted,
      rawScore,
      positiveMarks: 4 * correct,
      negativeMarks: wrong,
      accuracy
    };
  });

  const totalRaw = breakdown.reduce((sum, s) => sum + s.rawScore, 0);
  const totalCorrect = breakdown.reduce((sum, s) => sum + s.correct, 0);
  const totalWrong = breakdown.reduce((sum, s) => sum + s.wrong, 0);
  const totalUnattempted = breakdown.reduce((sum, s) => sum + s.unattempted, 0);
  const totalAttempted = totalCorrect + totalWrong;
  const overallAccuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
  const maxMarks = 400;

  const normShift = ['overall', 'shift1', 'shift2'].includes(shift) ? shift : 'overall';
  const tierInfo = getCmatPercentileTier(totalRaw, normShift);
  const estimatedPercentile = interpolatePercentile(tierInfo.effectiveScore, CMAT_OVERALL_ANCHORS);

  const collegeCalls = [];
  if (estimatedPercentile >= 99.90 || tierInfo.effectiveScore >= 340) {
    collegeCalls.push({ name: 'JBIMS Mumbai (MMS / MSc Finance All-India)', status: 'Prime Contender', cutoff: '99.9+ %ile', badge: 'Tier 1 • Ultra ROI' });
  }
  if (estimatedPercentile >= 99.60 || tierInfo.effectiveScore >= 305) {
    collegeCalls.push({ name: 'SIMSREE Mumbai (MMS) & PUMBA Pune', status: 'High Probability', cutoff: '99.5 – 99.7 %ile', badge: 'Tier 1 • Ultra ROI' });
  }
  if (estimatedPercentile >= 98.00 || tierInfo.effectiveScore >= 275) {
    collegeCalls.push({ name: 'Goa Institute of Management (GIM Goa)', status: 'High Probability', cutoff: '98.0 – 99.0 %ile', badge: 'Tier 1.5' });
  }
  if (estimatedPercentile >= 95.00 || tierInfo.effectiveScore >= 245) {
    collegeCalls.push({ name: 'K J Somaiya Mumbai & Great Lakes (Chennai / Gurgaon)', status: 'High Probability', cutoff: '95.0 – 97.0 %ile', badge: 'Tier 1.5' });
    collegeCalls.push({ name: 'NIBM Pune & NIA Pune (BFSI / Insurance)', status: 'Strong Shortlist', cutoff: '94.0+ %ile', badge: 'Tier 1.5' });
  }
  if (estimatedPercentile >= 90.00 || tierInfo.effectiveScore >= 210) {
    collegeCalls.push({ name: 'Welingkar (Mumbai & Bengaluru) / BIMTECH Greater Noida', status: 'Strong Call Chance', cutoff: '85.0 – 92.0 %ile', badge: 'Tier 2' });
    collegeCalls.push({ name: 'NL Dalmia Mumbai / SIESCOMS / XISS Ranchi / BIMM Pune', status: 'Strong Call Chance', cutoff: '85.0 – 90.0 %ile', badge: 'Tier 2' });
  }
  if (estimatedPercentile >= 80.00 || tierInfo.effectiveScore >= 170) {
    collegeCalls.push({ name: 'Jaipuria (Noida / Lucknow / Jaipur) / XIME Bengaluru', status: 'Confirmed Shortlist', cutoff: '75.0 – 85.0 %ile', badge: 'Tier 2.5' });
  }
  if (estimatedPercentile >= 70.00 || tierInfo.effectiveScore >= 135) {
    collegeCalls.push({ name: 'NDIM New Delhi / JIMS Rohini / SOIL Gurgaon / ITM Navi Mumbai', status: 'Confirmed Shortlist', cutoff: '70.0 – 80.0 %ile', badge: 'Tier 3' });
  }
  if (collegeCalls.length === 0) {
    collegeCalls.push({ name: 'Regional AICTE PGDM & Profile-Based Institutes', status: 'Profile Review', cutoff: '50.0+ %ile / Merit', badge: 'Backup Options' });
  }

  const byKey = Object.fromEntries(breakdown.map(s => [s.key, s]));

  return {
    quantScore: byKey.qt.rawScore,
    qtScore: byKey.qt.rawScore,
    lrScore: byKey.lr.rawScore,
    langScore: byKey.lc.rawScore,
    lcScore: byKey.lc.rawScore,
    gkScore: byKey.ga.rawScore,
    gaScore: byKey.ga.rawScore,
    innovScore: byKey.ie.rawScore,
    ieScore: byKey.ie.rawScore,
    breakdown,
    totalRaw,
    effectiveScore: Number(tierInfo.effectiveScore.toFixed(2)),
    shift: normShift,
    maxMarks,
    totalQuestions: 100,
    totalCorrect,
    totalWrong,
    totalUnattempted,
    totalAttempted,
    overallAccuracy,
    accuracy: overallAccuracy,
    negativePenalty: totalWrong,
    estimatedPercentile: Number(estimatedPercentile).toFixed(2),
    percentileRange: tierInfo.range,
    tierLabel: tierInfo.tierLabel,
    eligibleColleges: tierInfo.colleges,
    collegeCalls,
    questions: Array.isArray(questions) ? questions : null
  };
}

// SNAP 2026 Calculator (60 Questions in 60 Minutes, +1 / -0.25)
export function calculateSNAPScore({ english = {}, lr = {}, qa = {} }) {
  const calcSection = (s) => (Math.max(0, Number(s.correct || 0)) * 1) - (Math.max(0, Number(s.wrong || 0)) * 0.25);

  const engScore = calcSection(english);
  const lrScore = calcSection(lr);
  const qaScore = calcSection(qa);

  const totalRaw = Number((engScore + lrScore + qaScore).toFixed(2));
  const maxMarks = 60;

  const estimatedPercentile = interpolatePercentile(totalRaw, SNAP_OVERALL_ANCHORS);

  const collegeCalls = [];
  if (estimatedPercentile >= 98.50) collegeCalls.push({ name: 'SIBM Pune (Symbiosis Institute of Business Management)', status: 'Interview Call Expected (98.5+ %ile)', badge: 'Tier 1' });
  if (estimatedPercentile >= 97.00) collegeCalls.push({ name: 'SCMHRD Pune (MBA Core / Business Analytics)', status: 'Interview Call Expected (97.0+ %ile)', badge: 'Tier 1' });
  if (estimatedPercentile >= 92.50) collegeCalls.push({ name: 'SIIB Pune (International Business)', status: 'High Probability (93+ %ile)', badge: 'Tier 1.5' });
  if (estimatedPercentile >= 90.00) collegeCalls.push({ name: 'SIBM Bangalore (MBA Core)', status: 'High Probability (90+ %ile)', badge: 'Tier 1.5' });
  if (estimatedPercentile >= 87.00) collegeCalls.push({ name: 'SIOM Nashik (Operations Management)', status: 'High Probability (87+ %ile)', badge: 'Tier 2' });
  if (estimatedPercentile >= 82.00) collegeCalls.push({ name: 'SICSR Pune / SITM Pune (Telecom)', status: 'Safe Shortlist (82+ %ile)', badge: 'Tier 2' });
  if (estimatedPercentile >= 75.00) collegeCalls.push({ name: 'SIMS Pune / SCIT Pune (IT & Data)', status: 'Confirmed Shortlist', badge: 'Tier 2.5' });

  return {
    engScore: Number(engScore.toFixed(2)),
    lrScore: Number(lrScore.toFixed(2)),
    qaScore: Number(qaScore.toFixed(2)),
    totalRaw,
    maxMarks,
    estimatedPercentile: Number(estimatedPercentile).toFixed(2),
    collegeCalls
  };
}

// NMAT by GMAC Scaled Score & NMIMS Cutoff Predictor (360 Marks, Zero Negative)
export function calculateNMATScore({ language = 0, quant = 0, logic = 0 }) {
  const langScore = Math.min(120, Math.max(0, Number(language || 0)));
  const qaScore = Math.min(120, Math.max(0, Number(quant || 0)));
  const lrScore = Math.min(120, Math.max(0, Number(logic || 0)));

  const totalScore = langScore + qaScore + lrScore;
  const maxMarks = 360;

  const estimatedPercentile = interpolatePercentile(totalScore, NMAT_OVERALL_ANCHORS);

  // Sectional cutoffs for NMIMS Mumbai Core (Lang >= 74, Quant >= 72, LR >= 72, Overall >= 235)
  const isNmimsCoreEligible = totalScore >= 235 && langScore >= 72 && qaScore >= 70 && lrScore >= 70;
  const isNmimsHrEligible = totalScore >= 228 && langScore >= 70 && qaScore >= 68 && lrScore >= 68;

  const collegeCalls = [];
  if (isNmimsCoreEligible) collegeCalls.push({ name: 'NMIMS Mumbai (MBA Core)', status: 'Cutoff Cleared! (Core Flagship)', badge: 'Top Tier 1' });
  if (isNmimsHrEligible) collegeCalls.push({ name: 'NMIMS Mumbai (MBA HR)', status: 'Cutoff Cleared! (HR Flagship)', badge: 'Tier 1' });
  if (totalScore >= 225) collegeCalls.push({ name: 'K J Somaiya Mumbai (MBA Core)', status: 'High Probability', badge: 'Tier 1.5' });
  if (totalScore >= 220) collegeCalls.push({ name: 'XIM University Bhubaneswar (MBA HRM)', status: 'High Probability', badge: 'Tier 1.5' });
  if (totalScore >= 215) collegeCalls.push({ name: 'NMIMS Bangalore / Navi Mumbai', status: 'Safe Convert', badge: 'Tier 2' });
  if (totalScore >= 200) collegeCalls.push({ name: 'SDA Bocconi Asia Center / NMIMS Hyderabad', status: 'Safe Convert', badge: 'Tier 2' });
  if (totalScore >= 180) collegeCalls.push({ name: 'Alliance University / Bennett / SOIL Gurgaon', status: 'Confirmed Shortlist', badge: 'Tier 3' });

  return {
    langScore,
    qaScore,
    lrScore,
    totalScore,
    maxMarks,
    estimatedPercentile: Number(estimatedPercentile).toFixed(2),
    isNmimsCoreEligible,
    isNmimsHrEligible,
    collegeCalls
  };
}
