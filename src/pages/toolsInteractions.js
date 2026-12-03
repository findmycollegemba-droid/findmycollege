import { calculateCATScore, calculateXATScore, calculateCMATScore, calculateSNAPScore, calculateNMATScore, calculateGoalPlan, parseResponseSheetHTML, getSampleResponseSheet } from '../utils/calculators.js';
import { promptCalculatorGate, getSavedCalculatorLead, openCalculatorGate } from '../components/calculatorGateModal.js';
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
          badge: '🎯 Official XLRI Negative Marking & Unattempt Penalty Engine',
          title: 'XAT 2027 Score Calculator & XLRI Percentile Predictor',
          subtitle: 'Calculate your raw and scaled XAT score with official -0.25 negative marking and -0.10 unattempted penalty. Estimate XLRI BM, HRM, and top XAMI institute shortlist percentiles.'
        },
        cmat: {
          badge: '⚡ CMAT 400-Mark Score & Percentile Normalization System',
          title: 'CMAT 2026 Score Calculator & JBIMS Cutoff Predictor',
          subtitle: 'Calculate your score across QA, LR, Language, General Awareness, and Innovation. Predict JBIMS MMS, SIMSREE, GIM Goa, and K J Somaiya percentile cutoffs.'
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
    });
  });

  // Current active tier filter for predicted college calls
  let activeTierFilter = 'all';
  let lastCatResult = null;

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

    if (percEl) percEl.innerText = `${res.estimatedPercentile} %ile`;
    if (rawEl) rawEl.innerText = `${res.totalRaw}`;
    if (scaleEl) scaleEl.innerText = `${res.scaledScore}`;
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

    // Render Calls
    renderCalls(res.tierCalls, activeTierFilter);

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
    const aspirantBar = document.getElementById('catAspirantBar');
    const aspirantName = document.getElementById('catAspirantName');
    const aspirantLoc = document.getElementById('catAspirantLocation');

    if (student) {
      if (teaser) teaser.style.display = 'none';
      if (unlocked) unlocked.style.display = 'block';
      if (aspirantBar) aspirantBar.style.display = 'flex';
      if (aspirantName) aspirantName.innerText = student.name;
      if (aspirantLoc) aspirantLoc.innerText = `📍 ${student.location}`;
      return true;
    } else {
      if (teaser) teaser.style.display = 'block';
      if (unlocked) unlocked.style.display = 'none';
      if (aspirantBar) aspirantBar.style.display = 'none';
      return false;
    }
  };

  const updateXatLockState = (lead = null) => {
    const student = lead || getSavedCalculatorLead();
    const teaser = document.getElementById('xatLockedTeaser');
    const unlocked = document.getElementById('xatUnlockedResults');
    const aspirantBar = document.getElementById('xatAspirantBar');
    const aspirantName = document.getElementById('xatAspirantName');
    const aspirantLoc = document.getElementById('xatAspirantLocation');

    if (student) {
      if (teaser) teaser.style.display = 'none';
      if (unlocked) unlocked.style.display = 'block';
      if (aspirantBar) aspirantBar.style.display = 'flex';
      if (aspirantName) aspirantName.innerText = student.name;
      if (aspirantLoc) aspirantLoc.innerText = `📍 ${student.location}`;
      return true;
    } else {
      if (teaser) teaser.style.display = 'block';
      if (unlocked) unlocked.style.display = 'none';
      if (aspirantBar) aspirantBar.style.display = 'none';
      return false;
    }
  };

  const updateCmatLockState = (lead = null) => {
    const student = lead || getSavedCalculatorLead();
    const teaser = document.getElementById('cmatLockedTeaser');
    const unlocked = document.getElementById('cmatUnlockedResults');
    const aspirantBar = document.getElementById('cmatAspirantBar');
    const aspirantName = document.getElementById('cmatAspirantName');
    const aspirantLoc = document.getElementById('cmatAspirantLocation');

    if (student) {
      if (teaser) teaser.style.display = 'none';
      if (unlocked) unlocked.style.display = 'block';
      if (aspirantBar) aspirantBar.style.display = 'flex';
      if (aspirantName) aspirantName.innerText = student.name;
      if (aspirantLoc) aspirantLoc.innerText = `📍 ${student.location}`;
      return true;
    } else {
      if (teaser) teaser.style.display = 'block';
      if (unlocked) unlocked.style.display = 'none';
      if (aspirantBar) aspirantBar.style.display = 'none';
      return false;
    }
  };

  // Change / Edit Details button handlers
  document.getElementById('btnChangeStudentCat')?.addEventListener('click', () => openCalculatorGate('CAT'));
  document.getElementById('btnChangeStudentXat')?.addEventListener('click', () => openCalculatorGate('XAT'));
  document.getElementById('btnChangeStudentCmat')?.addEventListener('click', () => openCalculatorGate('CMAT'));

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

  const executeUrlScan = async (slotNum = '1', studentLead = null, isSample = false) => {
    clearScanError();
    const student = studentLead || getSavedCalculatorLead();
    const candidateName = student ? student.name : 'Rahul Sharma';
    const inputUrl = catUrlInput?.value.trim() || '';

    if (btnScanUrl) {
      btnScanUrl.innerHTML = `<span>⚡ Analyzing 68 Questions...</span>`;
      btnScanUrl.disabled = true;
    }

    let parsedData = null;
    let scanError = '';

    if (isSample) {
      parsedData = getSampleResponseSheet(slotNum, candidateName);
    } else if (!inputUrl || !isValidDigialmUrl(inputUrl)) {
      scanError = 'Please enter a valid official response sheet link from cdn.digialm.com or iimcat.ac.in (or click a Sample Demo button below).';
    } else {
      try {
        const resp = await fetch('/api/scan-cat-response', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: inputUrl })
        });
        const json = await resp.json().catch(() => null);
        if (resp.ok && json?.success) {
          parsedData = json;
        } else {
          scanError = json?.error || `Could not fetch or parse this response sheet (HTTP ${resp.status}). Try using the HTML Source tab (Ctrl+U / Cmd+U) or the 1-Click Bookmarklet.`;
        }
      } catch (err) {
        console.warn('Backend response sheet scan proxy offline or unreachable:', err);
        scanError = 'Live response sheet scanner is unavailable offline. Please copy the page source (Ctrl+U / Cmd+U) and paste it into the HTML Source tab.';
      }
    }

    if (btnScanUrl) {
      btnScanUrl.innerHTML = `<span>Scan Response Sheet</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`;
      btnScanUrl.disabled = false;
    }

    if (!parsedData) {
      showScanError(scanError || 'Failed to scan response sheet.');
      return;
    }

    const res = calculateCATScore({
      slot: parsedData.slot || slotNum,
      category: document.getElementById('catCategorySelect')?.value || 'GEN',
      varc: parsedData.varc,
      dilr: parsedData.dilr,
      qa: parsedData.qa,
      profile: getProfileData()
    });

    if (parsedData.unknownTitaCount > 0) {
      showScanError(`Note: ${parsedData.unknownTitaCount} TITA question(s) did not contain an answer key in the HTML and were evaluated with 0 marks.`);
    }

    updateCatLockState(student);
    applyAndDisplayCatResults(res, parsedData);
    syncInputsFromObject(parsedData.varc, parsedData.dilr, parsedData.qa);
  };

  const getCatUrlScanResult = (slotNum = '1') => {
    const student = getSavedCalculatorLead();
    const sampleData = getSampleResponseSheet(slotNum, student?.name || 'Rahul Sharma');
    return calculateCATScore({
      slot: sampleData.slot,
      category: document.getElementById('catCategorySelect')?.value || 'GEN',
      varc: sampleData.varc,
      dilr: sampleData.dilr,
      qa: sampleData.qa,
      profile: getProfileData()
    });
  };

  btnScanUrl?.addEventListener('click', () => {
    clearScanError();
    const val = catUrlInput?.value.trim() || '';
    if (!val || !isValidDigialmUrl(val)) {
      showScanError('Please paste your official cdn.digialm.com / iimcat.ac.in response sheet URL, or click one of the Sample Demo buttons below.');
      catUrlInput?.focus();
      return;
    }
    promptCalculatorGate({
      exam: 'CAT',
      getResult: () => getCatUrlScanResult('1'),
      onUnlocked: (lead) => {
        updateCatLockState(lead);
        executeUrlScan('1', lead, false);
      }
    });
  });

  document.getElementById('btnLoadSampleUrl')?.addEventListener('click', () => {
    clearScanError();
    if (catUrlInput) {
      catUrlInput.value = 'https://cdn.digialm.com//per/g01/pub/756/touchstone/AssessmentQPHTMLMode1//CAT2026_Slot1/CandidateResponseSheet.html';
    }
    promptCalculatorGate({
      exam: 'CAT',
      getResult: () => getCatUrlScanResult('1'),
      onUnlocked: (lead) => {
        updateCatLockState(lead);
        executeUrlScan('1', lead, true);
      }
    });
  });

  document.getElementById('btnLoadSampleSlot2')?.addEventListener('click', () => {
    clearScanError();
    if (catUrlInput) {
      catUrlInput.value = 'https://cdn.digialm.com//per/g01/pub/756/touchstone/AssessmentQPHTMLMode1//CAT2026_Slot2/CandidateResponseSheet.html';
    }
    promptCalculatorGate({
      exam: 'CAT',
      getResult: () => getCatUrlScanResult('2'),
      onUnlocked: (lead) => {
        updateCatLockState(lead);
        executeUrlScan('2', lead, true);
      }
    });
  });

  // HTML Source Parse Handler
  const btnParseSource = document.getElementById('btnParseSource');
  const catSourceInput = document.getElementById('catSourceInput');

  const getCatSourceResult = () => {
    const source = catSourceInput?.value || '';
    const parsed = parseResponseSheetHTML(source);
    return calculateCATScore({
      slot: parsed.slot || '1',
      category: document.getElementById('catCategorySelect')?.value || 'GEN',
      varc: parsed.varc,
      dilr: parsed.dilr,
      qa: parsed.qa,
      profile: getProfileData()
    });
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
      showScanError('Please paste the complete HTML source of your Digialm response sheet, or click "Load Demo HTML Source".');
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

  document.getElementById('btnLoadSampleSource')?.addEventListener('click', () => {
    clearScanError();
    if (catSourceInput) {
      catSourceInput.value = `<!DOCTYPE html><html><body>
<table class="menu-tbl">
  <tr><td>Candidate Name</td><td>Pooja Verma</td></tr>
  <tr><td>Roll Number</td><td>CAT26029841</td></tr>
  <tr><td>Test Date</td><td>29/11/2026</td></tr>
  <tr><td>Test Time</td><td>12:30 PM - 2:30 PM</td></tr>
</table>
<div class="section-cntnr">
  <div class="section-lbl"><span>Section : VARC</span></div>
  <div class="question-pnl">
    <table class="questionRowTbl"><tr><td class="rightAns">2. Correct Option 2</td></tr></table>
    <table class="menu-tbl"><tr><td>Question Type :</td><td>MCQ</td></tr><tr><td>Question ID :</td><td>101</td></tr><tr><td>Status :</td><td>Answered</td></tr><tr><td>Chosen Option :</td><td>2</td></tr></table>
  </div>
  <div class="question-pnl">
    <table class="questionRowTbl"><tr><td class="rightAns">1. Correct Option 1</td></tr></table>
    <table class="menu-tbl"><tr><td>Question Type :</td><td>MCQ</td></tr><tr><td>Question ID :</td><td>102</td></tr><tr><td>Status :</td><td>Answered</td></tr><tr><td>Chosen Option :</td><td>3</td></tr></table>
  </div>
  <div class="question-pnl">
    <table class="questionRowTbl"><tr><td>Possible Answer :</td><td>3412</td></tr></table>
    <table class="menu-tbl"><tr><td>Question Type :</td><td>SA</td></tr><tr><td>Question ID :</td><td>103</td></tr><tr><td>Status :</td><td>Answered</td></tr><tr><td>Given Answer :</td><td>3412</td></tr></table>
  </div>
</div>
<div class="section-cntnr">
  <div class="section-lbl"><span>Section : DILR</span></div>
  <div class="question-pnl">
    <table class="questionRowTbl"><tr><td class="rightAns">4. Correct Option 4</td></tr></table>
    <table class="menu-tbl"><tr><td>Question Type :</td><td>MCQ</td></tr><tr><td>Question ID :</td><td>201</td></tr><tr><td>Status :</td><td>Answered</td></tr><tr><td>Chosen Option :</td><td>4</td></tr></table>
  </div>
  <div class="question-pnl">
    <table class="questionRowTbl"><tr><td class="rightAns">2. Correct Option 2</td></tr></table>
    <table class="menu-tbl"><tr><td>Question Type :</td><td>MCQ</td></tr><tr><td>Question ID :</td><td>202</td></tr><tr><td>Status :</td><td>Not Answered</td></tr><tr><td>Chosen Option :</td><td>--</td></tr></table>
  </div>
</div>
<div class="section-cntnr">
  <div class="section-lbl"><span>Section : QA</span></div>
  <div class="question-pnl">
    <table class="questionRowTbl"><tr><td>Possible Answer :</td><td>42</td></tr></table>
    <table class="menu-tbl"><tr><td>Question Type :</td><td>SA</td></tr><tr><td>Question ID :</td><td>301</td></tr><tr><td>Status :</td><td>Answered</td></tr><tr><td>Given Answer :</td><td>42</td></tr></table>
  </div>
</div>
</body></html>`;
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
    document.getElementById(id)?.addEventListener('input', updateManualLiveScores);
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

    return calculateCATScore({ slot, category, varc, dilr, qa, profile: getProfileData() });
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
  document.getElementById('btnUnlockScorecardCat')?.addEventListener('click', handleCatCalculateClick);

  document.getElementById('catSlotSelect')?.addEventListener('change', () => {
    updateManualLiveScores();
    if (getSavedCalculatorLead()) runCatCalc();
  });
  document.getElementById('catCategorySelect')?.addEventListener('change', () => {
    if (getSavedCalculatorLead()) runCatCalc();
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
      executeSourceParse();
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

  // Print Scorecard
  document.getElementById('printScorecardBtn')?.addEventListener('click', () => window.print());

  // ============================================================
  // XAT CALCULATOR
  // ============================================================
  const btnCalcXat = document.getElementById('btnCalculateXAT');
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

    return calculateXATScore({ valr, dm, qadi });
  };

  const runXatCalc = () => {
    const res = getXatCalculatedResult();

    const percEl = document.getElementById('xatResPercentile');
    const rawEl = document.getElementById('xatResTotalRaw');
    const penEl = document.getElementById('xatResUnattemptedPenalty');
    const unCountEl = document.getElementById('xatResUnattemptedCount');
    const attEl = document.getElementById('xatResAttempted');
    const bmStatus = document.getElementById('xlriBmStatus');
    const hrmStatus = document.getElementById('xlriHrmStatus');
    const callsBox = document.getElementById('xatCallsListBox');

    if (percEl) percEl.innerText = `${res.estimatedPercentile} %ile`;
    if (rawEl) rawEl.innerText = `${res.totalRaw}`;
    if (penEl) penEl.innerText = `-${res.unattemptedPenalty}`;
    if (unCountEl) unCountEl.innerText = `${res.unattempted} Qs`;
    if (attEl) attEl.innerText = `${76 - res.unattempted} / 76`;

    if (bmStatus) {
      bmStatus.className = `xlri-check-row ${res.xlriBmEligible ? 'eligible' : 'not-eligible'}`;
      bmStatus.innerHTML = `
        <span class="xlri-check-icon">${res.xlriBmEligible ? '✅' : '⚠️'}</span>
        <div>
          <strong>XLRI Jamshedpur BM (Business Management)</strong>
          <div class="xlri-sub-stat">${res.xlriBmEligible ? 'Sectional & Overall Cutoffs Cleared!' : 'Below estimated cutoff (Needs ~35+ Marks, 96%ile)'}</div>
        </div>
      `;
    }

    if (hrmStatus) {
      hrmStatus.className = `xlri-check-row ${res.xlriHrmEligible ? 'eligible' : 'not-eligible'}`;
      hrmStatus.innerHTML = `
        <span class="xlri-check-icon">${res.xlriHrmEligible ? '✅' : '⚠️'}</span>
        <div>
          <strong>XLRI Jamshedpur HRM (Human Resources)</strong>
          <div class="xlri-sub-stat">${res.xlriHrmEligible ? 'Sectional & Overall Cutoffs Cleared!' : 'Below estimated cutoff (Needs ~33+ Marks, 94%ile)'}</div>
        </div>
      `;
    }

    if (callsBox) {
      callsBox.innerHTML = res.collegeCalls.map(c => `
        <div class="call-badge-item">
          <span class="call-status confirmed">${c.status}</span>
          <span class="call-name">${c.name}</span>
        </div>
      `).join('');
    }

    if (parseFloat(res.estimatedPercentile) >= 95) {
      try {
        fireConfetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }

    return res;
  };

  const handleXatCalculateClick = () => {
    promptCalculatorGate({
      exam: 'XAT',
      getResult: () => getXatCalculatedResult(),
      onUnlocked: (lead) => {
        updateXatLockState(lead);
        runXatCalc();
      }
    });
  };

  if (btnCalcXat) btnCalcXat.addEventListener('click', handleXatCalculateClick);
  document.getElementById('btnUnlockScorecardXat')?.addEventListener('click', handleXatCalculateClick);

  // ============================================================
  // CMAT CALCULATOR
  // ============================================================
  const btnCalcCmat = document.getElementById('btnCalculateCMAT');
  const getCmatCalculatedResult = () => {
    const quant = { correct: document.getElementById('cmatQuantCorrect')?.value, wrong: document.getElementById('cmatQuantWrong')?.value };
    const lr = { correct: document.getElementById('cmatLrCorrect')?.value, wrong: document.getElementById('cmatLrWrong')?.value };
    const lang = { correct: document.getElementById('cmatLangCorrect')?.value, wrong: document.getElementById('cmatLangWrong')?.value };
    const gk = { correct: document.getElementById('cmatGkCorrect')?.value, wrong: document.getElementById('cmatGkWrong')?.value };
    const innov = { correct: document.getElementById('cmatInnovCorrect')?.value, wrong: document.getElementById('cmatInnovWrong')?.value };

    return calculateCMATScore({ quant, lr, lang, gk, innov });
  };

  const runCmatCalc = () => {
    const res = getCmatCalculatedResult();

    const percEl = document.getElementById('cmatResPercentile');
    const rawEl = document.getElementById('cmatResTotalRaw');
    const quantEl = document.getElementById('cmatResQuant');
    const lrEl = document.getElementById('cmatResLr');
    const innovEl = document.getElementById('cmatResInnov');
    const callsBox = document.getElementById('cmatCallsListBox');

    if (percEl) percEl.innerText = `${res.estimatedPercentile} %ile`;
    if (rawEl) rawEl.innerText = `${res.totalRaw} / 400`;
    if (quantEl) quantEl.innerText = `${res.quantScore} / 80`;
    if (lrEl) lrEl.innerText = `${res.lrScore} / 80`;
    if (innovEl) innovEl.innerText = `${res.innovScore} / 80`;

    if (callsBox) {
      callsBox.innerHTML = res.collegeCalls.map(c => `
        <div class="call-badge-item">
          <span class="call-status confirmed">${c.status}</span>
          <span class="call-name">${c.name}</span>
        </div>
      `).join('');
    }

    if (parseFloat(res.estimatedPercentile) >= 95) {
      try {
        fireConfetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }

    return res;
  };

  const handleCmatCalculateClick = () => {
    promptCalculatorGate({
      exam: 'CMAT',
      getResult: () => getCmatCalculatedResult(),
      onUnlocked: (lead) => {
        updateCmatLockState(lead);
        runCmatCalc();
      }
    });
  };

  if (btnCalcCmat) btnCalcCmat.addEventListener('click', handleCmatCalculateClick);
  document.getElementById('btnUnlockScorecardCmat')?.addEventListener('click', handleCmatCalculateClick);

  // ============================================================
  // SNAP CALCULATOR
  // ============================================================
  const btnCalcSnap = document.getElementById('btnCalculateSNAP');
  const runSnapCalc = () => {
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

    if (parseFloat(res.estimatedPercentile) >= 95) {
      try {
        fireConfetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }

    return res;
  };

  if (btnCalcSnap) btnCalcSnap.addEventListener('click', runSnapCalc);

  // ============================================================
  // NMAT CALCULATOR
  // ============================================================
  const btnCalcNmat = document.getElementById('btnCalculateNMAT');
  const runNmatCalc = () => {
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

    if (parseFloat(res.estimatedPercentile) >= 95) {
      try {
        fireConfetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }

    return res;
  };

  if (btnCalcNmat) btnCalcNmat.addEventListener('click', runNmatCalc);

  // ============================================================
  // INITIAL LOAD STATE (Locks scorecards if lead not yet provided)
  // ============================================================
  updateManualLiveScores();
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
