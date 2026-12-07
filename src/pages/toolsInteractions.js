import { calculateCATScore, calculateXATScore, calculateCMATScore, calculateSNAPScore, calculateNMATScore, calculateGoalPlan, calculateXATGoalPlan, parseResponseSheetHTML, parseXATResponseSheetHTML, parseCMATResponseSheetHTML, interpolatePercentile, XAT_VALR_ANCHORS, XAT_DM_ANCHORS, XAT_QADI_ANCHORS } from '../utils/calculators.js';
import { promptCalculatorGate, getSavedCalculatorLead, openCalculatorGate, syncCalculatedScoreToCRM } from '../components/calculatorGateModal.js';
import { fireConfetti } from '../utils/confettiHelper.js';
import { sendLeadToCRM } from '../utils/crm.js';
import { openInquiryModal } from '../components/inquiryModal.js';
import { navigateTo, state } from '../main.js';
import { updatePageSEO } from '../utils/seoHelper.js';

export function initToolsInteractions() {
  // Tab Switcher between CAT, XAT, and CMAT
  const toolBtns = document.querySelectorAll('.tool-tab-btn');
  const panels = document.querySelectorAll('.tool-panel');

  toolBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tool-tab');
      toolBtns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(`panel-${tab}-calc`);
      if (targetPanel) targetPanel.classList.add('active');

      let targetUrl = '/tools/cat-college-predictor';
      if (tab === 'xat') targetUrl = '/tools/xat-percentile-calculator';
      else if (tab === 'cmat') targetUrl = '/tools/cmat-percentile-calculator';
      else if (tab === 'snap') targetUrl = '/tools/snap-score-calculator';
      else if (tab === 'nmat') targetUrl = '/tools/nmat-score-predictor';

      const TOOL_HEADINGS = {
        cat: {
          badge: '⚡ CAT 2026 Response Sheet Scanner & Slot Normalization Engine',
          title: 'CAT College Predictor 2026: IIM Call Predictor & MBA Percentile Calculator',
          subtitle: 'Calculate your raw score, scaled score, and percentile from your official candidate response sheet URL or source. Features official +3/−1/0 marking, slot 1/2/3 normalization, and 2027 IIM call prediction.'
        },
        xat: {
          badge: '🎯 XAT 2027 Response Sheet Scanner, Score Calculator & XLRI Percentile Predictor',
          title: 'XAT 2027 Score Calculator & XLRI Percentile Predictor',
          subtitle: 'Paste your official XAT response sheet link (cdn.digialm.com) or enter sectional attempts across VALR, DM, QADI & GK. Instant +1 / −0.25 / −0.10 unattempted penalty audit and XLRI BM & HRM call prediction.'
        },
        cmat: {
          badge: '⚡ CMAT 2027 · MBA Admission 2027 Response Sheet & Percentile Engine',
          title: 'CMAT 2027 Score Calculator: Response Sheet & Percentile Predictor',
          subtitle: 'Paste your NTA CMAT 2027 response sheet URL (exams.nta.ac.in / cmat.nta.nic.in / digialm.com), HTML source, or enter marks across all 5 sections (+4 / −1 out of 400) with Shift 1 & Shift 2 normalization.'
        },
        snap: {
          badge: '⚡ SNAP 2026 Score Calculator & SIBM Percentile Predictor',
          title: 'SNAP 2026 Score Calculator & SIBM Percentile Predictor',
          subtitle: 'Calculate your raw score from 60 questions in 60 minutes with official negative marking and forecast Symbiosis B-school calls (SIBM Pune, SCMHRD, SIIB).'
        },
        nmat: {
          badge: '🎯 NMAT Scaled Score & NMIMS Cutoff Engine',
          title: 'NMAT Score to Percentile Calculator & NMIMS Cutoff Predictor',
          subtitle: 'Enter your Language, Quant, and Logical Reasoning scores out of 360 to estimate your national percentile and NMIMS Mumbai Core & HR call chances.'
        }
      };

      const heroBadge = document.querySelector('.tools-hero .hero-badge-pill .badge-text');
      const heroTitle = document.querySelector('.tools-hero .page-title');
      const heroSub = document.querySelector('.tools-hero .page-subtitle');
      if (TOOL_HEADINGS[tab]) {
        if (heroBadge) heroBadge.textContent = TOOL_HEADINGS[tab].badge;
        if (heroTitle) heroTitle.textContent = TOOL_HEADINGS[tab].title;
        if (heroSub) heroSub.textContent = TOOL_HEADINGS[tab].subtitle;
      }

      window.history.pushState(null, '', targetUrl);
      state.currentSub = tab;
      updatePageSEO('tools', tab, new URLSearchParams());

      if (tab === 'cmat' && updateCmatLockState()) {
        applyAndDisplayCmatResults(getCmatCalculatedResult(), null, { skipConfetti: true });
      }
    });
  });

  // Current active tier filter for predicted college calls & question audit
  let activeTierFilter = 'all';
  let activeQuestionFilter = 'all';
  let lastCatResult = null;
  let lastParsedQuestions = [];

  const escapeHtmlStr = (val = '') => String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const renderSectionBreakdownTable = (res) => {
    const tbody = document.getElementById('catSectionBreakdownTableBody');
    const cutoffStrip = document.getElementById('catSectionalCutoffStrip');
    const metaSub = document.getElementById('catDashboardMetaSub');
    if (!tbody || !res?.sectionsBreakdown) return;

    if (metaSub) {
      metaSub.innerText = `Slot ${res.slot} Normalization Applied • Category: ${res.category} • Official +3 / −1 / 0 Marking`;
    }

    if (cutoffStrip && res.sectionalCutoffs) {
      const c = res.sectionalCutoffs;
      cutoffStrip.innerHTML = `
        <span class="cutoff-pill ${c.clears85All ? 'pass' : 'warn'}">${c.clears85All ? '✓' : '✕'} 85%ile Sectional (Old IIMs)</span>
        <span class="cutoff-pill ${c.clears80All ? 'pass' : 'warn'}">${c.clears80All ? '✓' : '✕'} 80%ile Sectional (CAP/New IIMs)</span>
        <span class="cutoff-pill ${c.clears75All ? 'pass' : 'warn'}">${c.clears75All ? '✓' : '✕'} 75%ile Sectional</span>
      `;
    }

    const rowsHtml = res.sectionsBreakdown.map(sec => `
      <tr>
        <td><strong>${sec.label}</strong></td>
        <td>${sec.totalQuestions}</td>
        <td>${sec.attempted}</td>
        <td><strong>${sec.correct}</strong> <span class="tbl-sub-note">(${sec.correctMcq} MCQ + ${sec.correctTita} TITA)</span></td>
        <td>${sec.incorrect} <span class="tbl-sub-note">(${sec.wrongMcq} MCQ / ${sec.wrongTita} TITA)</span></td>
        <td class="text-green">+${sec.positiveMarks}</td>
        <td class="text-coral">${sec.negativeMarks > 0 ? '-' + sec.negativeMarks : '0'}</td>
        <td><strong>${sec.netRawScore}</strong> <span class="tbl-sub-note">(Scaled: ${sec.scaledScore})</span></td>
        <td>
          <strong>${sec.expectedPercentile}%ile</strong>
          <div class="tbl-cutoff-tag ${sec.clears85 ? 'pass-high' : (sec.clears75 ? 'pass-mid' : 'fail')}">${sec.cutoffStatus}</div>
        </td>
      </tr>
    `).join('');

    const totalRowHtml = `
      <tr class="breakdown-total-row">
        <td><strong>Overall</strong></td>
        <td><strong>${res.totalQuestions}</strong></td>
        <td><strong>${res.totalAttempted}</strong></td>
        <td><strong>${res.totalCorrect}</strong> <span class="tbl-sub-note">(${res.correctMcqCount} MCQ + ${res.correctTitaCount} TITA)</span></td>
        <td><strong>${res.totalWrong}</strong> <span class="tbl-sub-note">(${res.wrongMcqCount} MCQ / ${res.wrongTitaCount} TITA)</span></td>
        <td class="text-green"><strong>+${res.positiveMarksTotal ?? (res.totalCorrect * 3)}</strong></td>
        <td class="text-coral"><strong>${res.negativePenalty > 0 ? '-' + res.negativePenalty : '0'}</strong></td>
        <td><strong>${res.totalRaw}</strong> <span class="tbl-sub-note">(Scaled: ${res.scaledScore})</span></td>
        <td><strong style="color:#2563EB;">${res.estimatedPercentile}%ile</strong></td>
      </tr>
    `;

    tbody.innerHTML = rowsHtml + totalRowHtml;
  };

  const renderQuestionAuditAccordion = (questions = [], filter = 'all') => {
    const listEl = document.getElementById('catQuestionAuditList');
    const filterWrap = document.getElementById('catQuestionAuditFilters');
    if (!listEl) return;

    const counts = {
      all: questions.length,
      correct: questions.filter(q => q.outcome === 'correct').length,
      incorrect: questions.filter(q => q.outcome === 'incorrect').length,
      unattempted: questions.filter(q => q.outcome === 'unattempted').length
    };

    if (filterWrap) {
      const btnLabels = {
        all: `All (${counts.all})`,
        correct: `✓ Correct (${counts.correct})`,
        incorrect: `✕ Incorrect (${counts.incorrect})`,
        unattempted: `⚪ Unattempted (${counts.unattempted})`
      };
      filterWrap.querySelectorAll('.q-filter-btn').forEach(btn => {
        const key = btn.getAttribute('data-q-filter');
        if (btnLabels[key]) btn.innerText = btnLabels[key];
      });
    }

    if (!questions.length) {
      listEl.innerHTML = `
        <div class="q-audit-empty">
          Upload a saved Digialm <code>.html</code> file or scan your official response sheet link above to unlock question-by-question audit details (Question ID, Chosen Option vs Official Key, Status, and Marks).
        </div>
      `;
      return;
    }

    const filtered = filter === 'all' ? questions : questions.filter(q => q.outcome === filter);
    if (!filtered.length) {
      listEl.innerHTML = `<div class="q-audit-empty">No questions match the "${escapeHtmlStr(filter)}" filter.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map(q => {
      const outcomeClass = q.outcome === 'correct' ? 'is-correct' : (q.outcome === 'incorrect' ? 'is-incorrect' : 'is-unattempted');
      const marksLabel = q.marks > 0 ? `+${q.marks}` : `${q.marks}`;
      const ruleNote = q.outcome === 'correct'
        ? '+3 marks awarded for correct answer.'
        : (q.outcome === 'unattempted'
          ? '0 marks (unattempted question).'
          : (q.questionType === 'TITA'
            ? '0 marks (TITA / Non-MCQ carries zero negative marking).'
            : '−1 mark deducted for incorrect MCQ.'));

      return `
        <details class="q-audit-item ${outcomeClass}">
          <summary class="q-audit-summary">
            <div class="q-sum-left">
              <span class="q-num-pill">Q${q.index}</span>
              <span class="q-sec-pill">${escapeHtmlStr(q.section)}</span>
              <span class="q-type-pill">${escapeHtmlStr(q.questionType)}</span>
              <span class="q-id-text">ID: ${escapeHtmlStr(q.questionId)}</span>
            </div>
            <div class="q-sum-right">
              <span class="q-ans-mini">Your: <strong>${escapeHtmlStr(q.userAnswer)}</strong></span>
              <span class="q-ans-mini">Key: <strong>${escapeHtmlStr(q.correctAnswer)}</strong></span>
              <span class="q-marks-pill ${outcomeClass}">${marksLabel}</span>
            </div>
          </summary>
          <div class="q-audit-body">
            ${q.questionSnippet ? `<p class="q-snippet-text">${escapeHtmlStr(q.questionSnippet)}</p>` : ''}
            <div class="q-detail-meta-grid">
              <div><span>Question Status:</span> <strong>${escapeHtmlStr(q.status)}</strong></div>
              <div><span>Your Response:</span> <strong>${escapeHtmlStr(q.userAnswer)}</strong></div>
              <div><span>Official Key:</span> <strong>${escapeHtmlStr(q.correctAnswer)}</strong></div>
              <div><span>Scoring Rule:</span> <strong>${ruleNote}</strong></div>
            </div>
          </div>
        </details>
      `;
    }).join('');
  };

  // Function to render predicted B-School calls
  const renderCalls = (tierCalls, filter = 'all') => {
    const callsBox = document.getElementById('catCallsListBox');
    if (!callsBox || !tierCalls) return;

    const allList = [
      ...(tierCalls.tier1 || []),
      ...(tierCalls.tier1_5 || []),
      ...(tierCalls.tier2_top || []),
      ...(tierCalls.tier2 || []),
      ...(tierCalls.tier3 || [])
    ];

    let list = [];
    if (filter === 'safe') list = allList.filter(c => c.chance === 'High');
    else if (filter === 'moderate') list = allList.filter(c => c.chance === 'Moderate');
    else if (filter === 'ambitious') list = allList.filter(c => c.chance === 'Low');
    else if (filter === 'tier1') list = tierCalls.tier1 || [];
    else if (filter === 'tier1_5') list = tierCalls.tier1_5 || [];
    else if (filter === 'tier2') list = [...(tierCalls.tier2_top || []), ...(tierCalls.tier2 || [])];
    else if (filter === 'tier3') list = tierCalls.tier3 || [];
    else list = allList;

    if (list.length === 0) {
      callsBox.innerHTML = `
        <div class="call-empty-state">
          <span>No direct shortlists in this tier. Try selecting "All Calls" or review regional options below.</span>
        </div>
      `;
      return;
    }

    callsBox.innerHTML = list.map(c => `
      <div class="call-badge-item">
        <div class="call-info-left">
          <span class="call-name">${c.name}</span>
          <span class="call-cutoff-tag">Cutoff: ${c.cutoff}</span>
        </div>
        <div class="call-info-right">
          <span class="call-tier-pill">${c.badge}</span>
          <span class="call-status ${c.status.includes('High') || c.status.includes('Top') || c.status.includes('Confirmed') ? 'confirmed' : 'dream'}">${c.status}</span>
          ${c.chance ? `<span class="chance-tag chance-${c.chance.toLowerCase()}">${c.chance} Chance</span>` : ''}
        </div>
      </div>
    `).join('');
  };

  // Main function to update UI from CAT calculation results
  const applyAndDisplayCatResults = (res, candidateInfo = null) => {
    lastCatResult = res;

    // Update Profile Strength Badge
    const strengthBadge = document.getElementById('profileStrengthBadge');
    if (strengthBadge && res.profileStrength) {
      strengthBadge.innerText = `Profile: ${res.profileStrength}`;
      strengthBadge.className = `profile-strength-badge ${res.profileBonus >= 3 ? 'exceptional' : (res.profileBonus >= 1.5 ? 'advantage' : '')}`;
    }

    // Update Scores
    const percEl = document.getElementById('catResPercentile');
    const rawEl = document.getElementById('catResTotalRaw');
    const scaleEl = document.getElementById('catResScaled');
    const accEl = document.getElementById('catResAccuracy');
    const attEl = document.getElementById('catResAttempts');
    const varcScEl = document.getElementById('catResVarcScore');
    const dilrScEl = document.getElementById('catResDilrScore');
    const qaScEl = document.getElementById('catResQaScore');
    const barVarc = document.getElementById('catBarVarc');
    const barDilr = document.getElementById('catBarDilr');
    const barQa = document.getElementById('catBarQa');

    const percMiniEl = document.getElementById('catResOverallPercMini');
    const scaledLblEl = document.getElementById('catResScaledLbl');
    if (percEl) percEl.innerText = `${res.estimatedPercentile} %ile`;
    if (percMiniEl) percMiniEl.innerText = `${res.estimatedPercentile} %ile`;
    if (rawEl) rawEl.innerText = `${res.totalRaw} / ${res.totalQuestions * 3}`;
    if (scaleEl) scaleEl.innerText = `${res.scaledScore}`;
    if (scaledLblEl) scaledLblEl.innerText = `Expected Scaled (Slot ${res.slot})`;
    if (accEl) accEl.innerText = `${res.accuracy}%`;
    if (attEl) attEl.innerText = `${res.totalAttempted} / ${res.totalQuestions || 68}`;

    if (varcScEl) varcScEl.innerText = `${res.varcScore} Raw (${res.varcScaled} Scaled • ~${res.varcPercentile}%ile)`;
    if (dilrScEl) dilrScEl.innerText = `${res.dilrScore} Raw (${res.dilrScaled} Scaled • ~${res.dilrPercentile}%ile)`;
    if (qaScEl) qaScEl.innerText = `${res.qaScore} Raw (${res.qaScaled} Scaled • ~${res.qaPercentile}%ile)`;

    if (barVarc) barVarc.style.width = `${Math.min(100, Math.max(5, (res.varcScore / 72) * 100))}%`;
    if (barDilr) barDilr.style.width = `${Math.min(100, Math.max(5, (res.dilrScore / 66) * 100))}%`;
    if (barQa) barQa.style.width = `${Math.min(100, Math.max(5, (res.qaScore / 66) * 100))}%`;

    // Audit counters
    const auditCorrect = document.getElementById('auditCorrectCount');
    const auditWrong = document.getElementById('auditWrongCount');
    const auditTita = document.getElementById('auditTitaCount');
    const auditUnatt = document.getElementById('auditUnattemptedCount');
    const penaltySpan = document.getElementById('penaltyScoreSpan');
    const nameSub = document.getElementById('candidateNameSub');

    if (auditCorrect) auditCorrect.innerText = `${res.totalCorrect}`;
    if (auditWrong) auditWrong.innerText = `${res.wrongMcqCount ?? res.totalWrong}`;
    if (auditTita) auditTita.innerText = `${res.correctTitaCount ?? 0}`;
    if (auditUnatt) auditUnatt.innerText = `${Math.max(0, (res.totalQuestions || 68) - res.totalAttempted)}`;
    if (penaltySpan) penaltySpan.innerText = `-${res.negativePenalty} Marks`;

    const slotSelectEl = document.getElementById('catSlotSelect');
    if (slotSelectEl && res.slot && ['1', '2', '3'].includes(String(res.slot))) {
      slotSelectEl.value = String(res.slot);
    }

    const savedStudent = getSavedCalculatorLead();
    if (savedStudent && nameSub) {
      nameSub.innerText = `Candidate: ${savedStudent.name} • Location: ${savedStudent.location} • Slot ${candidateInfo?.slot || document.getElementById('catSlotSelect')?.value || '1'} (${candidateInfo?.testDate || 'CAT 2026'})`;
    } else if (candidateInfo && nameSub) {
      nameSub.innerText = `Candidate: ${candidateInfo.candidateName || 'CAT Aspirant'} • Slot ${candidateInfo.slot || '1'} (${candidateInfo.testDate || 'CAT 2026'})`;
    }

    if (savedStudent) {
      const aspirantBar = document.getElementById('catAspirantBar');
      const aspirantName = document.getElementById('catAspirantName');
      const aspirantLoc = document.getElementById('catAspirantLocation');
      if (aspirantBar) aspirantBar.style.display = 'flex';
      if (aspirantName) aspirantName.innerText = savedStudent.name;
      if (aspirantLoc) aspirantLoc.innerText = `📍 ${savedStudent.location}`;
    }

    // Render Calls, Breakdown Table & Question Audit Accordion
    renderCalls(res.tierCalls, activeTierFilter);
    renderSectionBreakdownTable(res);
    if (Array.isArray(candidateInfo?.questions)) {
      lastParsedQuestions = candidateInfo.questions;
    } else if (Array.isArray(res.questions)) {
      lastParsedQuestions = res.questions;
    }
    renderQuestionAuditAccordion(lastParsedQuestions, activeQuestionFilter);

    // Confetti celebration if high percentile
    if (parseFloat(res.estimatedPercentile) >= 95) {
      try {
        fireConfetti({ particleCount: 75, spread: 70, origin: { y: 0.6 } });
      } catch (err) {}
    }
  };

  // CAT Mode Switcher
  const btnModeUrl = document.getElementById('btnModeUrl');
  const btnModeSource = document.getElementById('btnModeSource');
  const btnModeManual = document.getElementById('btnModeManual');
  const btnModeGoal = document.getElementById('btnModeGoal');

  const containerUrl = document.getElementById('modeContainerUrl');
  const containerSource = document.getElementById('modeContainerSource');
  const containerManual = document.getElementById('modeContainerManual');
  const containerGoal = document.getElementById('modeContainerGoal');

  const switchCatMode = (mode) => {
    [btnModeUrl, btnModeSource, btnModeManual, btnModeGoal].forEach(b => b?.classList.remove('active'));
    [containerUrl, containerSource, containerManual, containerGoal].forEach(c => {
      if (c) {
        c.style.display = 'none';
        c.classList.remove('active');
      }
    });

    if (mode === 'url' && btnModeUrl && containerUrl) {
      btnModeUrl.classList.add('active');
      containerUrl.style.display = 'block';
      containerUrl.classList.add('active');
    } else if (mode === 'source' && btnModeSource && containerSource) {
      btnModeSource.classList.add('active');
      containerSource.style.display = 'block';
      containerSource.classList.add('active');
    } else if (mode === 'manual' && btnModeManual && containerManual) {
      btnModeManual.classList.add('active');
      containerManual.style.display = 'block';
      containerManual.classList.add('active');
    } else if (mode === 'goal' && btnModeGoal && containerGoal) {
      btnModeGoal.classList.add('active');
      containerGoal.style.display = 'block';
      containerGoal.classList.add('active');
      renderGoalBlueprint(99.0);
    }
  };

  btnModeUrl?.addEventListener('click', () => switchCatMode('url'));
  btnModeSource?.addEventListener('click', () => switchCatMode('source'));
  btnModeManual?.addEventListener('click', () => switchCatMode('manual'));
  btnModeGoal?.addEventListener('click', () => switchCatMode('goal'));

  // Goal Planner Render Function
  const renderGoalBlueprint = (targetPercentile = 99.0) => {
    const goalGrid = document.getElementById('goalBlueprintGrid');
    if (!goalGrid) return;

    const plan = calculateGoalPlan(targetPercentile);
    goalGrid.innerHTML = `
      <div class="blueprint-summary-row">
        <div class="blueprint-metric-box">
          <span class="bm-lbl">Target Score Needed</span>
          <strong class="bm-val text-blue">${plan.targetScore} / 204</strong>
        </div>
        <div class="blueprint-metric-box">
          <span class="bm-lbl">Required Total Attempts</span>
          <strong class="bm-val text-coral">${plan.targetAttempts} / 68 Qs</strong>
        </div>
        <div class="blueprint-metric-box">
          <span class="bm-lbl">Minimum Accuracy</span>
          <strong class="bm-val text-green">${plan.targetAccuracy}%</strong>
        </div>
      </div>

      <div class="blueprint-sections-grid">
        <div class="blueprint-sec-card">
          <div class="b-sec-head">
            <span class="sec-tag blue">VARC Target</span>
            <strong>${plan.varc.targetScore} Marks</strong>
          </div>
          <p>Attempts: <strong>${plan.varc.targetAttempts} Qs</strong> (${plan.varc.mcq} MCQ + ${plan.varc.tita} TITA)</p>
          <span class="b-acc-badge">Accuracy: ${plan.varc.accuracy}%</span>
        </div>

        <div class="blueprint-sec-card">
          <div class="b-sec-head">
            <span class="sec-tag yellow">DILR Target</span>
            <strong>${plan.dilr.targetScore} Marks</strong>
          </div>
          <p>Attempts: <strong>${plan.dilr.targetAttempts} Qs</strong> (${plan.dilr.mcq} MCQ + ${plan.dilr.tita} TITA)</p>
          <span class="b-acc-badge">Accuracy: ${plan.dilr.accuracy}%</span>
        </div>

        <div class="blueprint-sec-card">
          <div class="b-sec-head">
            <span class="sec-tag green">QA Target</span>
            <strong>${plan.qa.targetScore} Marks</strong>
          </div>
          <p>Attempts: <strong>${plan.qa.targetAttempts} Qs</strong> (${plan.qa.mcq} MCQ + ${plan.qa.tita} TITA)</p>
          <span class="b-acc-badge">Accuracy: ${plan.qa.accuracy}%</span>
        </div>
      </div>

      <div class="blueprint-strategy-box">
        <span class="strat-icon">💡</span>
        <div>
          <strong>Tactical Recommendation for ${plan.targetPercentile}%ile:</strong>
          <p>${plan.strategy}</p>
        </div>
      </div>
    `;
  };

  // Goal Chip Click Handlers
  document.querySelectorAll('.goal-chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.goal-chip-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const goal = parseFloat(btn.getAttribute('data-goal') || '99.0');
      renderGoalBlueprint(goal);
    });
  });

  // Question Audit Filter Tabs
  document.querySelectorAll('.q-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.q-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeQuestionFilter = btn.getAttribute('data-q-filter') || 'all';
      renderQuestionAuditAccordion(lastParsedQuestions, activeQuestionFilter);
    });
  });

  // Call Tier Tabs
  document.querySelectorAll('.tier-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tier-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTierFilter = btn.getAttribute('data-call-filter') || 'all';
      if (lastCatResult) {
        renderCalls(lastCatResult.tierCalls, activeTierFilter);
      }
    });
  });

  // ============================================================
  // LOCK STATE CONTROLLERS
  // ============================================================
  const updateCatLockState = (lead = null) => {
    const student = lead || getSavedCalculatorLead();
    const teaser = document.getElementById('catLockedTeaser');
    const unlocked = document.getElementById('catUnlockedResults');
    const detailedDashboard = document.getElementById('catDetailedDashboard');
    const aspirantBar = document.getElementById('catAspirantBar');
    const aspirantName = document.getElementById('catAspirantName');
    const aspirantLoc = document.getElementById('catAspirantLocation');

    if (student) {
      if (teaser) teaser.style.display = 'none';
      if (unlocked) unlocked.style.display = 'block';
      if (detailedDashboard) detailedDashboard.style.display = 'block';
      if (aspirantBar) aspirantBar.style.display = 'flex';
      if (aspirantName) aspirantName.innerText = student.name;
      if (aspirantLoc) aspirantLoc.innerText = `📍 ${student.location}`;
      return true;
    } else {
      if (teaser) teaser.style.display = 'block';
      if (unlocked) unlocked.style.display = 'none';
      if (detailedDashboard) detailedDashboard.style.display = 'none';
      if (aspirantBar) aspirantBar.style.display = 'none';
      return false;
    }
  };

  const updateXatLockState = (lead = null) => {
    const student = lead || getSavedCalculatorLead();
    const teaser = document.getElementById('xatLockedTeaser');
    const unlocked = document.getElementById('xatUnlockedResults');
    const detailedDashboard = document.getElementById('xatDetailedDashboard');
    const aspirantBar = document.getElementById('xatAspirantBar');
    const aspirantName = document.getElementById('xatAspirantName');
    const aspirantLoc = document.getElementById('xatAspirantLocation');

    if (student) {
      if (teaser) teaser.style.display = 'none';
      if (unlocked) unlocked.style.display = 'block';
      if (detailedDashboard) detailedDashboard.style.display = 'block';
      if (aspirantBar) aspirantBar.style.display = 'flex';
      if (aspirantName) aspirantName.innerText = student.name;
      if (aspirantLoc) aspirantLoc.innerText = `📍 ${student.location}`;
      return true;
    } else {
      if (teaser) teaser.style.display = 'block';
      if (unlocked) unlocked.style.display = 'none';
      if (detailedDashboard) detailedDashboard.style.display = 'none';
      if (aspirantBar) aspirantBar.style.display = 'none';
      return false;
    }
  };

  const updateCmatLockState = (lead = null) => {
    const student = lead || getSavedCalculatorLead();
    const teaser = document.getElementById('cmatLockedTeaser');
    const unlocked = document.getElementById('cmatUnlockedResults');
    const detailedDashboard = document.getElementById('cmatDetailedDashboard');
    const aspirantBar = document.getElementById('cmatAspirantBar');
    const aspirantName = document.getElementById('cmatAspirantName');
    const aspirantLoc = document.getElementById('cmatAspirantLocation');

    if (student) {
      if (teaser) teaser.style.display = 'none';
      if (unlocked) unlocked.style.display = 'block';
      if (detailedDashboard) detailedDashboard.style.display = 'block';
      if (aspirantBar) aspirantBar.style.display = 'flex';
      if (aspirantName) aspirantName.innerText = student.name;
      if (aspirantLoc) aspirantLoc.innerText = `📍 ${student.location}`;
      return true;
    } else {
      if (teaser) teaser.style.display = 'block';
      if (unlocked) unlocked.style.display = 'none';
      if (detailedDashboard) detailedDashboard.style.display = 'none';
      if (aspirantBar) aspirantBar.style.display = 'none';
      return false;
    }
  };

  // Change / Edit Details button handlers
  document.getElementById('btnChangeStudentCat')?.addEventListener('click', () => {
    openCalculatorGate('CAT', {
      getResult: () => lastCatResult || getCatCalculatedResult(),
      onUnlocked: (lead, res) => {
        updateCatLockState(lead);
        if (res) applyAndDisplayCatResults(res);
      }
    });
  });
  document.getElementById('btnChangeStudentXat')?.addEventListener('click', () => {
    openCalculatorGate('XAT', {
      getResult: () => lastXatResult || getXatCalculatedResult(),
      onUnlocked: (lead, res) => {
        updateXatLockState(lead);
        if (res) applyAndDisplayXatResults(res);
      }
    });
  });
  document.getElementById('btnChangeStudentCmat')?.addEventListener('click', () => {
    openCalculatorGate('CMAT', {
      getResult: () => lastCmatResult || getCmatCalculatedResult(),
      onUnlocked: (lead, res) => {
        updateCmatLockState(lead);
        if (res) applyAndDisplayCmatResults(res);
      }
    });
  });

  // Profile Data Extractor
  const getProfileData = () => ({
    tenth: Number(document.getElementById('catTenthInput')?.value || 88),
    twelfth: Number(document.getElementById('catTwelfthInput')?.value || 86),
    grad: Number(document.getElementById('catGradInput')?.value || 78),
    stream: document.getElementById('catStreamSelect')?.value || 'eng',
    gender: document.getElementById('catGenderSelect')?.value || 'male',
    workEx: Number(document.getElementById('catWorkExSelect')?.value || 0)
  });

  // Digialm URL Scan Handler
  const btnScanUrl = document.getElementById('btnScanUrl');
  const catUrlInput = document.getElementById('catUrlInput');
  const scanErrorBanner = document.getElementById('catScanErrorBanner');

  const showScanError = (message) => {
    if (scanErrorBanner) {
      scanErrorBanner.innerText = `⚠️ ${message}`;
      scanErrorBanner.style.display = 'block';
    }
  };

  const clearScanError = () => {
    if (scanErrorBanner) {
      scanErrorBanner.innerText = '';
      scanErrorBanner.style.display = 'none';
    }
  };

  const isValidDigialmUrl = (url = '') => {
    try {
      const parsed = new URL(url);
      return (
        parsed.hostname.includes('digialm.com') ||
        parsed.hostname.includes('iimcat.ac.in') ||
        parsed.hostname.includes('tcsion.com')
      );
    } catch {
      return false;
    }
  };

  const fetchAndParseUrl = async (inputUrl) => {
    if (!inputUrl || !isValidDigialmUrl(inputUrl)) {
      return { error: 'Please paste a valid official response sheet link from cdn.digialm.com or iimcat.ac.in.' };
    }
    try {
      const resp = await fetch('/api/scan-cat-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: inputUrl })
      });
      const json = await resp.json().catch(() => null);
      if (resp.ok && json?.success) {
        return { data: json };
      }
      return {
        error: json?.error || `Could not fetch or parse this response sheet (HTTP ${resp.status}). Try copying the page source (Ctrl+U / Cmd+U) into the HTML Source tab or using the 1-Click Bookmarklet.`
      };
    } catch (err) {
      console.warn('Backend response sheet scan proxy offline or unreachable:', err);
      return {
        error: 'Live response sheet scanner is unavailable offline. Please copy the page source (Ctrl+U / Cmd+U) and paste it into the HTML Source tab.'
      };
    }
  };

  btnScanUrl?.addEventListener('click', async () => {
    clearScanError();
    const inputUrl = catUrlInput?.value.trim() || '';
    if (!inputUrl || !isValidDigialmUrl(inputUrl)) {
      showScanError('Please paste your official cdn.digialm.com / iimcat.ac.in response sheet URL above.');
      catUrlInput?.focus();
      return;
    }

    if (btnScanUrl) {
      btnScanUrl.innerHTML = `<span>⚡ Analyzing 68 Questions...</span>`;
      btnScanUrl.disabled = true;
    }

    const { data: parsedData, error: scanError } = await fetchAndParseUrl(inputUrl);

    if (btnScanUrl) {
      btnScanUrl.innerHTML = `<span>Scan Response Sheet</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`;
      btnScanUrl.disabled = false;
    }

    if (!parsedData) {
      showScanError(scanError || 'Failed to scan response sheet.');
      return;
    }

    const computeScannedResult = () => {
      const calculated = calculateCATScore({
        slot: parsedData.slot || '1',
        category: document.getElementById('catCategorySelect')?.value || 'GEN',
        varc: parsedData.varc,
        dilr: parsedData.dilr,
        qa: parsedData.qa,
        questions: parsedData.questions,
        profile: getProfileData()
      });
      return {
        ...calculated,
        responseSheetUrl: inputUrl,
        candidateNameFromSheet: parsedData.candidateName || '',
        rollNumberFromSheet: parsedData.rollNumber || ''
      };
    };

    promptCalculatorGate({
      exam: 'CAT',
      getResult: computeScannedResult,
      onUnlocked: (lead, gateRes) => {
        updateCatLockState(lead);
        const res = gateRes || computeScannedResult();
        if (parsedData.unknownTitaCount > 0) {
          showScanError(`Note: ${parsedData.unknownTitaCount} TITA question(s) did not contain an answer key in the HTML and were evaluated with 0 marks.`);
        }
        syncInputsFromObject(parsedData.varc, parsedData.dilr, parsedData.qa);
        applyAndDisplayCatResults(res, parsedData);
      }
    });
  });

  // HTML Source & File Upload Handlers
  const btnParseSource = document.getElementById('btnParseSource');
  const catSourceInput = document.getElementById('catSourceInput');
  const catHtmlFileInput = document.getElementById('catHtmlFileInput');
  const btnUploadHtmlFile = document.getElementById('btnUploadHtmlFile');
  const catUploadedFileName = document.getElementById('catUploadedFileName');

  btnUploadHtmlFile?.addEventListener('click', () => {
    catHtmlFileInput?.click();
  });

  catHtmlFileInput?.addEventListener('change', async (e) => {
    clearScanError();
    const file = e.target.files?.[0];
    if (!file) return;
    if (catUploadedFileName) {
      catUploadedFileName.innerText = `Selected: ${file.name}`;
    }
    try {
      const htmlText = await file.text();
      if (catSourceInput) {
        catSourceInput.value = htmlText;
      }
      btnParseSource?.click();
    } catch (err) {
      showScanError(`Could not read uploaded HTML file: ${err.message}`);
    }
  });

  const getCatSourceResult = () => {
    const source = catSourceInput?.value || '';
    const parsed = parseResponseSheetHTML(source);
    const calculated = calculateCATScore({
      slot: parsed.slot || '1',
      category: document.getElementById('catCategorySelect')?.value || 'GEN',
      varc: parsed.varc,
      dilr: parsed.dilr,
      qa: parsed.qa,
      questions: parsed.questions,
      profile: getProfileData()
    });
    return {
      ...calculated,
      candidateNameFromSheet: parsed.candidateName || '',
      rollNumberFromSheet: parsed.rollNumber || ''
    };
  };

  const executeSourceParse = (studentLead = null) => {
    clearScanError();
    const student = studentLead || getSavedCalculatorLead();
    const source = catSourceInput?.value || '';
    let parsed;
    try {
      parsed = parseResponseSheetHTML(source);
    } catch (err) {
      showScanError(err.message);
      return;
    }

    if (!parsed.totalParsedQuestions) {
      showScanError('No CAT questions were found in the pasted HTML. Make sure you copied the full page source (Ctrl+U / Cmd+U) from your Digialm response sheet.');
      return;
    }

    if (!parsed.hasAnswerKey) {
      showScanError('Questions were detected, but the official answer key (rightAns / Correct Answer) is missing in this HTML. Please wait until the provisional answer key is published.');
      return;
    }

    if (student) {
      parsed.candidateName = student.name;
    }
    const res = calculateCATScore({
      slot: parsed.slot || '1',
      category: document.getElementById('catCategorySelect')?.value || 'GEN',
      varc: parsed.varc,
      dilr: parsed.dilr,
      qa: parsed.qa,
      questions: parsed.questions,
      profile: getProfileData()
    });

    if (parsed.unknownTitaCount > 0) {
      showScanError(`Note: ${parsed.unknownTitaCount} TITA question(s) did not contain an answer key in the HTML and were evaluated with 0 marks.`);
    }

    updateCatLockState(student);
    applyAndDisplayCatResults(res, parsed);
    syncInputsFromObject(parsed.varc, parsed.dilr, parsed.qa);
  };

  btnParseSource?.addEventListener('click', () => {
    clearScanError();
    const source = catSourceInput?.value.trim() || '';
    if (!source) {
      showScanError('Please paste the complete HTML source of your Digialm response sheet.');
      catSourceInput?.focus();
      return;
    }
    let previewParsed;
    try {
      previewParsed = parseResponseSheetHTML(source);
    } catch (err) {
      showScanError(err.message);
      return;
    }
    if (!previewParsed.totalParsedQuestions) {
      showScanError('No CAT questions were found in the pasted HTML. Make sure you copied the complete page source (Ctrl+U / Cmd+U) from your response sheet.');
      return;
    }
    if (!previewParsed.hasAnswerKey) {
      showScanError('Questions were detected, but the official answer key (rightAns / Correct Answer) is missing in this HTML.');
      return;
    }

    promptCalculatorGate({
      exam: 'CAT',
      getResult: () => getCatSourceResult(),
      onUnlocked: (lead) => {
        updateCatLockState(lead);
        executeSourceParse(lead);
      }
    });
  });

  // Helper to sync manual inputs
  const syncInputsFromObject = (v, d, q) => {
    const vC = document.getElementById('catVarcCorrectMcq');
    const vW = document.getElementById('catVarcWrongMcq');
    const vTc = document.getElementById('catVarcCorrectTita');
    const vTw = document.getElementById('catVarcWrongTita');

    const dC = document.getElementById('catDilrCorrectMcq');
    const dW = document.getElementById('catDilrWrongMcq');
    const dTc = document.getElementById('catDilrCorrectTita');
    const dTw = document.getElementById('catDilrWrongTita');

    const qC = document.getElementById('catQaCorrectMcq');
    const qW = document.getElementById('catQaWrongMcq');
    const qTc = document.getElementById('catQaCorrectTita');
    const qTw = document.getElementById('catQaWrongTita');

    if (vC && v) vC.value = v.correctMcq || 0;
    if (vW && v) vW.value = v.wrongMcq || 0;
    if (vTc && v) vTc.value = v.correctTita || 0;
    if (vTw && v) vTw.value = v.wrongTita || 0;

    if (dC && d) dC.value = d.correctMcq || 0;
    if (dW && d) dW.value = d.wrongMcq || 0;
    if (dTc && d) dTc.value = d.correctTita || 0;
    if (dTw && d) dTw.value = d.wrongTita || 0;

    if (qC && q) qC.value = q.correctMcq || 0;
    if (qW && q) qW.value = q.wrongMcq || 0;
    if (qTc && q) qTc.value = q.correctTita || 0;
    if (qTw && q) qTw.value = q.wrongTita || 0;

    updateManualLiveScores();
  };

  // Live Manual Input Calculation
  const updateManualLiveScores = () => {
    const slot = document.getElementById('catSlotSelect')?.value || '1';
    const vC = Number(document.getElementById('catVarcCorrectMcq')?.value || 0);
    const vW = Number(document.getElementById('catVarcWrongMcq')?.value || 0);
    const vTc = Number(document.getElementById('catVarcCorrectTita')?.value || 0);
    const vTw = Number(document.getElementById('catVarcWrongTita')?.value || 0);

    const dC = Number(document.getElementById('catDilrCorrectMcq')?.value || 0);
    const dW = Number(document.getElementById('catDilrWrongMcq')?.value || 0);
    const dTc = Number(document.getElementById('catDilrCorrectTita')?.value || 0);
    const dTw = Number(document.getElementById('catDilrWrongTita')?.value || 0);

    const qC = Number(document.getElementById('catQaCorrectMcq')?.value || 0);
    const qW = Number(document.getElementById('catQaWrongMcq')?.value || 0);
    const qTc = Number(document.getElementById('catQaCorrectTita')?.value || 0);
    const qTw = Number(document.getElementById('catQaWrongTita')?.value || 0);

    const liveRes = calculateCATScore({
      slot,
      varc: { correctMcq: vC, wrongMcq: vW, correctTita: vTc, wrongTita: vTw },
      dilr: { correctMcq: dC, wrongMcq: dW, correctTita: dTc, wrongTita: dTw },
      qa: { correctMcq: qC, wrongMcq: qW, correctTita: qTc, wrongTita: qTw }
    });

    const vLive = document.getElementById('varcLiveScore');
    const dLive = document.getElementById('dilrLiveScore');
    const qLive = document.getElementById('qaLiveScore');
    const vLivePerc = document.getElementById('varcLivePercentile');
    const dLivePerc = document.getElementById('dilrLivePercentile');
    const qLivePerc = document.getElementById('qaLivePercentile');

    if (vLive) vLive.innerText = liveRes.varcScore;
    if (dLive) dLive.innerText = liveRes.dilrScore;
    if (qLive) qLive.innerText = liveRes.qaScore;
    if (vLivePerc) vLivePerc.innerText = `~${liveRes.varcPercentile} %ile`;
    if (dLivePerc) dLivePerc.innerText = `~${liveRes.dilrPercentile} %ile`;
    if (qLivePerc) qLivePerc.innerText = `~${liveRes.qaPercentile} %ile`;
  };

  // Manual Inputs Change Listeners
  [
    'catVarcCorrectMcq', 'catVarcWrongMcq', 'catVarcCorrectTita', 'catVarcWrongTita',
    'catDilrCorrectMcq', 'catDilrWrongMcq', 'catDilrCorrectTita', 'catDilrWrongTita',
    'catQaCorrectMcq', 'catQaWrongMcq', 'catQaCorrectTita', 'catQaWrongTita'
  ].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
      lastParsedQuestions = [];
      updateManualLiveScores();
    });
  });

  const getCatCalculatedResult = () => {
    const slot = document.getElementById('catSlotSelect')?.value || '1';
    const category = document.getElementById('catCategorySelect')?.value || 'GEN';
    const varc = {
      correctMcq: document.getElementById('catVarcCorrectMcq')?.value,
      wrongMcq: document.getElementById('catVarcWrongMcq')?.value,
      correctTita: document.getElementById('catVarcCorrectTita')?.value,
      wrongTita: document.getElementById('catVarcWrongTita')?.value
    };
    const dilr = {
      correctMcq: document.getElementById('catDilrCorrectMcq')?.value,
      wrongMcq: document.getElementById('catDilrWrongMcq')?.value,
      correctTita: document.getElementById('catDilrCorrectTita')?.value,
      wrongTita: document.getElementById('catDilrWrongTita')?.value
    };
    const qa = {
      correctMcq: document.getElementById('catQaCorrectMcq')?.value,
      wrongMcq: document.getElementById('catQaWrongMcq')?.value,
      correctTita: document.getElementById('catQaCorrectTita')?.value,
      wrongTita: document.getElementById('catQaWrongTita')?.value
    };

    return calculateCATScore({
      slot,
      category,
      varc,
      dilr,
      qa,
      questions: lastParsedQuestions.length ? lastParsedQuestions : null,
      profile: getProfileData()
    });
  };

  const runCatCalc = () => {
    const res = getCatCalculatedResult();
    applyAndDisplayCatResults(res);
    return res;
  };

  const handleCatCalculateClick = () => {
    promptCalculatorGate({
      exam: 'CAT',
      getResult: () => getCatCalculatedResult(),
      onUnlocked: (lead, res) => {
        updateCatLockState(lead);
        if (res) applyAndDisplayCatResults(res);
        else runCatCalc();
      }
    });
  };

  document.getElementById('btnCalculateCAT')?.addEventListener('click', handleCatCalculateClick);
  document.getElementById('btnUnlockScorecardCat')?.addEventListener('click', () => {
    const isUrlMode = btnModeUrl?.classList.contains('active');
    const isSourceMode = btnModeSource?.classList.contains('active');
    const urlVal = catUrlInput?.value.trim() || '';
    const sourceVal = catSourceInput?.value.trim() || '';

    if (isUrlMode) {
      if (urlVal) {
        btnScanUrl?.click();
      } else {
        showScanError('Please paste your official cdn.digialm.com response sheet link above, or switch to Manual Marks to enter your attempts.');
        catUrlInput?.focus();
      }
      return;
    }

    if (isSourceMode) {
      if (sourceVal) {
        btnParseSource?.click();
      } else {
        showScanError('Please upload your saved .html file or paste the response sheet HTML source above, or switch to Manual Marks.');
        catSourceInput?.focus();
      }
      return;
    }

    handleCatCalculateClick();
  });

  document.getElementById('catSlotSelect')?.addEventListener('change', () => {
    updateManualLiveScores();
    if (getSavedCalculatorLead()) {
      const res = runCatCalc();
      syncCalculatedScoreToCRM('CAT', res);
    }
  });
  document.getElementById('catCategorySelect')?.addEventListener('change', () => {
    if (getSavedCalculatorLead()) {
      const res = runCatCalc();
      syncCalculatedScoreToCRM('CAT', res);
    }
  });

  // Profile Inputs Live Listeners
  [
    'catTenthInput', 'catTwelfthInput', 'catGradInput',
    'catStreamSelect', 'catGenderSelect', 'catWorkExSelect'
  ].forEach(id => {
    const el = document.getElementById(id);
    el?.addEventListener('change', () => {
      if (getSavedCalculatorLead()) runCatCalc();
    });
    el?.addEventListener('input', () => {
      if (getSavedCalculatorLead()) runCatCalc();
    });
  });

  // Bookmarklet Copy Handler
  document.getElementById('btnCopyBookmarklet')?.addEventListener('click', () => {
    const code = `javascript:(function(){try{var h=document.documentElement.outerHTML;var w=window.open('https://findmybschool.com/tools/cat-college-predictor');setTimeout(function(){w.postMessage({type:'FMBS_CAT_HTML',html:h},'*');},1200);}catch(e){alert('Bookmarklet error: '+e.message);}})();`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => {
        const btn = document.getElementById('btnCopyBookmarklet');
        if (btn) {
          const originalText = btn.innerHTML;
          btn.innerHTML = '<span>✅ Copied to Clipboard!</span>';
          setTimeout(() => { btn.innerHTML = originalText; }, 2500);
        }
      }).catch(() => {
        prompt('Copy this 1-click Bookmarklet code:', code);
      });
    } else {
      prompt('Copy this 1-click Bookmarklet code:', code);
    }
  });

  // Listen for Bookmarklet Source Broadcast
  window.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'FMBS_CAT_HTML' && event.data.html) {
      const sourceInput = document.getElementById('catSourceInput');
      if (sourceInput) {
        sourceInput.value = event.data.html;
      }
      switchCatMode('source');
      btnParseSource?.click();
    }
  });

  // CAT Presets
  const setCatInputs = (vC, vW, vTc, dC, dW, dTc, qC, qW, qTc, vTw = 0, dTw = 0, qTw = 0) => {
    const el = id => document.getElementById(id);
    if (el('catVarcCorrectMcq')) el('catVarcCorrectMcq').value = vC;
    if (el('catVarcWrongMcq')) el('catVarcWrongMcq').value = vW;
    if (el('catVarcCorrectTita')) el('catVarcCorrectTita').value = vTc;
    if (el('catVarcWrongTita')) el('catVarcWrongTita').value = vTw;
    if (el('catDilrCorrectMcq')) el('catDilrCorrectMcq').value = dC;
    if (el('catDilrWrongMcq')) el('catDilrWrongMcq').value = dW;
    if (el('catDilrCorrectTita')) el('catDilrCorrectTita').value = dTc;
    if (el('catDilrWrongTita')) el('catDilrWrongTita').value = dTw;
    if (el('catQaCorrectMcq')) el('catQaCorrectMcq').value = qC;
    if (el('catQaWrongMcq')) el('catQaWrongMcq').value = qW;
    if (el('catQaCorrectTita')) el('catQaCorrectTita').value = qTc;
    if (el('catQaWrongTita')) el('catQaWrongTita').value = qTw;
    updateManualLiveScores();
  };

  const triggerPreset = (vC, vW, vTc, dC, dW, dTc, qC, qW, qTc) => {
    lastParsedQuestions = [];
    setCatInputs(vC, vW, vTc, dC, dW, dTc, qC, qW, qTc, 0, 0, 0);
    promptCalculatorGate({
      exam: 'CAT',
      getResult: () => getCatCalculatedResult(),
      onUnlocked: (lead, res) => {
        updateCatLockState(lead);
        if (res) applyAndDisplayCatResults(res);
        else runCatCalc();
      }
    });
  };

  document.getElementById('presetCat99')?.addEventListener('click', () => triggerPreset(12, 3, 2, 8, 2, 1, 9, 2, 2));
  document.getElementById('presetCat95')?.addEventListener('click', () => triggerPreset(9, 4, 1, 6, 3, 1, 6, 2, 1));
  document.getElementById('presetCat90')?.addEventListener('click', () => triggerPreset(7, 4, 1, 5, 2, 1, 5, 2, 1));
  document.getElementById('presetCat80')?.addEventListener('click', () => triggerPreset(5, 3, 1, 4, 2, 0, 4, 2, 1));
  document.getElementById('presetCatReset')?.addEventListener('click', () => {
    setCatInputs(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    if (getSavedCalculatorLead()) runCatCalc();
  });

  // Print / Download Scorecard PDF
  document.getElementById('printScorecardBtn')?.addEventListener('click', () => window.print());
  document.getElementById('btnDownloadScorecardBottom')?.addEventListener('click', () => window.print());
  document.getElementById('btnScrollToPredictorCalls')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('catCallsSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // ============================================================
  // XAT CALCULATOR (CRACKU-STYLE RESPONSE SCANNER & PREDICTOR)
  // ============================================================
  let activeXatTierFilter = 'all';
  let activeXatQuestionFilter = 'all';
  let lastXatResult = null;
  let lastXatParsedQuestions = [];

  const btnXatModeUrl = document.getElementById('btnXatModeUrl');
  const btnXatModeSource = document.getElementById('btnXatModeSource');
  const btnXatModeManual = document.getElementById('btnXatModeManual');
  const btnXatModeGoal = document.getElementById('btnXatModeGoal');

  const xatContainerUrl = document.getElementById('xatModeContainerUrl');
  const xatContainerSource = document.getElementById('xatModeContainerSource');
  const xatContainerManual = document.getElementById('xatModeContainerManual');
  const xatContainerGoal = document.getElementById('xatModeContainerGoal');

  const xatScanErrorBanner = document.getElementById('xatScanErrorBanner');
  const showXatScanError = (message) => {
    if (xatScanErrorBanner) {
      xatScanErrorBanner.innerText = `⚠️ ${message}`;
      xatScanErrorBanner.style.display = 'block';
    }
  };
  const clearXatScanError = () => {
    if (xatScanErrorBanner) {
      xatScanErrorBanner.innerText = '';
      xatScanErrorBanner.style.display = 'none';
    }
  };

  const renderXatGoalBlueprint = (targetPercentile = 96.0) => {
    const goalGrid = document.getElementById('xatGoalBlueprintGrid');
    if (!goalGrid) return;
    const plan = calculateXATGoalPlan(targetPercentile);
    goalGrid.innerHTML = `
      <div class="blueprint-summary-row">
        <div class="blueprint-metric-box">
          <span class="bm-lbl">Target Net Part 1 Score</span>
          <strong class="bm-val text-blue">${plan.targetScore} / 76</strong>
        </div>
        <div class="blueprint-metric-box">
          <span class="bm-lbl">Optimal Attempts</span>
          <strong class="bm-val text-coral">${plan.targetAttempts} / 76 Qs</strong>
        </div>
        <div class="blueprint-metric-box">
          <span class="bm-lbl">Skip Penalty Budget</span>
          <strong class="bm-val text-green">−${plan.maxUnattemptedPenalty.toFixed(2)} Marks</strong>
        </div>
      </div>

      <div class="blueprint-sections-grid">
        <div class="blueprint-sec-card">
          <div class="b-sec-head">
            <span class="sec-tag blue">VALR Target</span>
            <strong>${plan.valr.targetScore} Marks</strong>
          </div>
          <p>Target Attempts: <strong>${plan.valr.targetAttempts} / 26 Qs</strong></p>
          <span class="b-acc-badge">Accuracy: ${plan.valr.accuracy}%</span>
        </div>

        <div class="blueprint-sec-card">
          <div class="b-sec-head">
            <span class="sec-tag yellow">DM Target</span>
            <strong>${plan.dm.targetScore} Marks</strong>
          </div>
          <p>Target Attempts: <strong>${plan.dm.targetAttempts} / 22 Qs</strong></p>
          <span class="b-acc-badge">Accuracy: ${plan.dm.accuracy}%</span>
        </div>

        <div class="blueprint-sec-card">
          <div class="b-sec-head">
            <span class="sec-tag green">QADI Target</span>
            <strong>${plan.qadi.targetScore} Marks</strong>
          </div>
          <p>Target Attempts: <strong>${plan.qadi.targetAttempts} / 28 Qs</strong></p>
          <span class="b-acc-badge">Accuracy: ${plan.qadi.accuracy}%</span>
        </div>
      </div>

      <div class="blueprint-strategy-box">
        <span class="strat-icon">💡</span>
        <div>
          <strong>Tactical Recommendation for ${plan.targetPercentile}%ile:</strong>
          <p>${plan.strategy}</p>
        </div>
      </div>
    `;
  };

  const switchXatMode = (mode) => {
    clearXatScanError();
    [btnXatModeUrl, btnXatModeSource, btnXatModeManual, btnXatModeGoal].forEach(b => b?.classList.remove('active'));
    [xatContainerUrl, xatContainerSource, xatContainerManual, xatContainerGoal].forEach(c => {
      if (c) {
        c.style.display = 'none';
        c.classList.remove('active');
      }
    });

    if (mode === 'url' && btnXatModeUrl && xatContainerUrl) {
      btnXatModeUrl.classList.add('active');
      xatContainerUrl.style.display = 'block';
      xatContainerUrl.classList.add('active');
    } else if (mode === 'source' && btnXatModeSource && xatContainerSource) {
      btnXatModeSource.classList.add('active');
      xatContainerSource.style.display = 'block';
      xatContainerSource.classList.add('active');
    } else if (mode === 'manual' && btnXatModeManual && xatContainerManual) {
      btnXatModeManual.classList.add('active');
      xatContainerManual.style.display = 'block';
      xatContainerManual.classList.add('active');
    } else if (mode === 'goal' && btnXatModeGoal && xatContainerGoal) {
      btnXatModeGoal.classList.add('active');
      xatContainerGoal.style.display = 'block';
      xatContainerGoal.classList.add('active');
      renderXatGoalBlueprint(96.0);
    }
  };

  btnXatModeUrl?.addEventListener('click', () => switchXatMode('url'));
  btnXatModeSource?.addEventListener('click', () => switchXatMode('source'));
  btnXatModeManual?.addEventListener('click', () => switchXatMode('manual'));
  btnXatModeGoal?.addEventListener('click', () => switchXatMode('goal'));
  document.getElementById('btnXatJumpManual')?.addEventListener('click', () => switchXatMode('manual'));

  document.querySelectorAll('.xat-goal-chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.xat-goal-chip-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const goal = parseFloat(btn.getAttribute('data-xat-goal') || '96.0');
      renderXatGoalBlueprint(goal);
    });
  });

  const getXatCalculatedResult = () => {
    const valr = {
      correct: document.getElementById('xatValrCorrect')?.value,
      wrong: document.getElementById('xatValrWrong')?.value
    };
    const dm = {
      correct: document.getElementById('xatDmCorrect')?.value,
      wrong: document.getElementById('xatDmWrong')?.value
    };
    const qadi = {
      correct: document.getElementById('xatQadiCorrect')?.value,
      wrong: document.getElementById('xatQadiWrong')?.value
    };
    const gk = {
      correct: document.getElementById('xatGkCorrect')?.value,
      wrong: document.getElementById('xatGkWrong')?.value
    };
    const gender = document.getElementById('xatGenderSelect')?.value || 'male';
    const stream = document.getElementById('xatStreamSelect')?.value || 'eng';

    return calculateXATScore({
      valr,
      dm,
      qadi,
      gk,
      gender,
      stream,
      questions: lastXatParsedQuestions.length ? lastXatParsedQuestions : null
    });
  };

  const renderXatCalls = (tierCalls, filter = 'all') => {
    const callsBox = document.getElementById('xatCallsListBox');
    if (!callsBox || !tierCalls) return;

    const allList = [
      ...(tierCalls.tier1 || []),
      ...(tierCalls.tier1_5 || []),
      ...(tierCalls.tier2 || [])
    ];

    let list = allList;
    if (filter === 'safe') list = allList.filter(c => c.chance === 'High');
    else if (filter === 'moderate') list = allList.filter(c => c.chance === 'Moderate');
    else if (filter === 'tier1') list = tierCalls.tier1 || [];
    else if (filter === 'tier2') list = [...(tierCalls.tier1_5 || []), ...(tierCalls.tier2 || [])];

    if (!list.length) {
      callsBox.innerHTML = `<div class="call-empty-state"><span>No matching institutes in this filter. Select "All Calls" to view full shortlist possibilities.</span></div>`;
      return;
    }

    callsBox.innerHTML = list.map(c => `
      <div class="call-badge-item">
        <div class="call-info-left">
          <span class="call-name">${c.name}</span>
          <span class="call-cutoff-tag">Cutoff: ${c.cutoff}</span>
        </div>
        <div class="call-info-right">
          <span class="call-tier-pill">${c.badge}</span>
          <span class="call-status ${c.chance === 'High' ? 'confirmed' : 'dream'}">${c.status}</span>
          ${c.chance ? `<span class="chance-tag chance-${c.chance.toLowerCase()}">${c.chance} Chance</span>` : ''}
        </div>
      </div>
    `).join('');
  };

  const renderXatSectionBreakdownTable = (res) => {
    const tbody = document.getElementById('xatSectionBreakdownTableBody');
    const cutoffStrip = document.getElementById('xatSectionalCutoffStrip');
    const metaSub = document.getElementById('xatDashboardMetaSub');
    if (!tbody || !res?.sectionsBreakdown) return;

    if (metaSub) {
      metaSub.innerText = `Profile: ${res.profileLabel} • +1 Correct, −0.25 Wrong, −0.10 Unattempted (>8 skips)`;
    }

    if (cutoffStrip) {
      cutoffStrip.innerHTML = `
        <span class="cutoff-pill ${res.xlriBmEligible ? 'pass' : 'warn'}">${res.xlriBmEligible ? '✓' : '✕'} XLRI BM Cutoffs</span>
        <span class="cutoff-pill ${res.xlriHrmEligible ? 'pass' : 'warn'}">${res.xlriHrmEligible ? '✓' : '✕'} XLRI HRM Cutoffs</span>
      `;
    }

    const part1Rows = res.sectionsBreakdown.map(sec => `
      <tr>
        <td><strong>${sec.label}</strong></td>
        <td>${sec.totalQuestions}</td>
        <td>${sec.attempted}</td>
        <td class="text-green">+${sec.positiveMarks}</td>
        <td class="text-coral">${sec.negativeMarks > 0 ? `−${sec.negativeMarks}` : '0'}</td>
        <td>${sec.unattempted}</td>
        <td><strong>${sec.netScore}</strong></td>
        <td><strong>${sec.percentile}%ile</strong></td>
        <td>
          <div class="tbl-cutoff-tag ${sec.clearsBm ? 'pass-high' : 'fail'}">BM (${sec.requiredBm}%): ${sec.clearsBm ? 'Cleared' : 'Missed'}</div>
          <div class="tbl-cutoff-tag ${sec.clearsHrm ? 'pass-high' : 'pass-mid'}" style="margin-left:4px;">HRM (${sec.requiredHrm}%): ${sec.clearsHrm ? 'Cleared' : 'Missed'}</div>
        </td>
      </tr>
    `).join('');

    const totalRow = `
      <tr class="breakdown-total-row">
        <td><strong>Part 1 Overall</strong> <span class="tbl-sub-note">(After −${res.unattemptedPenalty} Skip Penalty)</span></td>
        <td><strong>${res.totalQuestions}</strong></td>
        <td><strong>${res.totalAttempted}</strong></td>
        <td class="text-green"><strong>+${res.totalCorrect}</strong></td>
        <td class="text-coral"><strong>−${res.wrongPenalty}</strong></td>
        <td><strong>${res.unattempted}</strong> <span class="tbl-sub-note">(${res.penalizableUnattempted} penalized)</span></td>
        <td><strong>${res.totalRaw}</strong></td>
        <td><strong style="color:#E11D48;">${res.estimatedPercentile}%ile</strong></td>
        <td><strong>${res.xlriBmEligible || res.xlriHrmEligible ? 'Shortlist Safe' : 'Check Missed'}</strong></td>
      </tr>
    `;

    const gkRow = `
      <tr>
        <td><strong>Part 2: General Knowledge (GK)</strong> <span class="tbl-sub-note">(Separate • Not in %ile)</span></td>
        <td>${res.gkTotalQuestions}</td>
        <td>${res.gkCorrect + res.gkWrong}</td>
        <td class="text-green">+${res.gkCorrect}</td>
        <td>0 <span class="tbl-sub-note">(No −ve)</span></td>
        <td>${res.gkUnattempted}</td>
        <td><strong>${res.gkScore} / ${res.gkTotalQuestions}</strong></td>
        <td><span class="tbl-sub-note">Separate</span></td>
        <td><span class="tbl-sub-note">Used at PI Stage</span></td>
      </tr>
    `;

    tbody.innerHTML = part1Rows + totalRow + gkRow;
  };

  const renderXatQuestionAuditAccordion = (questions = [], filter = 'all') => {
    const listEl = document.getElementById('xatQuestionAuditList');
    const filterWrap = document.getElementById('xatQuestionAuditFilters');
    if (!listEl) return;

    const counts = {
      all: questions.length,
      correct: questions.filter(q => q.outcome === 'correct').length,
      incorrect: questions.filter(q => q.outcome === 'incorrect').length,
      unattempted: questions.filter(q => q.outcome === 'unattempted').length
    };

    if (filterWrap) {
      const btnLabels = {
        all: `All (${counts.all})`,
        correct: `✓ Correct (${counts.correct})`,
        incorrect: `✕ Incorrect (${counts.incorrect})`,
        unattempted: `⚪ Unattempted (${counts.unattempted})`
      };
      filterWrap.querySelectorAll('.xat-q-filter-btn').forEach(btn => {
        const key = btn.getAttribute('data-xat-q-filter');
        if (btnLabels[key]) btn.innerText = btnLabels[key];
      });
    }

    if (!questions.length) {
      listEl.innerHTML = `
        <div class="q-audit-empty">
          Paste your official XAT response sheet link or upload your saved <code>.html</code> file above to inspect question-by-question answers, keys, and −0.25 / −0.10 deductions.
        </div>
      `;
      return;
    }

    const filtered = filter === 'all' ? questions : questions.filter(q => q.outcome === filter);
    if (!filtered.length) {
      listEl.innerHTML = `<div class="q-audit-empty">No questions match the "${escapeHtmlStr(filter)}" filter.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map(q => {
      const outcomeClass = q.outcome === 'correct' ? 'is-correct' : (q.outcome === 'incorrect' ? 'is-incorrect' : 'is-unattempted');
      const marksLabel = q.marks > 0 ? `+${q.marks}` : `${q.marks}`;
      const ruleNote = q.outcome === 'correct'
        ? '+1 mark awarded for correct answer.'
        : (q.outcome === 'unattempted'
          ? 'Unattempted (first 8 across Part 1 free; −0.10 beyond 8).'
          : (q.section === 'GK' ? '0 marks (GK carries zero negative marking).' : '−0.25 mark deducted for incorrect MCQ.'));

      return `
        <details class="q-audit-item ${outcomeClass}">
          <summary class="q-audit-summary">
            <div class="q-sum-left">
              <span class="q-num-pill">Q${q.index}</span>
              <span class="q-sec-pill">${escapeHtmlStr(q.section)}</span>
              <span class="q-id-text">ID: ${escapeHtmlStr(q.questionId)}</span>
            </div>
            <div class="q-sum-right">
              <span class="q-ans-mini">Your: <strong>${escapeHtmlStr(q.userAnswer)}</strong></span>
              <span class="q-ans-mini">Key: <strong>${escapeHtmlStr(q.correctAnswer)}</strong></span>
              <span class="q-marks-pill ${outcomeClass}">${marksLabel}</span>
            </div>
          </summary>
          <div class="q-audit-body">
            ${q.questionSnippet ? `<p class="q-snippet-text">${escapeHtmlStr(q.questionSnippet)}</p>` : ''}
            <div class="q-detail-meta-grid">
              <div><span>Status:</span> <strong>${escapeHtmlStr(q.status)}</strong></div>
              <div><span>Chosen Option:</span> <strong>${escapeHtmlStr(q.userAnswer)}</strong></div>
              <div><span>Official Key:</span> <strong>${escapeHtmlStr(q.correctAnswer)}</strong></div>
              <div><span>Scoring Rule:</span> <strong>${ruleNote}</strong></div>
            </div>
          </div>
        </details>
      `;
    }).join('');
  };

  const applyAndDisplayXatResults = (res, candidateInfo = null) => {
    lastXatResult = res;

    // Left Audit Card Updates
    const auditCorrect = document.getElementById('xatAuditCorrectCount');
    const auditWrong = document.getElementById('xatAuditWrongCount');
    const auditUnatt = document.getElementById('xatAuditUnattemptedCount');
    const auditGk = document.getElementById('xatAuditGkCount');
    const wrongPenSpan = document.getElementById('xatWrongPenaltySpan');
    const wrongCountTxt = document.getElementById('xatWrongCountText');
    const unattPenSpan = document.getElementById('xatUnattPenaltySpan');
    const extraUnattTxt = document.getElementById('xatExtraUnattCount');
    const candSub = document.getElementById('xatCandidateNameSub');

    if (auditCorrect) auditCorrect.innerText = `${res.totalCorrect}`;
    if (auditWrong) auditWrong.innerText = `${res.totalWrong}`;
    if (auditUnatt) auditUnatt.innerText = `${res.unattempted}`;
    if (auditGk) auditGk.innerText = `${res.gkScore} / ${res.gkTotalQuestions}`;
    if (wrongPenSpan) wrongPenSpan.innerText = `−${res.wrongPenalty.toFixed(2)} Marks`;
    if (wrongCountTxt) wrongCountTxt.innerText = `${res.totalWrong}`;
    if (unattPenSpan) unattPenSpan.innerText = `−${res.unattemptedPenalty.toFixed(2)} Marks`;
    if (extraUnattTxt) extraUnattTxt.innerText = `${res.penalizableUnattempted}`;

    const valrScoreEl = document.getElementById('xatResValrScore');
    const dmScoreEl = document.getElementById('xatResDmScore');
    const qadiScoreEl = document.getElementById('xatResQadiScore');
    const barValr = document.getElementById('xatBarValr');
    const barDm = document.getElementById('xatBarDm');
    const barQadi = document.getElementById('xatBarQadi');

    if (valrScoreEl) valrScoreEl.innerText = `${res.valrRaw} / 26 (~${res.valrPercentile}%ile)`;
    if (dmScoreEl) dmScoreEl.innerText = `${res.dmRaw} / 22 (~${res.dmPercentile}%ile)`;
    if (qadiScoreEl) qadiScoreEl.innerText = `${res.qadiRaw} / 28 (~${res.qadiPercentile}%ile)`;
    if (barValr) barValr.style.width = `${Math.min(100, Math.max(4, (res.valrRaw / 26) * 100))}%`;
    if (barDm) barDm.style.width = `${Math.min(100, Math.max(4, (res.dmRaw / 22) * 100))}%`;
    if (barQadi) barQadi.style.width = `${Math.min(100, Math.max(4, (res.qadiRaw / 28) * 100))}%`;

    const savedStudent = getSavedCalculatorLead();
    if (candSub) {
      const displayName = candidateInfo?.candidateName || savedStudent?.name || 'XAT Aspirant';
      candSub.innerText = `Candidate: ${displayName} • ${res.profileLabel} • ${candidateInfo?.testDate || 'XAT 2027'}`;
    }

    // Right Scorecard Updates
    const percEl = document.getElementById('xatResPercentile');
    const profileLblEl = document.getElementById('xatProfileBadgeLbl');
    const rawEl = document.getElementById('xatResTotalRaw');
    const penEl = document.getElementById('xatResUnattemptedPenalty');
    const unCountEl = document.getElementById('xatResUnattemptedCount');
    const accEl = document.getElementById('xatResAccuracy');
    const attEl = document.getElementById('xatResAttempted');
    const gkEl = document.getElementById('xatResGkScore');
    const bmStatus = document.getElementById('xlriBmStatus');
    const hrmStatus = document.getElementById('xlriHrmStatus');

    if (percEl) percEl.innerText = `${res.estimatedPercentile} %ile`;
    if (profileLblEl) profileLblEl.innerText = `Projected XAT Percentile • ${res.profileLabel}`;
    if (rawEl) rawEl.innerText = `${res.totalRaw} / ${res.totalQuestions}`;
    if (penEl) penEl.innerText = res.unattemptedPenalty > 0 ? `−${res.unattemptedPenalty.toFixed(2)}` : '0.00';
    if (unCountEl) unCountEl.innerText = `${res.unattempted} Qs`;
    if (accEl) accEl.innerText = `${res.accuracy}%`;
    if (attEl) attEl.innerText = `${res.totalAttempted} / ${res.totalQuestions}`;
    if (gkEl) gkEl.innerText = `${res.gkScore} / ${res.gkTotalQuestions}`;

    if (bmStatus) {
      bmStatus.className = `xlri-check-row ${res.xlriBmEligible ? 'eligible' : 'not-eligible'}`;
      bmStatus.innerHTML = `
        <span class="xlri-check-icon">${res.xlriBmEligible ? '✅' : '⚠️'}</span>
        <div>
          <strong>XLRI Jamshedpur BM (${res.profileLabel})</strong>
          <div class="xlri-sub-stat">${
            res.xlriBmEligible
              ? `Overall & all sectional cutoffs cleared (${res.xlriBmCheck.required.overall}%+ overall)`
              : `Missed: ${res.xlriBmCheck.missed.join(', ')}`
          }</div>
        </div>
      `;
    }

    if (hrmStatus) {
      hrmStatus.className = `xlri-check-row ${res.xlriHrmEligible ? 'eligible' : 'not-eligible'}`;
      hrmStatus.innerHTML = `
        <span class="xlri-check-icon">${res.xlriHrmEligible ? '✅' : '⚠️'}</span>
        <div>
          <strong>XLRI Jamshedpur HRM (${res.profileLabel})</strong>
          <div class="xlri-sub-stat">${
            res.xlriHrmEligible
              ? `Overall & all sectional cutoffs cleared (${res.xlriHrmCheck.required.overall}%+ overall)`
              : `Missed: ${res.xlriHrmCheck.missed.join(', ')}`
          }</div>
        </div>
      `;
    }

    renderXatCalls(res.tierCalls, activeXatTierFilter);
    renderXatSectionBreakdownTable(res);
    if (Array.isArray(candidateInfo?.questions)) {
      lastXatParsedQuestions = candidateInfo.questions;
    } else if (Array.isArray(res.questions)) {
      lastXatParsedQuestions = res.questions;
    }
    renderXatQuestionAuditAccordion(lastXatParsedQuestions, activeXatQuestionFilter);

    if (!skipConfetti && parseFloat(res.estimatedPercentile) >= 95) {
      try {
        fireConfetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }

    return res;
  };

  const runXatCalc = () => {
    const res = getXatCalculatedResult();
    return applyAndDisplayXatResults(res);
  };

  const updateXatManualLiveScores = () => {
    const res = calculateXATScore({
      valr: { correct: document.getElementById('xatValrCorrect')?.value, wrong: document.getElementById('xatValrWrong')?.value },
      dm: { correct: document.getElementById('xatDmCorrect')?.value, wrong: document.getElementById('xatDmWrong')?.value },
      qadi: { correct: document.getElementById('xatQadiCorrect')?.value, wrong: document.getElementById('xatQadiWrong')?.value },
      gk: { correct: document.getElementById('xatGkCorrect')?.value, wrong: document.getElementById('xatGkWrong')?.value },
      gender: document.getElementById('xatGenderSelect')?.value || 'male',
      stream: document.getElementById('xatStreamSelect')?.value || 'eng'
    });

    const vLive = document.getElementById('xatValrLiveScore');
    const vUnatt = document.getElementById('xatValrLiveUnatt');
    const vPerc = document.getElementById('xatValrLivePercentile');
    const dLive = document.getElementById('xatDmLiveScore');
    const dUnatt = document.getElementById('xatDmLiveUnatt');
    const dPerc = document.getElementById('xatDmLivePercentile');
    const qLive = document.getElementById('xatQadiLiveScore');
    const qUnatt = document.getElementById('xatQadiLiveUnatt');
    const qPerc = document.getElementById('xatQadiLivePercentile');
    const gLive = document.getElementById('xatGkLiveScore');
    const attText = document.getElementById('xatLiveAttemptsText');
    const unattText = document.getElementById('xatLiveUnattText');
    const penVal = document.getElementById('xatLivePenaltyVal');

    if (vLive) vLive.innerText = res.valrRaw.toFixed(2);
    if (vUnatt) vUnatt.innerText = res.sectionsBreakdown[0].unattempted;
    if (vPerc) vPerc.innerText = `~${res.valrPercentile} %ile`;
    if (dLive) dLive.innerText = res.dmRaw.toFixed(2);
    if (dUnatt) dUnatt.innerText = res.sectionsBreakdown[1].unattempted;
    if (dPerc) dPerc.innerText = `~${res.dmPercentile} %ile`;
    if (qLive) qLive.innerText = res.qadiRaw.toFixed(2);
    if (qUnatt) qUnatt.innerText = res.sectionsBreakdown[2].unattempted;
    if (qPerc) qPerc.innerText = `~${res.qadiPercentile} %ile`;
    if (gLive) gLive.innerText = `${res.gkScore}`;
    if (attText) attText.innerText = `${res.totalAttempted} / ${res.totalQuestions} Attempted`;
    if (unattText) unattText.innerText = `${res.unattempted} Unattempted`;
    if (penVal) penVal.innerText = res.unattemptedPenalty > 0 ? `−${res.unattemptedPenalty.toFixed(2)} Marks` : '0.00 Marks';

    // Keep Left Audit card in sync live before/after unlock
    const auditCorrect = document.getElementById('xatAuditCorrectCount');
    const auditWrong = document.getElementById('xatAuditWrongCount');
    const auditUnatt = document.getElementById('xatAuditUnattemptedCount');
    const auditGk = document.getElementById('xatAuditGkCount');
    const wrongPenSpan = document.getElementById('xatWrongPenaltySpan');
    const wrongCountTxt = document.getElementById('xatWrongCountText');
    const unattPenSpan = document.getElementById('xatUnattPenaltySpan');
    const extraUnattTxt = document.getElementById('xatExtraUnattCount');
    const valrScoreEl = document.getElementById('xatResValrScore');
    const dmScoreEl = document.getElementById('xatResDmScore');
    const qadiScoreEl = document.getElementById('xatResQadiScore');
    const barValr = document.getElementById('xatBarValr');
    const barDm = document.getElementById('xatBarDm');
    const barQadi = document.getElementById('xatBarQadi');

    if (auditCorrect) auditCorrect.innerText = `${res.totalCorrect}`;
    if (auditWrong) auditWrong.innerText = `${res.totalWrong}`;
    if (auditUnatt) auditUnatt.innerText = `${res.unattempted}`;
    if (auditGk) auditGk.innerText = `${res.gkScore} / ${res.gkTotalQuestions}`;
    if (wrongPenSpan) wrongPenSpan.innerText = `−${res.wrongPenalty.toFixed(2)} Marks`;
    if (wrongCountTxt) wrongCountTxt.innerText = `${res.totalWrong}`;
    if (unattPenSpan) unattPenSpan.innerText = `−${res.unattemptedPenalty.toFixed(2)} Marks`;
    if (extraUnattTxt) extraUnattTxt.innerText = `${res.penalizableUnattempted}`;
    if (valrScoreEl) valrScoreEl.innerText = `${res.valrRaw} / 26 (~${res.valrPercentile}%ile)`;
    if (dmScoreEl) dmScoreEl.innerText = `${res.dmRaw} / 22 (~${res.dmPercentile}%ile)`;
    if (qadiScoreEl) qadiScoreEl.innerText = `${res.qadiRaw} / 28 (~${res.qadiPercentile}%ile)`;
    if (barValr) barValr.style.width = `${Math.min(100, Math.max(4, (res.valrRaw / 26) * 100))}%`;
    if (barDm) barDm.style.width = `${Math.min(100, Math.max(4, (res.dmRaw / 22) * 100))}%`;
    if (barQadi) barQadi.style.width = `${Math.min(100, Math.max(4, (res.qadiRaw / 28) * 100))}%`;
  };

  [
    'xatValrCorrect', 'xatValrWrong',
    'xatDmCorrect', 'xatDmWrong',
    'xatQadiCorrect', 'xatQadiWrong',
    'xatGkCorrect', 'xatGkWrong'
  ].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
      lastXatParsedQuestions = [];
      updateXatManualLiveScores();
    });
  });

  ['xatGenderSelect', 'xatStreamSelect'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', () => {
      updateXatManualLiveScores();
      if (getSavedCalculatorLead()) {
        const res = runXatCalc();
        syncCalculatedScoreToCRM('XAT', res);
      }
    });
  });

  const syncXatInputsFromObject = (v, d, q, g) => {
    const el = id => document.getElementById(id);
    if (el('xatValrCorrect') && v) el('xatValrCorrect').value = v.correct || 0;
    if (el('xatValrWrong') && v) el('xatValrWrong').value = v.wrong || 0;
    if (el('xatDmCorrect') && d) el('xatDmCorrect').value = d.correct || 0;
    if (el('xatDmWrong') && d) el('xatDmWrong').value = d.wrong || 0;
    if (el('xatQadiCorrect') && q) el('xatQadiCorrect').value = q.correct || 0;
    if (el('xatQadiWrong') && q) el('xatQadiWrong').value = q.wrong || 0;
    if (el('xatGkCorrect') && g) el('xatGkCorrect').value = g.correct || 0;
    if (el('xatGkWrong') && g) el('xatGkWrong').value = g.wrong || 0;
    updateXatManualLiveScores();
  };

  const triggerXatPreset = (vC, vW, dC, dW, qC, qW, gC, gW) => {
    lastXatParsedQuestions = [];
    syncXatInputsFromObject(
      { correct: vC, wrong: vW },
      { correct: dC, wrong: dW },
      { correct: qC, wrong: qW },
      { correct: gC, wrong: gW }
    );
    promptCalculatorGate({
      exam: 'XAT',
      getResult: () => getXatCalculatedResult(),
      onUnlocked: (lead, res) => {
        updateXatLockState(lead);
        if (res) applyAndDisplayXatResults(res);
        else runXatCalc();
      }
    });
  };

  document.getElementById('presetXat995')?.addEventListener('click', () => triggerXatPreset(16, 5, 14, 4, 17, 4, 13, 4));
  document.getElementById('presetXat96')?.addEventListener('click', () => triggerXatPreset(13, 6, 11, 5, 14, 5, 10, 5));
  document.getElementById('presetXat93')?.addEventListener('click', () => triggerXatPreset(11, 5, 10, 4, 12, 5, 9, 5));
  document.getElementById('presetXat88')?.addEventListener('click', () => triggerXatPreset(10, 5, 9, 5, 10, 5, 8, 5));
  document.getElementById('presetXatReset')?.addEventListener('click', () => {
    lastXatParsedQuestions = [];
    syncXatInputsFromObject(
      { correct: 0, wrong: 0 },
      { correct: 0, wrong: 0 },
      { correct: 0, wrong: 0 },
      { correct: 0, wrong: 0 }
    );
    if (getSavedCalculatorLead()) runXatCalc();
  });

  // XAT Digialm URL Scanner
  const btnScanXatUrl = document.getElementById('btnScanXatUrl');
  const xatUrlInput = document.getElementById('xatUrlInput');

  const isValidXatDigialmUrl = (url = '') => {
    try {
      const parsed = new URL(url);
      return (
        parsed.hostname.includes('digialm.com') ||
        parsed.hostname.includes('xatonline.in') ||
        parsed.hostname.includes('tcsion.com')
      );
    } catch {
      return false;
    }
  };

  btnScanXatUrl?.addEventListener('click', async () => {
    clearXatScanError();
    const inputUrl = xatUrlInput?.value.trim() || '';
    if (!inputUrl || !isValidXatDigialmUrl(inputUrl)) {
      showXatScanError('Please paste a valid official XAT response sheet link from cdn.digialm.com or xatonline.in.');
      xatUrlInput?.focus();
      return;
    }

    if (btnScanXatUrl) {
      btnScanXatUrl.innerHTML = `<span>⚡ Scanning XAT Sheet...</span>`;
      btnScanXatUrl.disabled = true;
    }

    let parsedData = null;
    let scanError = '';
    try {
      const resp = await fetch('/api/scan-xat-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: inputUrl })
      });
      const json = await resp.json().catch(() => null);
      if (resp.ok && json?.success) {
        parsedData = json;
      } else {
        scanError = json?.error || `Could not fetch or parse this XAT response sheet (HTTP ${resp.status}). Try uploading the saved .html file or pasting the page source.`;
      }
    } catch {
      scanError = 'Live XAT scanner is unreachable. Please save your response sheet (Ctrl+S) and upload the .html file in the HTML tab.';
    }

    if (btnScanXatUrl) {
      btnScanXatUrl.innerHTML = `<span>Calculate XAT Score</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`;
      btnScanXatUrl.disabled = false;
    }

    if (!parsedData) {
      showXatScanError(scanError);
      return;
    }

    const computeScannedXat = () => {
      const calc = calculateXATScore({
        valr: parsedData.valr,
        dm: parsedData.dm,
        qadi: parsedData.qadi,
        gk: parsedData.gk,
        gender: document.getElementById('xatGenderSelect')?.value || 'male',
        stream: document.getElementById('xatStreamSelect')?.value || 'eng',
        questions: parsedData.questions
      });
      return {
        ...calc,
        responseSheetUrl: inputUrl,
        candidateNameFromSheet: parsedData.candidateName || '',
        rollNumberFromSheet: parsedData.rollNumber || ''
      };
    };

    promptCalculatorGate({
      exam: 'XAT',
      getResult: computeScannedXat,
      onUnlocked: (lead, gateRes) => {
        updateXatLockState(lead);
        const res = gateRes || computeScannedXat();
        syncXatInputsFromObject(parsedData.valr, parsedData.dm, parsedData.qadi, parsedData.gk);
        applyAndDisplayXatResults(res, parsedData);
      }
    });
  });

  // XAT HTML Upload & Paste Source Parser
  const btnParseXatSource = document.getElementById('btnParseXatSource');
  const xatSourceInput = document.getElementById('xatSourceInput');
  const xatHtmlFileInput = document.getElementById('xatHtmlFileInput');
  const btnUploadXatHtmlFile = document.getElementById('btnUploadXatHtmlFile');
  const xatUploadedFileName = document.getElementById('xatUploadedFileName');

  btnUploadXatHtmlFile?.addEventListener('click', () => xatHtmlFileInput?.click());
  xatHtmlFileInput?.addEventListener('change', async (e) => {
    clearXatScanError();
    const file = e.target.files?.[0];
    if (!file) return;
    if (xatUploadedFileName) xatUploadedFileName.innerText = `Selected: ${file.name}`;
    try {
      const htmlText = await file.text();
      if (xatSourceInput) xatSourceInput.value = htmlText;
      btnParseXatSource?.click();
    } catch (err) {
      showXatScanError(`Could not read uploaded HTML file: ${err.message}`);
    }
  });

  btnParseXatSource?.addEventListener('click', () => {
    clearXatScanError();
    const source = xatSourceInput?.value.trim() || '';
    if (!source) {
      showXatScanError('Please upload your saved .html file or paste the complete XAT response sheet HTML source.');
      xatSourceInput?.focus();
      return;
    }
    let parsed;
    try {
      parsed = parseXATResponseSheetHTML(source);
    } catch (err) {
      showXatScanError(err.message);
      return;
    }
    if (!parsed.totalParsedQuestions) {
      showXatScanError('No XAT questions were detected in this HTML. Make sure you copied the complete Digialm response sheet source (Ctrl+U / Cmd+U).');
      return;
    }
    if (!parsed.hasAnswerKey) {
      showXatScanError('Questions were detected, but the official XAT answer key (rightAns) is not present in this HTML yet.');
      return;
    }

    const computeSourceXat = () => calculateXATScore({
      valr: parsed.valr,
      dm: parsed.dm,
      qadi: parsed.qadi,
      gk: parsed.gk,
      gender: document.getElementById('xatGenderSelect')?.value || 'male',
      stream: document.getElementById('xatStreamSelect')?.value || 'eng',
      questions: parsed.questions
    });

    promptCalculatorGate({
      exam: 'XAT',
      getResult: computeSourceXat,
      onUnlocked: (lead, gateRes) => {
        updateXatLockState(lead);
        const res = gateRes || computeSourceXat();
        syncXatInputsFromObject(parsed.valr, parsed.dm, parsed.qadi, parsed.gk);
        applyAndDisplayXatResults(res, parsed);
      }
    });
  });

  // XAT 1-Click Bookmarklet
  document.getElementById('btnCopyXatBookmarklet')?.addEventListener('click', () => {
    const code = `javascript:(function(){try{var h=document.documentElement.outerHTML;var w=window.open('https://findmybschool.com/tools/xat-percentile-calculator');setTimeout(function(){w.postMessage({type:'FMBS_XAT_HTML',html:h},'*');},1200);}catch(e){alert('Bookmarklet error: '+e.message);}})();`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => {
        const btn = document.getElementById('btnCopyXatBookmarklet');
        if (btn) {
          const originalText = btn.innerHTML;
          btn.innerHTML = '<span>✅ Copied to Clipboard!</span>';
          setTimeout(() => { btn.innerHTML = originalText; }, 2500);
        }
      }).catch(() => prompt('Copy this 1-click XAT Bookmarklet code:', code));
    } else {
      prompt('Copy this 1-click XAT Bookmarklet code:', code);
    }
  });

  window.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'FMBS_XAT_HTML' && event.data.html) {
      if (xatSourceInput) xatSourceInput.value = event.data.html;
      switchXatMode('source');
      btnParseXatSource?.click();
    }
  });

  // XAT Tier & Question Filter Tabs
  document.querySelectorAll('.xat-tier-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.xat-tier-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeXatTierFilter = btn.getAttribute('data-xat-call-filter') || 'all';
      if (lastXatResult) renderXatCalls(lastXatResult.tierCalls, activeXatTierFilter);
    });
  });

  document.querySelectorAll('.xat-q-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.xat-q-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeXatQuestionFilter = btn.getAttribute('data-xat-q-filter') || 'all';
      renderXatQuestionAuditAccordion(lastXatParsedQuestions, activeXatQuestionFilter);
    });
  });

  document.getElementById('xatPrintScorecardBtn')?.addEventListener('click', () => window.print());
  document.getElementById('xatBtnDownloadScorecardBottom')?.addEventListener('click', () => window.print());
  document.getElementById('xatBtnScrollToPredictorCalls')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('xatCallsSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  const btnCalcXat = document.getElementById('btnCalculateXAT');
  const handleXatCalculateClick = () => {
    promptCalculatorGate({
      exam: 'XAT',
      getResult: () => getXatCalculatedResult(),
      onUnlocked: (lead, res) => {
        updateXatLockState(lead);
        if (res) applyAndDisplayXatResults(res);
        else runXatCalc();
      }
    });
  };

  if (btnCalcXat) btnCalcXat.addEventListener('click', handleXatCalculateClick);
  document.getElementById('btnUnlockScorecardXat')?.addEventListener('click', () => {
    const isUrlMode = btnXatModeUrl?.classList.contains('active');
    const isSourceMode = btnXatModeSource?.classList.contains('active');
    const urlVal = xatUrlInput?.value.trim() || '';
    const sourceVal = xatSourceInput?.value.trim() || '';

    if (isUrlMode && urlVal) {
      btnScanXatUrl?.click();
      return;
    }
    if (isSourceMode && sourceVal) {
      btnParseXatSource?.click();
      return;
    }
    handleXatCalculateClick();
  });

  // ============================================================
  // CMAT 2027 CALCULATOR & RESPONSE SHEET SCANNER
  // ============================================================
  let lastCmatResult = null;
  let lastCmatParsedQuestions = [];
  let activeCmatQuestionFilter = 'all';

  const cmatScanErrorBanner = document.getElementById('cmatScanErrorBanner');
  const showCmatScanError = (msg) => {
    if (cmatScanErrorBanner) {
      cmatScanErrorBanner.innerText = `⚠️ ${msg}`;
      cmatScanErrorBanner.style.display = 'block';
    }
  };
  const clearCmatScanError = () => {
    if (cmatScanErrorBanner) {
      cmatScanErrorBanner.innerText = '';
      cmatScanErrorBanner.style.display = 'none';
    }
  };

  const btnCmatModeUrl = document.getElementById('btnCmatModeUrl');
  const btnCmatModeSource = document.getElementById('btnCmatModeSource');
  const btnCmatModeManual = document.getElementById('btnCmatModeManual');
  const cmatContainerUrl = document.getElementById('cmatModeContainerUrl');
  const cmatContainerSource = document.getElementById('cmatModeContainerSource');
  const cmatContainerManual = document.getElementById('cmatModeContainerManual');

  const switchCmatMode = (mode) => {
    clearCmatScanError();
    [btnCmatModeUrl, btnCmatModeSource, btnCmatModeManual].forEach(b => b?.classList.remove('active'));
    [cmatContainerUrl, cmatContainerSource, cmatContainerManual].forEach(c => {
      if (c) {
        c.style.display = 'none';
        c.classList.remove('active');
      }
    });

    if (mode === 'url' && btnCmatModeUrl && cmatContainerUrl) {
      btnCmatModeUrl.classList.add('active');
      cmatContainerUrl.style.display = 'block';
      cmatContainerUrl.classList.add('active');
    } else if (mode === 'source' && btnCmatModeSource && cmatContainerSource) {
      btnCmatModeSource.classList.add('active');
      cmatContainerSource.style.display = 'block';
      cmatContainerSource.classList.add('active');
    } else if (mode === 'manual' && btnCmatModeManual && cmatContainerManual) {
      btnCmatModeManual.classList.add('active');
      cmatContainerManual.style.display = 'block';
      cmatContainerManual.classList.add('active');
    }
  };

  btnCmatModeUrl?.addEventListener('click', () => switchCmatMode('url'));
  btnCmatModeSource?.addEventListener('click', () => switchCmatMode('source'));
  btnCmatModeManual?.addEventListener('click', () => switchCmatMode('manual'));
  document.getElementById('btnCmatJumpManual')?.addEventListener('click', () => switchCmatMode('manual'));

  const CMAT_INPUT_MAP = {
    qt: { c: 'cmatQtCorrect', w: 'cmatQtWrong', liveScore: 'cmatQtLiveScore', liveUnatt: 'cmatQtLiveUnatt', resScore: 'cmatResQtScore', bar: 'cmatBarQt' },
    lr: { c: 'cmatLrCorrect', w: 'cmatLrWrong', liveScore: 'cmatLrLiveScore', liveUnatt: 'cmatLrLiveUnatt', resScore: 'cmatResLrScore', bar: 'cmatBarLr' },
    lc: { c: 'cmatLcCorrect', w: 'cmatLcWrong', liveScore: 'cmatLcLiveScore', liveUnatt: 'cmatLcLiveUnatt', resScore: 'cmatResLcScore', bar: 'cmatBarLc' },
    ga: { c: 'cmatGaCorrect', w: 'cmatGaWrong', liveScore: 'cmatGaLiveScore', liveUnatt: 'cmatGaLiveUnatt', resScore: 'cmatResGaScore', bar: 'cmatBarGa' },
    ie: { c: 'cmatIeCorrect', w: 'cmatIeWrong', liveScore: 'cmatIeLiveScore', liveUnatt: 'cmatIeLiveUnatt', resScore: 'cmatResIeScore', bar: 'cmatBarIe' }
  };

  const getCmatShiftValue = () => {
    const activePill = document.querySelector('#cmatShiftTogglePills .cmat-shift-btn.active');
    if (activePill) return activePill.getAttribute('data-cmat-shift') || 'overall';
    return document.getElementById('cmatShiftSelect')?.value || 'overall';
  };

  const setCmatShiftValue = (shift = 'overall') => {
    const normalized = ['overall', 'shift1', 'shift2'].includes(shift) ? shift : 'overall';
    const sel = document.getElementById('cmatShiftSelect');
    if (sel) sel.value = normalized;
    document.querySelectorAll('#cmatShiftTogglePills .cmat-shift-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-cmat-shift') === normalized);
    });
  };

  const getCmatCalculatedResult = () => {
    const readSec = (key) => ({
      correct: document.getElementById(CMAT_INPUT_MAP[key].c)?.value,
      wrong: document.getElementById(CMAT_INPUT_MAP[key].w)?.value
    });
    return calculateCMATScore({
      qt: readSec('qt'),
      lr: readSec('lr'),
      lc: readSec('lc'),
      ga: readSec('ga'),
      ie: readSec('ie'),
      shift: getCmatShiftValue(),
      questions: lastCmatParsedQuestions.length ? lastCmatParsedQuestions : null
    });
  };

  const renderCmatSectionBreakdownTable = (res) => {
    const tbody = document.getElementById('cmatSectionBreakdownTableBody');
    const metaSub = document.getElementById('cmatDashboardMetaSub');
    if (!tbody || !res?.breakdown) return;

    const shiftLabelMap = {
      overall: 'Overall (Unadjusted)',
      shift1: 'Shift 1 (Morning Normalization)',
      shift2: 'Shift 2 (Afternoon Normalization)'
    };
    if (metaSub) {
      metaSub.innerText = `Official NTA +4 / −1 Marking • ${shiftLabelMap[res.shift] || 'Overall'} • 100 Questions (400 Max Marks)`;
    }

    const rowsHtml = res.breakdown.map(sec => `
      <tr>
        <td><strong>${sec.label}</strong> <span class="tbl-sub-note">(${sec.fullName})</span></td>
        <td>${sec.totalQuestions}</td>
        <td>${sec.attempted}</td>
        <td class="text-green"><strong>+${sec.positiveMarks}</strong> <span class="tbl-sub-note">(${sec.correct} Qs)</span></td>
        <td class="text-coral">${sec.negativeMarks > 0 ? `−${sec.negativeMarks}` : '0'} <span class="tbl-sub-note">(${sec.wrong} Qs)</span></td>
        <td>${sec.unattempted}</td>
        <td><strong>${sec.rawScore} / ${sec.maxScore}</strong></td>
        <td><strong>${sec.accuracy}%</strong></td>
      </tr>
    `).join('');

    const totalRowHtml = `
      <tr class="breakdown-total-row">
        <td><strong>Overall CMAT 2027</strong></td>
        <td><strong>${res.totalQuestions}</strong></td>
        <td><strong>${res.totalAttempted}</strong></td>
        <td class="text-green"><strong>+${res.totalCorrect * 4}</strong> <span class="tbl-sub-note">(${res.totalCorrect} Qs)</span></td>
        <td class="text-coral"><strong>${res.totalWrong > 0 ? `−${res.totalWrong}` : '0'}</strong> <span class="tbl-sub-note">(${res.totalWrong} Qs)</span></td>
        <td><strong>${res.totalUnattempted}</strong></td>
        <td><strong>${res.totalRaw} / 400</strong></td>
        <td><strong style="color:#2563EB;">${res.overallAccuracy}%</strong></td>
      </tr>
    `;

    tbody.innerHTML = rowsHtml + totalRowHtml;
  };

  const renderCmatQuestionAuditAccordion = (questions = [], filter = 'all') => {
    const listEl = document.getElementById('cmatQuestionAuditList');
    const filterWrap = document.getElementById('cmatQuestionAuditFilters');
    if (!listEl) return;

    const counts = {
      all: questions.length,
      correct: questions.filter(q => q.outcome === 'correct').length,
      incorrect: questions.filter(q => q.outcome === 'incorrect').length,
      unattempted: questions.filter(q => q.outcome === 'unattempted').length
    };

    if (filterWrap) {
      const btnLabels = {
        all: `All (${counts.all})`,
        correct: `✓ Correct (${counts.correct})`,
        incorrect: `✕ Incorrect (${counts.incorrect})`,
        unattempted: `⚪ Unattempted (${counts.unattempted})`
      };
      filterWrap.querySelectorAll('.cmat-q-filter-btn').forEach(btn => {
        const key = btn.getAttribute('data-cmat-q-filter');
        if (btnLabels[key]) btn.innerText = btnLabels[key];
      });
    }

    if (!questions.length) {
      listEl.innerHTML = `
        <div class="q-audit-empty">
          Paste your official NTA CMAT 2027 response sheet link or upload/paste your HTML source above to inspect question-by-question answers, NTA Option IDs, and +4 / −1 marks.
        </div>
      `;
      return;
    }

    const filtered = filter === 'all' ? questions : questions.filter(q => q.outcome === filter);
    if (!filtered.length) {
      listEl.innerHTML = `<div class="q-audit-empty">No questions match the "${escapeHtmlStr(filter)}" filter.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map(q => {
      const outcomeClass = q.outcome === 'correct' ? 'is-correct' : (q.outcome === 'incorrect' ? 'is-incorrect' : 'is-unattempted');
      const marksLabel = q.marks > 0 ? `+${q.marks}` : `${q.marks}`;
      const ruleNote = q.outcome === 'correct'
        ? '+4 marks awarded for correct answer.'
        : (q.outcome === 'unattempted'
          ? '0 marks (unattempted question).'
          : '−1 mark deducted for incorrect MCQ.');

      return `
        <details class="q-audit-item ${outcomeClass}">
          <summary class="q-audit-summary">
            <div class="q-sum-left">
              <span class="q-num-pill">Q${q.index}</span>
              <span class="q-sec-pill">${escapeHtmlStr(q.section)}</span>
              <span class="q-id-text">ID: ${escapeHtmlStr(q.questionId)}</span>
            </div>
            <div class="q-sum-right">
              <span class="q-ans-mini">Your: <strong>${escapeHtmlStr(q.userAnswer)}</strong></span>
              <span class="q-ans-mini">Key: <strong>${escapeHtmlStr(q.correctAnswer)}</strong></span>
              <span class="q-marks-pill ${outcomeClass}">${marksLabel}</span>
            </div>
          </summary>
          <div class="q-audit-body">
            ${q.questionSnippet ? `<p class="q-snippet-text">${escapeHtmlStr(q.questionSnippet)}</p>` : ''}
            <div class="q-detail-meta-grid">
              <div><span>Status:</span> <strong>${escapeHtmlStr(q.status)}</strong></div>
              <div><span>Chosen Option:</span> <strong>${escapeHtmlStr(q.userAnswer)}</strong></div>
              <div><span>Official Key:</span> <strong>${escapeHtmlStr(q.correctAnswer)}</strong></div>
              <div><span>Scoring Rule:</span> <strong>${ruleNote}</strong></div>
            </div>
          </div>
        </details>
      `;
    }).join('');
  };

  const syncCmatAuditAndLivePanels = (res, candidateInfo = null) => {
    const auditCorrect = document.getElementById('cmatAuditCorrectCount');
    const auditWrong = document.getElementById('cmatAuditWrongCount');
    const auditUnatt = document.getElementById('cmatAuditUnattemptedCount');
    const auditAcc = document.getElementById('cmatAuditAccuracy');
    const penSpan = document.getElementById('cmatPenaltyScoreSpan');
    const wrongTxt = document.getElementById('cmatWrongCountText');
    const candSub = document.getElementById('cmatCandidateNameSub');

    if (auditCorrect) auditCorrect.innerText = `${res.totalCorrect}`;
    if (auditWrong) auditWrong.innerText = `${res.totalWrong}`;
    if (auditUnatt) auditUnatt.innerText = `${res.totalUnattempted}`;
    if (auditAcc) auditAcc.innerText = `${res.overallAccuracy}%`;
    if (penSpan) penSpan.innerText = res.totalWrong > 0 ? `−${res.totalWrong} Marks` : '0 Marks';
    if (wrongTxt) wrongTxt.innerText = `${res.totalWrong}`;

    for (const sec of res.breakdown) {
      const cfg = CMAT_INPUT_MAP[sec.key];
      if (!cfg) continue;
      const liveScoreEl = document.getElementById(cfg.liveScore);
      const liveUnattEl = document.getElementById(cfg.liveUnatt);
      const resScoreEl = document.getElementById(cfg.resScore);
      const barEl = document.getElementById(cfg.bar);

      if (liveScoreEl) liveScoreEl.innerText = `${sec.rawScore}`;
      if (liveUnattEl) liveUnattEl.innerText = `${sec.unattempted}`;
      if (resScoreEl) resScoreEl.innerText = `${sec.rawScore} / ${sec.maxScore}`;
      if (barEl) barEl.style.width = `${Math.min(100, Math.max(4, (Math.max(0, sec.rawScore) / sec.maxScore) * 100))}%`;
    }

    const savedStudent = getSavedCalculatorLead();
    if (candSub) {
      const displayName = candidateInfo?.candidateName || savedStudent?.name || 'CMAT Aspirant';
      candSub.innerText = `Candidate: ${displayName} • ${candidateInfo?.testDate || 'CMAT 2027'} (5 Sections × 20 Qs)`;
    }
  };

  const applyAndDisplayCmatResults = (res, candidateInfo = null, { skipConfetti = false } = {}) => {
    lastCmatResult = res;
    syncCmatAuditAndLivePanels(res, candidateInfo);

    const percEl = document.getElementById('cmatResPercentile');
    const exactPercEl = document.getElementById('cmatResExactPercentile');
    const rawEl = document.getElementById('cmatResTotalRaw');
    const accEl = document.getElementById('cmatResAccuracy');
    const attEl = document.getElementById('cmatResAttempts');
    const tierLblEl = document.getElementById('cmatTierLabel');
    const collegesEl = document.getElementById('cmatEligibleCollegesText');
    const callsBox = document.getElementById('cmatCallsListBox');

    if (percEl) percEl.innerText = res.percentileRange || `${res.estimatedPercentile} %ile`;
    if (exactPercEl) exactPercEl.innerText = `Est. ~${res.estimatedPercentile} %ile • Estimate only, not the official NTA percentile`;
    if (rawEl) rawEl.innerText = `${res.totalRaw} / 400`;
    if (accEl) accEl.innerText = `${res.overallAccuracy}%`;
    if (attEl) attEl.innerText = `${res.totalAttempted} / 100`;
    if (tierLblEl) tierLblEl.innerText = `🏛️ ${res.tierLabel}`;
    if (collegesEl) collegesEl.innerText = res.eligibleColleges;

    setCmatShiftValue(res.shift || 'overall');

    if (callsBox) {
      callsBox.innerHTML = res.collegeCalls.map(c => `
        <div class="call-badge-item">
          <div class="call-info-left">
            <span class="call-name">${c.name}</span>
            ${c.cutoff ? `<span class="call-cutoff-tag">Cutoff: ${c.cutoff}</span>` : ''}
          </div>
          <div class="call-info-right">
            ${c.badge ? `<span class="call-tier-pill">${c.badge}</span>` : ''}
            <span class="call-status confirmed">${c.status}</span>
          </div>
        </div>
      `).join('');
    }

    renderCmatSectionBreakdownTable(res);
    if (Array.isArray(candidateInfo?.questions)) {
      lastCmatParsedQuestions = candidateInfo.questions;
    } else if (Array.isArray(res.questions)) {
      lastCmatParsedQuestions = res.questions;
    }
    renderCmatQuestionAuditAccordion(lastCmatParsedQuestions, activeCmatQuestionFilter);

    if (!skipConfetti && parseFloat(res.estimatedPercentile) >= 95) {
      try {
        fireConfetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }

    return res;
  };

  const runCmatCalc = () => {
    const res = getCmatCalculatedResult();
    return applyAndDisplayCmatResults(res);
  };

  const updateCmatManualLiveScores = () => {
    const res = getCmatCalculatedResult();
    syncCmatAuditAndLivePanels(res);
  };

  const syncCmatInputsFromSections = (sections = {}, detectedShift = null) => {
    Object.keys(CMAT_INPUT_MAP).forEach(key => {
      const secData = sections[key] || {};
      const cEl = document.getElementById(CMAT_INPUT_MAP[key].c);
      const wEl = document.getElementById(CMAT_INPUT_MAP[key].w);
      if (cEl) cEl.value = secData.correct ?? 0;
      if (wEl) wEl.value = secData.wrong ?? 0;
    });
    if (detectedShift) setCmatShiftValue(detectedShift);
    updateCmatManualLiveScores();
  };

  const clampAndSetCmatField = (secKey, field, rawVal) => {
    const cfg = CMAT_INPUT_MAP[secKey];
    if (!cfg) return;
    const inputEl = document.getElementById(field === 'correct' ? cfg.c : cfg.w);
    const otherEl = document.getElementById(field === 'correct' ? cfg.w : cfg.c);
    if (!inputEl) return;

    if (rawVal === '') {
      inputEl.value = '';
      lastCmatParsedQuestions = [];
      if (getSavedCalculatorLead()) {
        applyAndDisplayCmatResults(getCmatCalculatedResult(), null, { skipConfetti: true });
      } else {
        updateCmatManualLiveScores();
      }
      return;
    }

    const parsed = parseInt(rawVal, 10);
    const val = Number.isNaN(parsed) ? 0 : Math.max(0, parsed);
    const otherVal = Math.max(0, Number(otherEl?.value || 0));
    const maxAllowed = Math.max(0, 20 - otherVal);
    inputEl.value = String(Math.min(val, maxAllowed));
    lastCmatParsedQuestions = [];
    if (getSavedCalculatorLead()) {
      applyAndDisplayCmatResults(getCmatCalculatedResult(), null, { skipConfetti: true });
    } else {
      updateCmatManualLiveScores();
    }
  };

  Object.keys(CMAT_INPUT_MAP).forEach(secKey => {
    const cfg = CMAT_INPUT_MAP[secKey];
    document.getElementById(cfg.c)?.addEventListener('input', (e) => clampAndSetCmatField(secKey, 'correct', e.target.value));
    document.getElementById(cfg.w)?.addEventListener('input', (e) => clampAndSetCmatField(secKey, 'wrong', e.target.value));
  });

  document.querySelectorAll('[data-cmat-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      const [secKey, field, deltaStr] = (btn.getAttribute('data-cmat-step') || '').split(':');
      const cfg = CMAT_INPUT_MAP[secKey];
      if (!cfg) return;
      const inputEl = document.getElementById(field === 'correct' ? cfg.c : cfg.w);
      const current = Number(inputEl?.value || 0);
      clampAndSetCmatField(secKey, field, String(Math.max(0, current + Number(deltaStr || 0))));
    });
  });

  document.getElementById('cmatShiftSelect')?.addEventListener('change', (e) => {
    setCmatShiftValue(e.target.value);
    updateCmatManualLiveScores();
    if (getSavedCalculatorLead()) {
      const res = runCmatCalc();
      syncCalculatedScoreToCRM('CMAT', res);
    }
  });

  document.querySelectorAll('#cmatShiftTogglePills .cmat-shift-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const shiftVal = btn.getAttribute('data-cmat-shift') || 'overall';
      setCmatShiftValue(shiftVal);
      if (getSavedCalculatorLead()) {
        const res = runCmatCalc();
        syncCalculatedScoreToCRM('CMAT', res);
      } else {
        updateCmatManualLiveScores();
      }
    });
  });

  const triggerCmatPreset = (sectionsObj) => {
    lastCmatParsedQuestions = [];
    syncCmatInputsFromSections(sectionsObj);
    promptCalculatorGate({
      exam: 'CMAT',
      getResult: () => getCmatCalculatedResult(),
      onUnlocked: (lead, res) => {
        updateCmatLockState(lead);
        if (res) applyAndDisplayCmatResults(res);
        else runCmatCalc();
      }
    });
  };

  document.getElementById('presetCmat999')?.addEventListener('click', () => triggerCmatPreset({
    qt: { correct: 19, wrong: 1 }, lr: { correct: 19, wrong: 1 }, lc: { correct: 18, wrong: 1 }, ga: { correct: 15, wrong: 2 }, ie: { correct: 18, wrong: 1 }
  }));
  document.getElementById('presetCmat995')?.addEventListener('click', () => triggerCmatPreset({
    qt: { correct: 17, wrong: 2 }, lr: { correct: 18, wrong: 2 }, lc: { correct: 17, wrong: 2 }, ga: { correct: 13, wrong: 3 }, ie: { correct: 16, wrong: 2 }
  }));
  document.getElementById('presetCmat990')?.addEventListener('click', () => triggerCmatPreset({
    qt: { correct: 16, wrong: 2 }, lr: { correct: 17, wrong: 2 }, lc: { correct: 16, wrong: 2 }, ga: { correct: 11, wrong: 4 }, ie: { correct: 15, wrong: 2 }
  }));
  document.getElementById('presetCmat900')?.addEventListener('click', () => triggerCmatPreset({
    qt: { correct: 13, wrong: 4 }, lr: { correct: 14, wrong: 3 }, lc: { correct: 13, wrong: 4 }, ga: { correct: 9, wrong: 5 }, ie: { correct: 12, wrong: 4 }
  }));
  document.getElementById('presetCmatReset')?.addEventListener('click', () => {
    lastCmatParsedQuestions = [];
    syncCmatInputsFromSections({
      qt: { correct: 0, wrong: 0 }, lr: { correct: 0, wrong: 0 }, lc: { correct: 0, wrong: 0 }, ga: { correct: 0, wrong: 0 }, ie: { correct: 0, wrong: 0 }
    }, 'overall');
    if (getSavedCalculatorLead()) runCmatCalc();
  });

  // CMAT Clipboard Paste & Enter key submit
  const cmatUrlInput = document.getElementById('cmatUrlInput');
  cmatUrlInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      document.getElementById('btnScanCmatUrl')?.click();
    }
  });
  document.getElementById('btnPasteCmatUrl')?.addEventListener('click', async () => {
    clearCmatScanError();
    if (!navigator.clipboard?.readText) {
      showCmatScanError("Clipboard paste isn't supported here — long-press or Ctrl+V inside the box.");
      cmatUrlInput?.focus();
      return;
    }
    try {
      const clipText = await navigator.clipboard.readText();
      if (!clipText.trim()) {
        showCmatScanError('Your clipboard looks empty. Copy your CMAT response sheet link first.');
        return;
      }
      if (cmatUrlInput) cmatUrlInput.value = clipText.trim();
    } catch {
      showCmatScanError('Clipboard permission was blocked — tap the box and paste directly.');
      cmatUrlInput?.focus();
    }
  });

  // CMAT NTA URL Scanner
  const btnScanCmatUrl = document.getElementById('btnScanCmatUrl');
  const isValidCmatUrl = (urlStr = '') => {
    try {
      const u = new URL(urlStr);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return false;
      const host = u.hostname.toLowerCase();
      return ['nta.ac.in', 'nta.nic.in', 'ntaonline.in', 'digialm.com', 'tcsion.com']
        .some(d => host === d || host.endsWith('.' + d));
    } catch {
      return false;
    }
  };

  btnScanCmatUrl?.addEventListener('click', async () => {
    clearCmatScanError();
    const inputUrl = cmatUrlInput?.value.trim() || '';
    if (!inputUrl) {
      showCmatScanError('Please paste your CMAT 2027 response sheet URL first.');
      cmatUrlInput?.focus();
      return;
    }
    if (!isValidCmatUrl(inputUrl)) {
      showCmatScanError('Only official NTA CMAT response sheet links from nta.ac.in, cmat.nta.nic.in, ntaonline.in, or digialm.com are supported.');
      cmatUrlInput?.focus();
      return;
    }

    if (btnScanCmatUrl) {
      btnScanCmatUrl.innerHTML = '<span>⚡ Checking CMAT Sheet...</span>';
      btnScanCmatUrl.disabled = true;
    }

    let parsedData = null;
    let scanError = '';
    let suggestFallback = false;
    try {
      const resp = await fetch('/api/scan-cmat-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: inputUrl })
      });
      const json = await resp.json().catch(() => null);
      if (resp.ok && json?.success) {
        parsedData = json;
      } else {
        scanError = json?.error || `Could not fetch your NTA response sheet directly (HTTP ${resp.status}). Try "Paste HTML Source" below.`;
        suggestFallback = Boolean(json?.suggestHtmlFallback);
      }
    } catch {
      scanError = 'Unable to connect right now. Try "Paste HTML Source" or enter marks manually.';
      suggestFallback = true;
    }

    if (btnScanCmatUrl) {
      btnScanCmatUrl.innerHTML = '<span>Check My Score</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>';
      btnScanCmatUrl.disabled = false;
    }

    if (!parsedData) {
      if (suggestFallback) switchCmatMode('source');
      showCmatScanError(scanError);
      return;
    }

    const computeScannedCmat = () => {
      const calc = calculateCMATScore({
        qt: parsedData.qt,
        lr: parsedData.lr,
        lc: parsedData.lc,
        ga: parsedData.ga,
        ie: parsedData.ie,
        shift: parsedData.detectedShift || getCmatShiftValue(),
        questions: parsedData.questions
      });
      return {
        ...calc,
        responseSheetUrl: inputUrl,
        candidateNameFromSheet: parsedData.candidateName || '',
        rollNumberFromSheet: parsedData.rollNumber || ''
      };
    };

    promptCalculatorGate({
      exam: 'CMAT',
      getResult: computeScannedCmat,
      onUnlocked: (lead, gateRes) => {
        updateCmatLockState(lead);
        const res = gateRes || computeScannedCmat();
        syncCmatInputsFromSections(parsedData.sections || parsedData, parsedData.detectedShift);
        applyAndDisplayCmatResults(res, parsedData);
      }
    });
  });

  // CMAT HTML Upload & Paste Source Parser
  const btnParseCmatSource = document.getElementById('btnParseCmatSource');
  const cmatSourceInput = document.getElementById('cmatSourceInput');
  const cmatHtmlFileInput = document.getElementById('cmatHtmlFileInput');
  const btnUploadCmatHtmlFile = document.getElementById('btnUploadCmatHtmlFile');
  const cmatUploadedFileName = document.getElementById('cmatUploadedFileName');

  btnUploadCmatHtmlFile?.addEventListener('click', () => cmatHtmlFileInput?.click());
  cmatHtmlFileInput?.addEventListener('change', async (e) => {
    clearCmatScanError();
    const file = e.target.files?.[0];
    if (!file) return;
    if (cmatUploadedFileName) cmatUploadedFileName.innerText = `Selected: ${file.name}`;
    try {
      const htmlText = await file.text();
      if (cmatSourceInput) cmatSourceInput.value = htmlText;
      btnParseCmatSource?.click();
    } catch (err) {
      showCmatScanError(`Could not read uploaded HTML file: ${err.message}`);
    }
  });

  btnParseCmatSource?.addEventListener('click', async () => {
    clearCmatScanError();
    const source = cmatSourceInput?.value.trim() || '';
    if (!source) {
      showCmatScanError('Please paste the HTML source of your CMAT response sheet first.');
      cmatSourceInput?.focus();
      return;
    }

    let parsed = null;
    let parseErrMsg = '';
    try {
      parsed = parseCMATResponseSheetHTML(source);
    } catch (err) {
      parseErrMsg = err.message;
    }

    if (!parsed || !parsed.totalParsedQuestions || !parsed.hasAnswerKey) {
      // Try server fallback in case of unusual format
      try {
        const resp = await fetch('/api/scan-cmat-response', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ html: source })
        });
        const json = await resp.json().catch(() => null);
        if (resp.ok && json?.success) {
          parsed = json;
        } else {
          showCmatScanError(json?.error || parseErrMsg || "This response sheet doesn't include the official NTA answer key yet. You can enter your marks manually.");
          return;
        }
      } catch {
        showCmatScanError(parseErrMsg || "Could not find CMAT question data in that HTML. Please check that you copied the complete page source.");
        return;
      }
    }

    const computeSourceCmat = () => calculateCMATScore({
      qt: parsed.qt,
      lr: parsed.lr,
      lc: parsed.lc,
      ga: parsed.ga,
      ie: parsed.ie,
      shift: parsed.detectedShift || getCmatShiftValue(),
      questions: parsed.questions
    });

    promptCalculatorGate({
      exam: 'CMAT',
      getResult: computeSourceCmat,
      onUnlocked: (lead, gateRes) => {
        updateCmatLockState(lead);
        const res = gateRes || computeSourceCmat();
        syncCmatInputsFromSections(parsed.sections || parsed, parsed.detectedShift);
        applyAndDisplayCmatResults(res, parsed);
      }
    });
  });

  // CMAT Question Audit Filter Tabs & Print
  document.querySelectorAll('.cmat-q-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cmat-q-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCmatQuestionFilter = btn.getAttribute('data-cmat-q-filter') || 'all';
      renderCmatQuestionAuditAccordion(lastCmatParsedQuestions, activeCmatQuestionFilter);
    });
  });

  document.getElementById('cmatPrintScorecardBtn')?.addEventListener('click', () => window.print());
  document.getElementById('cmatBtnDownloadScorecardBottom')?.addEventListener('click', () => window.print());

  const btnCalcCmat = document.getElementById('btnCalculateCMAT');
  const handleCmatCalculateClick = () => {
    promptCalculatorGate({
      exam: 'CMAT',
      getResult: () => getCmatCalculatedResult(),
      onUnlocked: (lead, res) => {
        updateCmatLockState(lead);
        if (res) applyAndDisplayCmatResults(res);
        else runCmatCalc();
      }
    });
  };

  if (btnCalcCmat) btnCalcCmat.addEventListener('click', handleCmatCalculateClick);
  document.getElementById('btnUnlockScorecardCmat')?.addEventListener('click', () => {
    const isUrlMode = btnCmatModeUrl?.classList.contains('active');
    const isSourceMode = btnCmatModeSource?.classList.contains('active');
    const urlVal = cmatUrlInput?.value.trim() || '';
    const sourceVal = cmatSourceInput?.value.trim() || '';

    if (isUrlMode && urlVal) {
      btnScanCmatUrl?.click();
      return;
    }
    if (isSourceMode && sourceVal) {
      btnParseCmatSource?.click();
      return;
    }
    handleCmatCalculateClick();
  });

  // ============================================================
  // SNAP CALCULATOR
  // ============================================================
  const btnCalcSnap = document.getElementById('btnCalculateSNAP');
  const runSnapCalc = (skipConfetti = false) => {
    const english = { correct: document.getElementById('snapEngCorrect')?.value, wrong: document.getElementById('snapEngWrong')?.value };
    const lr = { correct: document.getElementById('snapLrCorrect')?.value, wrong: document.getElementById('snapLrWrong')?.value };
    const qa = { correct: document.getElementById('snapQaCorrect')?.value, wrong: document.getElementById('snapQaWrong')?.value };

    const res = calculateSNAPScore({ english, lr, qa });

    const percEl = document.getElementById('snapResPercentile');
    const rawEl = document.getElementById('snapResTotal');
    const callsBox = document.getElementById('snapCallsListBox');

    if (percEl) percEl.innerText = `${res.estimatedPercentile} %ile`;
    if (rawEl) rawEl.innerText = `${res.totalRaw}`;

    if (callsBox) {
      callsBox.innerHTML = res.collegeCalls.map(c => `
        <div class="call-badge-item">
          <span class="call-status confirmed">${c.status}</span>
          <span class="call-name">${c.name}</span>
        </div>
      `).join('');
    }

    if (!skipConfetti && parseFloat(res.estimatedPercentile) >= 95) {
      try {
        fireConfetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }

    return res;
  };

  if (btnCalcSnap) btnCalcSnap.addEventListener('click', () => runSnapCalc(false));

  // ============================================================
  // NMAT CALCULATOR
  // ============================================================
  const btnCalcNmat = document.getElementById('btnCalculateNMAT');
  const runNmatCalc = (skipConfetti = false) => {
    const language = document.getElementById('nmatLangScore')?.value;
    const quant = document.getElementById('nmatQuantScore')?.value;
    const logic = document.getElementById('nmatLrScore')?.value;

    const res = calculateNMATScore({ language, quant, logic });

    const percEl = document.getElementById('nmatResPercentile');
    const rawEl = document.getElementById('nmatResTotal');
    const callsBox = document.getElementById('nmatCallsListBox');

    if (percEl) percEl.innerText = `${res.estimatedPercentile} %ile`;
    if (rawEl) rawEl.innerText = `${res.totalScore}`;

    if (callsBox) {
      callsBox.innerHTML = res.collegeCalls.map(c => `
        <div class="call-badge-item">
          <span class="call-status confirmed">${c.status}</span>
          <span class="call-name">${c.name}</span>
        </div>
      `).join('');
    }

    if (!skipConfetti && parseFloat(res.estimatedPercentile) >= 95) {
      try {
        fireConfetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }

    return res;
  };

  if (btnCalcNmat) btnCalcNmat.addEventListener('click', () => runNmatCalc(false));

  // ============================================================
  // INITIAL LOAD STATE (Locks scorecards if lead not yet provided)
  // ============================================================
  updateManualLiveScores();
  updateXatManualLiveScores();
  updateCmatManualLiveScores();
  const isUnlockedCat = updateCatLockState();
  const isUnlockedXat = updateXatLockState();
  const isUnlockedCmat = updateCmatLockState();

  if (isUnlockedCat) {
    runCatCalc();
  }
  if (isUnlockedXat) {
    runXatCalc();
  }
  if (isUnlockedCmat) {
    runCmatCalc();
  }
}
