import { calculateCATScore, calculateXATScore, calculateCMATScore, calculateSNAPScore, calculateNMATScore, calculateGoalPlan } from '../utils/calculators.js';

export function renderToolsPage(activeSub = 'cat') {
  const currentSub = ['cat', 'xat', 'cmat', 'snap', 'nmat'].includes(activeSub) ? activeSub : 'cat';

  const TOOL_HEADINGS = {
    cat: {
      badge: '⚡ CAT 2026 Score Calculator, Response Sheet Scanner & Slot Normalization Engine',
      title: 'CAT Score Calculator 2026: Response Sheet, Percentile & College Predictor',
      subtitle: 'Calculate your CAT 2026 raw score from your official candidate response sheet link (cdn.digialm.com) or sectional attempts. Get your estimated percentile through slot normalization (+3/-1 marking across 68 questions / 204 marks) and forecast interview calls for 21 IIMs and 50+ premier B-schools.'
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

  const activeToolHeading = TOOL_HEADINGS[currentSub] || TOOL_HEADINGS.cat;

  return `
    <div class="page-tools">
      <!-- Tools Hero -->
      <section class="tools-hero">
        <div class="section-container">
          <div class="hero-badge-pill">
            <span class="pulse-indicator"></span>
            <span class="badge-text">${activeToolHeading.badge}</span>
          </div>
          <h1 class="page-title">${activeToolHeading.title}</h1>
          <p class="page-subtitle">${activeToolHeading.subtitle}</p>

          <!-- Exam Tools Tab Bar -->
          <div class="tools-tab-bar">
            <button class="tool-tab-btn ${currentSub === 'cat' ? 'active' : ''}" data-tool-tab="cat">
              <span class="tab-emoji">📊</span> CAT Calculator
            </button>
            <button class="tool-tab-btn ${currentSub === 'xat' ? 'active' : ''}" data-tool-tab="xat">
              <span class="tab-emoji">🎯</span> XAT 2027 Calculator
            </button>
            <button class="tool-tab-btn ${currentSub === 'cmat' ? 'active' : ''}" data-tool-tab="cmat">
              <span class="tab-emoji">⚡</span> CMAT 2027 Calculator
            </button>
            <button class="tool-tab-btn ${currentSub === 'snap' ? 'active' : ''}" data-tool-tab="snap">
              <span class="tab-emoji">⚡</span> SNAP 2026 Calculator
            </button>
            <button class="tool-tab-btn ${currentSub === 'nmat' ? 'active' : ''}" data-tool-tab="nmat">
              <span class="tab-emoji">🎯</span> NMAT Score Predictor
            </button>
          </div>
        </div>
      </section>

      <div class="section-container tool-body-container">
        <!-- TAB 1: CAT CALCULATOR & SCANNER -->
        <div class="tool-panel ${currentSub === 'cat' ? 'active' : ''}" id="panel-cat-calc">
          
          <!-- Mode Selector Toolbar -->
          <div class="cat-mode-selector-card">
            <div class="mode-header-flex">
              <div class="mode-title-wrap">
                <span class="mode-num-badge">1</span>
                <div>
                  <h3 class="mode-main-title">Select Calculation Mode</h3>
                  <p class="mode-sub-title">Choose automated response sheet scanning, manual attempts, or goal simulation</p>
                </div>
              </div>

              <div class="cat-mode-pills">
                <button type="button" class="mode-pill-btn active" id="btnModeUrl">
                  <span>⚡ Digialm URL</span>
                </button>
                <button type="button" class="mode-pill-btn" id="btnModeSource">
                  <span>📄 Upload / Paste HTML</span>
                </button>
                <button type="button" class="mode-pill-btn" id="btnModeManual">
                  <span>✏️ Manual Marks</span>
                </button>
                <button type="button" class="mode-pill-btn goal-pill" id="btnModeGoal">
                  <span>🎯 %ile Goal Planner</span>
                </button>
              </div>
            </div>

            <!-- MODE 1 CONTAINER: DIGIALM URL SCANNER -->
            <div class="cat-mode-content active" id="modeContainerUrl">
              <div class="scanner-input-wrap">
                <label for="catUrlInput" class="scanner-input-label">
                  Paste Candidate Response Sheet Link (hosted on <code>cdn.digialm.com</code> or <code>iimcat.ac.in</code>)
                </label>
                <div class="scanner-input-group">
                  <div class="url-prefix-icon">🔗</div>
                  <input 
                    type="url" 
                    id="catUrlInput" 
                    placeholder="Paste your official Digialm response sheet link (e.g. https://cdn.digialm.com/...)" 
                    class="scanner-text-input" 
                  />
                  <button type="button" id="btnScanUrl" class="btn-gradient-pill scanner-action-btn">
                    <span>Scan Response Sheet</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                  </button>
                </div>

                <div class="scanner-quick-helpers">
                  <a href="https://iimcat.ac.in" target="_blank" rel="noopener noreferrer" class="quick-sample-btn" style="text-decoration: none;">
                    <span>🔗 Open Official iimcat.ac.in Login ↗</span>
                  </a>
                  <span class="helper-hint">Instant 68-question analysis directly from your official response sheet</span>
                </div>

                <!-- URL Guide Callout -->
                <div class="scanner-guide-callout">
                  <div class="callout-icon">💡</div>
                  <div class="callout-content">
                    <strong>How to get your response sheet link:</strong>
                    Login to <a href="https://iimcat.ac.in" target="_blank" rel="noopener">iimcat.ac.in</a> using your Registration ID & Password → Click on "Candidate Response" → Copy the link address of your response sheet or open it and copy the URL from your address bar.
                  </div>
                </div>

                <!-- 1-Click Bookmarklet Tool -->
                <div class="bookmarklet-banner">
                  <div class="bm-content">
                    <span class="bm-icon">🚀</span>
                    <div>
                      <strong>1-Click Response Sheet Bookmarklet:</strong> While viewing your official response sheet on <code>cdn.digialm.com</code> or <code>iimcat.ac.in</code>, run this bookmarklet to calculate your score in 1 second!
                    </div>
                  </div>
                  <button type="button" class="btn-copy-bm" id="btnCopyBookmarklet">
                    <span>📋 Copy 1-Click Bookmarklet</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Inline Scanner Error Banner (shown if URL/HTML fails validation or lacks answer key) -->
            <div id="catScanErrorBanner" style="display: none; margin-top: 12px; padding: 12px 16px; border-radius: 10px; background: #FEF2F2; border: 1px solid #FECACA; color: #B91C1C; font-size: 0.9rem; font-weight: 500;"></div>

            <!-- MODE 2 CONTAINER: HTML FILE UPLOAD / SOURCE SCANNER -->
            <div class="cat-mode-content" id="modeContainerSource" style="display:none;">
              <div class="scanner-input-wrap">
                <div class="html-upload-dropbar">
                  <input type="file" id="catHtmlFileInput" accept=".html,.htm,text/html" hidden />
                  <button type="button" id="btnUploadHtmlFile" class="btn-upload-html">
                    <span>📁 Upload Saved Response Sheet (.html)</span>
                  </button>
                  <span class="helper-hint" id="catUploadedFileName">Or paste the raw HTML source code below (Ctrl+U / Cmd+U)</span>
                </div>
                <label for="catSourceInput" class="scanner-input-label">
                  Paste Complete Response Sheet HTML Source (Press <kbd>Ctrl+U</kbd> or <kbd>Cmd+U</kbd> on your Response Sheet page, select all, copy &amp; paste)
                </label>
                <textarea 
                  id="catSourceInput" 
                  rows="5" 
                  placeholder="<!DOCTYPE html><html>... Paste raw page source here ...</html>" 
                  class="scanner-textarea-input"
                ></textarea>

                <div class="scanner-quick-helpers">
                  <button type="button" id="btnParseSource" class="btn-gradient-pill scanner-action-btn">
                    <span>Parse HTML &amp; Calculate Score</span>
                  </button>
                  <span class="helper-hint">100% private — parsed directly inside your browser</span>
                </div>
              </div>
            </div>

            <!-- MODE 3 CONTAINER: MANUAL MARKS INPUTS -->
            <div class="cat-mode-content" id="modeContainerManual" style="display:none;">
              <div class="manual-controls-bar">
                <div class="control-dropdown-group">
                  <div class="ctrl-item">
                    <label>Exam Slot:</label>
                    <select id="catSlotSelect" class="styled-select-mini">
                      <option value="1">Slot 1 (Morning 8:30 AM)</option>
                      <option value="2">Slot 2 (Afternoon 12:30 PM)</option>
                      <option value="3">Slot 3 (Evening 4:30 PM)</option>
                    </select>
                  </div>

                  <div class="ctrl-item">
                    <label>Category:</label>
                    <select id="catCategorySelect" class="styled-select-mini">
                      <option value="GEN">General / Open (GEN)</option>
                      <option value="EWS">General - EWS</option>
                      <option value="NC-OBC">NC-OBC</option>
                      <option value="SC">Scheduled Caste (SC)</option>
                      <option value="ST">Scheduled Tribe (ST)</option>
                      <option value="PWD">PwD (Persons with Disability)</option>
                    </select>
                  </div>
                </div>

                <!-- Presets Row -->
                <div class="presets-row">
                  <span class="preset-lbl">Quick Presets:</span>
                  <button type="button" class="preset-chip" id="presetCat99">99.5%ile (High)</button>
                  <button type="button" class="preset-chip" id="presetCat95">95.0%ile (Balanced)</button>
                  <button type="button" class="preset-chip" id="presetCat90">90.0%ile (Tier 2)</button>
                  <button type="button" class="preset-chip" id="presetCat80">80.0%ile (Safe)</button>
                  <button type="button" class="preset-chip text-coral" id="presetCatReset">Reset</button>
                </div>
              </div>

              <!-- 3 Section Inputs Grid -->
              <div class="manual-sections-grid">
                <!-- Section 1: VARC -->
                <div class="calc-section-box">
                  <div class="sec-box-header">
                    <div class="sec-title-flex">
                      <span class="sec-tag blue">Section 1 • VARC</span>
                      <h4 class="sec-title">Verbal Ability & Reading Comprehension</h4>
                    </div>
                    <span class="sec-meta-badge">24 Qs (18–19 MCQ + 5–6 TITA) • 72 Marks</span>
                  </div>
                  <div class="inputs-row-4">
                    <div class="form-field">
                      <label>Correct MCQ (+3)</label>
                      <input type="number" id="catVarcCorrectMcq" min="0" max="24" value="12" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label>Wrong MCQ (-1)</label>
                      <input type="number" id="catVarcWrongMcq" min="0" max="24" value="4" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label>Correct TITA (+3)</label>
                      <input type="number" id="catVarcCorrectTita" min="0" max="10" value="2" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label>Wrong TITA (0)</label>
                      <input type="number" id="catVarcWrongTita" min="0" max="10" value="1" class="score-input" />
                    </div>
                  </div>
                  <div class="sec-live-metric-row">
                    <span class="metric-live-label">VARC Raw Score: <strong id="varcLiveScore">38</strong> / 72</span>
                    <span class="metric-live-sub" id="varcLivePercentile">~98.75 %ile</span>
                  </div>
                </div>

                <!-- Section 2: DILR -->
                <div class="calc-section-box">
                  <div class="sec-box-header">
                    <div class="sec-title-flex">
                      <span class="sec-tag yellow">Section 2 • DILR</span>
                      <h4 class="sec-title">Data Interpretation & Logical Reasoning</h4>
                    </div>
                    <span class="sec-meta-badge">22 Qs (16–17 MCQ + 5–6 TITA) • 66 Marks</span>
                  </div>
                  <div class="inputs-row-4">
                    <div class="form-field">
                      <label>Correct MCQ (+3)</label>
                      <input type="number" id="catDilrCorrectMcq" min="0" max="22" value="8" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label>Wrong MCQ (-1)</label>
                      <input type="number" id="catDilrWrongMcq" min="0" max="22" value="2" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label>Correct TITA (+3)</label>
                      <input type="number" id="catDilrCorrectTita" min="0" max="10" value="1" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label>Wrong TITA (0)</label>
                      <input type="number" id="catDilrWrongTita" min="0" max="10" value="1" class="score-input" />
                    </div>
                  </div>
                  <div class="sec-live-metric-row">
                    <span class="metric-live-label">DILR Raw Score: <strong id="dilrLiveScore">25</strong> / 66</span>
                    <span class="metric-live-sub" id="dilrLivePercentile">~97.25 %ile</span>
                  </div>
                </div>

                <!-- Section 3: QA -->
                <div class="calc-section-box">
                  <div class="sec-box-header">
                    <div class="sec-title-flex">
                      <span class="sec-tag green">Section 3 • QA</span>
                      <h4 class="sec-title">Quantitative Aptitude</h4>
                    </div>
                    <span class="sec-meta-badge">22 Qs (16–17 MCQ + 5–6 TITA) • 66 Marks</span>
                  </div>
                  <div class="inputs-row-4">
                    <div class="form-field">
                      <label>Correct MCQ (+3)</label>
                      <input type="number" id="catQaCorrectMcq" min="0" max="22" value="9" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label>Wrong MCQ (-1)</label>
                      <input type="number" id="catQaWrongMcq" min="0" max="22" value="2" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label>Correct TITA (+3)</label>
                      <input type="number" id="catQaCorrectTita" min="0" max="10" value="2" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label>Wrong TITA (0)</label>
                      <input type="number" id="catQaWrongTita" min="0" max="10" value="1" class="score-input" />
                    </div>
                  </div>
                  <div class="sec-live-metric-row">
                    <span class="metric-live-label">QA Raw Score: <strong id="qaLiveScore">31</strong> / 66</span>
                    <span class="metric-live-sub" id="qaLivePercentile">~99.00 %ile</span>
                  </div>
                </div>
              </div>

              <button class="btn-gradient-pill full-width-btn" id="btnCalculateCAT">
                <span>Calculate CAT Score & B-School Calls</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>

            <!-- MODE 4 CONTAINER: PERCENTILE GOAL PLANNER -->
            <div class="cat-mode-content" id="modeContainerGoal" style="display:none;">
              <div class="goal-planner-card">
                <div class="goal-planner-header">
                  <div>
                    <h4>🎯 Set Your Dream CAT 2026 Percentile Target</h4>
                    <p>The planner reverse-calculates your exact marks, attempts & sectional distribution targets</p>
                  </div>

                  <div class="goal-chips-group">
                    <button type="button" class="goal-chip-btn" data-goal="99.9">99.9%ile</button>
                    <button type="button" class="goal-chip-btn active" data-goal="99.0">99.0%ile</button>
                    <button type="button" class="goal-chip-btn" data-goal="95.0">95.0%ile</button>
                    <button type="button" class="goal-chip-btn" data-goal="90.0">90.0%ile</button>
                    <button type="button" class="goal-chip-btn" data-goal="80.0">80.0%ile</button>
                  </div>
                </div>

                <!-- Goal Blueprint Results -->
                <div class="goal-blueprint-grid" id="goalBlueprintGrid">
                  <!-- Dynamically rendered by JS -->
                </div>
              </div>
            </div>

          </div>

          <!-- Academic Profile & Diversity Composite Evaluator -->
          <div class="cat-profile-evaluator-card">
            <div class="profile-eval-header">
              <div class="pe-title-wrap">
                <span class="pe-icon">🎓</span>
                <div>
                  <h4 class="pe-title">Academic Profile &amp; Diversity Evaluator (IIM Composite Score)</h4>
                  <p class="pe-sub">Top IIMs allocate 40-50% weightage to 10th/12th/Graduation marks, non-engineering stream, and gender diversity.</p>
                </div>
              </div>
              <span class="profile-strength-badge" id="profileStrengthBadge">Profile: Standard</span>
            </div>
            <div class="profile-inputs-grid">
              <div class="pe-field">
                <label for="catTenthInput">Class 10th Marks (%)</label>
                <input type="number" id="catTenthInput" min="50" max="100" value="88" class="pe-input" />
              </div>
              <div class="pe-field">
                <label for="catTwelfthInput">Class 12th Marks (%)</label>
                <input type="number" id="catTwelfthInput" min="50" max="100" value="86" class="pe-input" />
              </div>
              <div class="pe-field">
                <label for="catGradInput">Graduation Score (%)</label>
                <input type="number" id="catGradInput" min="50" max="100" value="78" class="pe-input" />
              </div>
              <div class="pe-field">
                <label for="catStreamSelect">Graduation Discipline</label>
                <select id="catStreamSelect" class="pe-select">
                  <option value="eng">Engineering (B.Tech / B.E.)</option>
                  <option value="non-eng">Non-Engineering (Arts, Commerce, Science, BBA)</option>
                </select>
              </div>
              <div class="pe-field">
                <label for="catGenderSelect">Gender Diversity</label>
                <select id="catGenderSelect" class="pe-select">
                  <option value="male">Male</option>
                  <option value="female">Female (+2 to +5 Pts)</option>
                  <option value="transgender">Transgender (+5 Pts)</option>
                </select>
              </div>
              <div class="pe-field">
                <label for="catWorkExSelect">Work Experience</label>
                <select id="catWorkExSelect" class="pe-select">
                  <option value="0">Fresher (0 - 11 Months)</option>
                  <option value="18">12 - 23 Months</option>
                  <option value="30" selected>24 - 36 Months (Maximum Points)</option>
                  <option value="40">36+ Months</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Live Scorecard & B-School Calls Section -->
          <div class="calculator-layout" style="margin-top: 24px;">
            <!-- Left Info Card: Summary of Response / Attempts -->
            <div class="calc-form-card" id="scanSummaryCard">
              <div class="calc-header-flex">
                <div>
                  <h3 class="calc-card-title">Attempt Analysis & Marking Audit</h3>
                  <p class="calc-card-sub" id="candidateNameSub">Candidate: Demo Aspirant • CAT 2026</p>
                </div>
                <span class="badge-tag green" id="scanStatusBadge">Audited Response</span>
              </div>

              <!-- Question Distribution Stats -->
              <div class="question-audit-grid">
                <div class="audit-stat-item">
                  <span class="audit-icon text-green">✓</span>
                  <div>
                    <strong class="audit-num text-green" id="auditCorrectCount">34</strong>
                    <span class="audit-label">Correct (+3 Marks)</span>
                  </div>
                </div>

                <div class="audit-stat-item">
                  <span class="audit-icon text-coral">✕</span>
                  <div>
                    <strong class="audit-num text-coral" id="auditWrongCount">8</strong>
                    <span class="audit-label">Wrong MCQ (−1 Penalty)</span>
                  </div>
                </div>

                <div class="audit-stat-item">
                  <span class="audit-icon text-yellow">✎</span>
                  <div>
                    <strong class="audit-num text-yellow" id="auditTitaCount">5</strong>
                    <span class="audit-label">Correct TITA (0 Neg)</span>
                  </div>
                </div>

                <div class="audit-stat-item">
                  <span class="audit-icon text-muted">⚪</span>
                  <div>
                    <strong class="audit-num text-muted" id="auditUnattemptedCount">19</strong>
                    <span class="audit-label">Unattempted (0 Mark)</span>
                  </div>
                </div>
              </div>

              <!-- Sectional Performance Bars -->
              <h4 class="breakdown-title" style="margin-top: 24px;">Sectional Score & Percentile Breakdown</h4>
              <div class="section-bars-list">
                <div class="sec-bar-item">
                  <div class="sec-bar-header">
                    <span>VARC (Verbal Ability)</span>
                    <strong id="catResVarcScore">38 Marks (~97.5%ile)</strong>
                  </div>
                  <div class="bar-progress-track">
                    <div class="bar-progress-fill fill-blue" id="catBarVarc" style="width: 53%;"></div>
                  </div>
                </div>

                <div class="sec-bar-item">
                  <div class="sec-bar-header">
                    <span>DILR (Logical Reasoning)</span>
                    <strong id="catResDilrScore">25 Marks (~98.0%ile)</strong>
                  </div>
                  <div class="bar-progress-track">
                    <div class="bar-progress-fill fill-yellow" id="catBarDilr" style="width: 42%;"></div>
                  </div>
                </div>

                <div class="sec-bar-item">
                  <div class="sec-bar-header">
                    <span>QA (Quantitative Aptitude)</span>
                    <strong id="catResQaScore">31 Marks (~98.0%ile)</strong>
                  </div>
                  <div class="bar-progress-track">
                    <div class="bar-progress-fill fill-green" id="catBarQa" style="width: 47%;"></div>
                  </div>
                </div>
              </div>

              <!-- Penalty Callout -->
              <div class="negative-penalty-callout">
                <span class="penalty-icon">⚠️</span>
                <span>Negative Marking Deductions: <strong class="text-coral" id="penaltyScoreSpan">-8 Marks</strong> lost to incorrect MCQ guesses.</span>
              </div>
            </div>

            <!-- Right Results Dashboard -->
            <!-- Right Results Dashboard -->
            <div class="calc-results-card" id="catResultsCard">
              <!-- Aspirant Bar (Visible when unlocked) -->
              <div class="calc-aspirant-header-bar" id="catAspirantBar" style="display: none;">
                <span>Candidate: <strong id="catAspirantName">Aspirant</strong> • <span id="catAspirantLocation">📍 Location</span></span>
                <button type="button" class="btn-change-candidate-text" id="btnChangeStudentCat">Edit Details</button>
              </div>

              <!-- Locked Teaser State (Shown when student details not yet submitted) -->
              <div class="locked-gate-teaser" id="catLockedTeaser">
                <div class="locked-icon-shield">🔒</div>
                <div class="results-header" style="justify-content: center; margin-bottom: 8px;">
                  <span class="badge-tag">Normalized Scorecard</span>
                </div>
                <div class="big-percentile locked-blur">98.50 %ile</div>
                <div class="percentile-label" style="margin-bottom: 12px;">Projected All-India Percentile</div>
                <p class="locked-teaser-desc">
                  Your sectional attempts and slot normalization are ready. Enter your details to calculate and reveal your verified scaled score, All-India percentile, and 50+ matching IIM & PGDM calls.
                </p>
                <button type="button" class="btn-gradient-pill full-width-btn" id="btnUnlockScorecardCat">
                  <span>Enter Details to Unlock Scorecard 🚀</span>
                </button>
                <div class="locked-teaser-perks">
                  <span>✓ Official +3/-1/0 Marking</span>
                  <span>✓ Slot 1/2/3 Normalization</span>
                  <span>✓ 100% Free</span>
                </div>
              </div>

              <!-- Unlocked Scorecard Body (Shown once details submitted) -->
              <div id="catUnlockedResults" style="display: none;">
                <div class="results-header">
                  <span class="badge-tag">Normalized Projection</span>
                  <h3 class="results-title">Projected Scorecard 2026</h3>
                </div>

                <div class="hero-score-badge">
                  <div class="big-percentile" id="catResPercentile">98.50 %ile</div>
                  <div class="percentile-label">Projected All-India Percentile</div>
                </div>

                <div class="score-summary-grid">
                  <div class="summary-metric">
                    <div class="s-val text-blue" id="catResTotalRaw">94 / 204</div>
                    <div class="s-lbl">Overall Raw Score</div>
                  </div>
                  <div class="summary-metric">
                    <div class="s-val text-green" id="catResScaled">90.31</div>
                    <div class="s-lbl" id="catResScaledLbl">Expected Scaled Score</div>
                  </div>
                  <div class="summary-metric">
                    <div class="s-val text-yellow" id="catResAccuracy">82.5%</div>
                    <div class="s-lbl">Accuracy % (<span id="catResAttempts">47 / 68</span>)</div>
                  </div>
                  <div class="summary-metric">
                    <div class="s-val text-coral" id="catResOverallPercMini">99.26 %ile</div>
                    <div class="s-lbl">Estimated Percentile</div>
                  </div>
                </div>

                <!-- Predicted Calls & Tiers -->
                <h4 class="breakdown-title" id="catCallsSection" style="margin-top: 20px;">Eligible B-School Shortlists (2027-29 Admission Session)</h4>
                
                <div class="calls-tier-tabs">
                  <button type="button" class="tier-tab-btn active" data-call-filter="all">All Calls</button>
                  <button type="button" class="tier-tab-btn" data-call-filter="safe">🛡️ Safe (High)</button>
                  <button type="button" class="tier-tab-btn" data-call-filter="moderate">🎯 Moderate (Target)</button>
                  <button type="button" class="tier-tab-btn" data-call-filter="ambitious">🚀 Ambitious (Dream)</button>
                  <button type="button" class="tier-tab-btn" data-call-filter="tier1">Tier 1</button>
                  <button type="button" class="tier-tab-btn" data-call-filter="tier2">Tier 2</button>
                </div>

                <div class="calls-list-box" id="catCallsListBox">
                  <!-- Dynamically populated -->
                </div>

                <div class="result-actions-row">
                  <button type="button" class="btn-gradient-pill" id="printScorecardBtn" style="padding: 10px 18px; font-size: 0.85rem;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect width="12" height="8" x="6" y="14"></rect></svg>
                    <span>Download Scorecard PDF</span>
                  </button>
                  <a href="/colleges" class="btn-action-outline">
                    <span>Check Eligible IIMs &amp; Top B-Schools (College Predictor) →</span>
                  </a>
                  <a href="/contact" class="btn-action-outline ai-outline">
                    <span>Get Free Admission Counseling</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Detailed Light-Themed Breakdown Dashboard (Revealed when unlocked) -->
          <div id="catDetailedDashboard" class="cat-detailed-dashboard" style="display: none;">
            <!-- Section-Wise Breakdown Table -->
            <div class="dashboard-card-light" id="catSectionBreakdownWrap">
              <div class="dashboard-card-head">
                <div>
                  <h3 class="dashboard-card-title">Section-Wise Score, Normalization &amp; Cutoff Audit</h3>
                  <p class="dashboard-card-sub" id="catDashboardMetaSub">Official +3 / −1 / 0 Marking • Configurable Slot Normalization Applied</p>
                </div>
                <div class="cutoff-clearance-strip" id="catSectionalCutoffStrip">
                  <!-- Dynamically populated 75/80/85%ile clearance badges -->
                </div>
              </div>

              <div class="edu-table-responsive">
                <table class="cat-breakdown-table">
                  <thead>
                    <tr>
                      <th>Section</th>
                      <th>Total Questions</th>
                      <th>Attempted</th>
                      <th>Correct</th>
                      <th>Incorrect (MCQ vs TITA)</th>
                      <th>Positive Marks</th>
                      <th>Negative Marks</th>
                      <th>Net Raw Score</th>
                      <th>Expected Percentile</th>
                    </tr>
                  </thead>
                  <tbody id="catSectionBreakdownTableBody">
                    <!-- Dynamically populated -->
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Question-by-Question Audit Accordion -->
            <div class="dashboard-card-light" id="catQuestionAuditWrap">
              <div class="dashboard-card-head">
                <div>
                  <h3 class="dashboard-card-title">Question-by-Question Audit Accordion</h3>
                  <p class="dashboard-card-sub">Review your chosen options / TITA answers against official keys to spot negative-mark traps</p>
                </div>
                <div class="q-audit-filters" id="catQuestionAuditFilters">
                  <button type="button" class="q-filter-btn active" data-q-filter="all">All</button>
                  <button type="button" class="q-filter-btn" data-q-filter="correct">✓ Correct</button>
                  <button type="button" class="q-filter-btn" data-q-filter="incorrect">✕ Incorrect</button>
                  <button type="button" class="q-filter-btn" data-q-filter="unattempted">⚪ Unattempted</button>
                </div>
              </div>

              <div id="catQuestionAuditList" class="q-audit-accordion-list">
                <!-- Dynamically populated -->
              </div>

              <div class="dashboard-bottom-cta-bar">
                <button type="button" class="btn-gradient-pill" id="btnDownloadScorecardBottom">
                  <span>📄 Download Scorecard PDF</span>
                </button>
                <a href="#catCallsSection" class="btn-action-outline" id="btnScrollToPredictorCalls">
                  <span>🏛️ Check Eligible IIMs &amp; Top B-Schools (College Predictor) →</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Comprehensive Reference & Educational Section -->
          <div class="cat-educational-hub">
            
            <!-- Featured Answer Engine (AEO / GEO) Position-Zero Snippet Box -->
            <div class="cat-snippet-box">
              <div class="cat-snippet-badge">⚡ Direct Answer / Position-Zero Summary</div>
              <h3 style="margin: 0 0 8px 0; font-size: 1.25rem; font-weight: 800; color: #0F172A;">What is a CAT College Predictor?</h3>
              <p class="cat-snippet-definition">
                A <strong>CAT College Predictor</strong> is an AI-driven educational tool designed to calculate an aspirant's scaled score and estimated All-India percentile from their CAT raw marks or official response sheet URL (hosted on <code>cdn.digialm.com</code>). It applies statistical slot normalization across Slots 1, 2, and 3, and compares the projected percentile with verified category-wise cutoffs to forecast interview calls from 21 IIMs, FMS Delhi, SPJIMR Mumbai, and over 50 premier PGDM institutions.
              </p>
              <div class="cat-quick-facts-grid">
                <div class="cat-quick-fact-item">
                  <span>🎯</span>
                  <div><strong>Marking Scheme:</strong> +3 Correct, -1 Wrong MCQ, 0 TITA</div>
                </div>
                <div class="cat-quick-fact-item">
                  <span>⚖️</span>
                  <div><strong>Slot Normalization:</strong> Equipercentile equating across 3 slots</div>
                </div>
                <div class="cat-quick-fact-item">
                  <span>🏛️</span>
                  <div><strong>Institutions Covered:</strong> 21 IIMs + 50+ Premier MBA/PGDM</div>
                </div>
                <div class="cat-quick-fact-item">
                  <span>🔒</span>
                  <div><strong>Accuracy &amp; Transparency:</strong> 100% Free, Human-Audited Data</div>
                </div>
              </div>
            </div>

            <!-- GUIDE 1: OFFICIAL TIMELINE & OBJECTION PROCESS -->
            <article class="edu-card-block" id="answer-key-timeline">
              <div class="edu-block-header">
                <div class="edu-icon-badge">📅</div>
                <div>
                  <h3>Official CAT 2026 Answer Key &amp; Response Sheet Schedule</h3>
                  <p>Verified timeline for answer key release, objection window, final answer key, and result declaration</p>
                </div>
              </div>
              <div class="edu-table-responsive">
                <table class="cat-timeline-table">
                  <thead>
                    <tr>
                      <th>Milestone Event</th>
                      <th>Official Date / Anticipated Window</th>
                      <th>Candidate Actions &amp; Significance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>CAT 2026 Examination</strong></td>
                      <td>Sunday, November 29, 2026</td>
                      <td>Conducted nationwide across Slot 1 (8:30 AM), Slot 2 (12:30 PM), and Slot 3 (4:30 PM).</td>
                    </tr>
                    <tr>
                      <td><strong>Provisional Answer Key &amp; Response Sheet</strong></td>
                      <td>First Week of December 2026 (10:00 AM)</td>
                      <td>Candidate response sheets hosted on <code>cdn.digialm.com</code> via <a href="https://iimcat.ac.in" target="_blank" rel="noopener" class="cat-table-link">iimcat.ac.in</a> login.</td>
                    </tr>
                    <tr>
                      <td><strong>Objection Management Window</strong></td>
                      <td>3 to 4 Days Post-Release</td>
                      <td>Challenge incorrect answers with documentary evidence. Fee: ₹1,200 per questioned challenge (refunded if upheld).</td>
                    </tr>
                    <tr>
                      <td><strong>Final Official CAT Answer Key</strong></td>
                      <td>Third Week of December 2026</td>
                      <td>Final answer key compiled after subject expert review; no further disputes entertained.</td>
                    </tr>
                    <tr>
                      <td><strong>CAT 2026 Official Result &amp; Scorecard</strong></td>
                      <td>Late December 2026 / Early January 2027</td>
                      <td>Official scaled scores and All-India percentiles declared. Valid for 2026-28 admissions across all IIMs.</td>
                    </tr>
                    <tr>
                      <td><strong>IIM Shortlists &amp; WAT-PI Interview Calls</strong></td>
                      <td>January – February 2027</td>
                      <td>Individual IIMs and CAP release interview shortlists based on Composite Scores.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </article>

            <!-- GUIDE 2: HOW TO CHECK RESPONSE SHEET -->
            <article class="edu-card-block" id="response-sheet-guide">
              <div class="edu-block-header">
                <div class="edu-icon-badge">📋</div>
                <div>
                  <h3>CAT 2026 Response Sheet Check: How to View &amp; Calculate Score</h3>
                  <p>Step-by-step procedure to retrieve your official candidate URL from cdn.digialm.com</p>
                </div>
              </div>

              <div class="edu-steps-grid">
                <div class="edu-step-card">
                  <span class="step-num">Step 1</span>
                  <h4>Login to Official Portal</h4>
                  <p>Visit <strong>iimcat.ac.in</strong> and log in with your CAT Registration User ID and Password.</p>
                </div>
                <div class="edu-step-card">
                  <span class="step-num">Step 2</span>
                  <h4>Click "Candidate Response"</h4>
                  <p>Navigate to the "Candidate Response" tab on the dashboard to access the response sheet link.</p>
                </div>
                <div class="edu-step-card">
                  <span class="step-num">Step 3</span>
                  <h4>Copy Digialm URL / Source</h4>
                  <p>Copy the URL hosted on <code>cdn.digialm.com</code> or press <kbd>Ctrl+U</kbd> to view and copy the raw HTML source code.</p>
                </div>
                <div class="edu-step-card">
                  <span class="step-num">Step 4</span>
                  <h4>Scan &amp; Predict Calls</h4>
                  <p>Paste into the FindMyBSchool Calculator above for instant sectional audits, slot scaling, and call forecasts.</p>
                </div>
              </div>
            </article>

            <!-- GUIDE 2: MARKS VS PERCENTILE TABLE -->
            <article class="edu-card-block">
              <div class="edu-block-header">
                <div class="edu-icon-badge">📊</div>
                <div>
                  <h3>CAT 2026 Marks vs Percentile Target Breakdown (204 Max Marks)</h3>
                  <p>Verified historical benchmarks across 68-question CAT administrations (~2.9 Lakh candidates)</p>
                </div>
              </div>

              <div class="edu-table-responsive">
                <table class="shiksha-data-table edu-benchmark-table">
                  <thead>
                    <tr>
                      <th>Target Percentile</th>
                      <th>Overall Scaled Marks (204M)</th>
                      <th>VARC Target (72M)</th>
                      <th>DILR Target (66M)</th>
                      <th>QA Target (66M)</th>
                      <th>Top Eligible Institutions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong style="color: #6B2CF5;">99.9+ %ile</strong></td>
                      <td><strong>111+ Marks</strong></td>
                      <td>46+ Marks</td>
                      <td>36+ Marks</td>
                      <td>38+ Marks</td>
                      <td><a href="/colleges/iim-ahmedabad" class="cat-table-link">IIM Ahmedabad</a>, <a href="/colleges/iim-bangalore" class="cat-table-link">IIM Bangalore</a>, <a href="/colleges/iim-calcutta" class="cat-table-link">IIM Calcutta</a>, <a href="/colleges/fms-delhi" class="cat-table-link">FMS Delhi</a></td>
                    </tr>
                    <tr>
                      <td><strong style="color: #6B2CF5;">99.5+ %ile</strong></td>
                      <td><strong>95 – 110 Marks</strong></td>
                      <td>42+ Marks</td>
                      <td>32+ Marks</td>
                      <td>34+ Marks</td>
                      <td><a href="/colleges/iim-lucknow" class="cat-table-link">IIM Lucknow</a>, <a href="/colleges/iim-kozhikode" class="cat-table-link">IIM Kozhikode</a>, <a href="/colleges/spjimr-mumbai" class="cat-table-link">SPJIMR Mumbai</a></td>
                    </tr>
                    <tr>
                      <td><strong style="color: #6B2CF5;">99.0+ %ile</strong></td>
                      <td><strong>85 – 94 Marks</strong></td>
                      <td>38+ Marks</td>
                      <td>29+ Marks</td>
                      <td>30+ Marks</td>
                      <td><a href="/colleges/iim-indore" class="cat-table-link">IIM Indore</a>, <a href="/colleges/mdi-gurgaon" class="cat-table-link">MDI Gurgaon</a>, <a href="/colleges/iit-bombay-sjmsom" class="cat-table-link">SJMSOM IIT Bombay</a></td>
                    </tr>
                    <tr>
                      <td><strong>98.0+ %ile</strong></td>
                      <td>77 – 84 Marks</td>
                      <td>34+ Marks</td>
                      <td>25+ Marks</td>
                      <td>26+ Marks</td>
                      <td><a href="/colleges/iift-delhi" class="cat-table-link">IIFT Delhi</a>, <a href="/colleges/iim-shillong" class="cat-table-link">IIM Shillong</a>, <a href="/colleges/iim-udaipur" class="cat-table-link">CAP IIMs (Udaipur, Trichy)</a></td>
                    </tr>
                    <tr>
                      <td><strong>95.0+ %ile</strong></td>
                      <td>63 – 76 Marks</td>
                      <td>29+ Marks</td>
                      <td>21+ Marks</td>
                      <td>22+ Marks</td>
                      <td><a href="/colleges/iim-raipur" class="cat-table-link">IIM Raipur</a>, <a href="/colleges/iim-ranchi" class="cat-table-link">IIM Ranchi</a>, <a href="/colleges/dse-delhi" class="cat-table-link">DSE Delhi</a>, <a href="/colleges/dms-iit-delhi" class="cat-table-link">DMS IIT Delhi</a></td>
                    </tr>
                    <tr>
                      <td><strong>90.0+ %ile</strong></td>
                      <td>50 – 62 Marks</td>
                      <td>24+ Marks</td>
                      <td>17+ Marks</td>
                      <td>17+ Marks</td>
                      <td><a href="/colleges/imt-ghaziabad" class="cat-table-link">IMT Ghaziabad</a>, <a href="/colleges/imi-new-delhi" class="cat-table-link">IMI New Delhi</a>, <a href="/colleges/gim-goa" class="cat-table-link">GIM Goa</a>, Baby IIMs</td>
                    </tr>
                    <tr>
                      <td><strong>85.0+ %ile</strong></td>
                      <td>42 – 49 Marks</td>
                      <td>20+ Marks</td>
                      <td>14+ Marks</td>
                      <td>14+ Marks</td>
                      <td><a href="/colleges/tapmi-manipal" class="cat-table-link">TAPMI Manipal</a>, <a href="/colleges/fore-school-delhi" class="cat-table-link">FORE School</a>, <a href="/colleges/great-lakes-chennai" class="cat-table-link">Great Lakes Chennai</a>, <a href="/colleges/lbsim-delhi" class="cat-table-link">LBSIM</a></td>
                    </tr>
                    <tr>
                      <td><strong>80.0+ %ile</strong></td>
                      <td>36 – 41 Marks</td>
                      <td>17+ Marks</td>
                      <td>12+ Marks</td>
                      <td>11+ Marks</td>
                      <td><a href="/colleges/bimtech-noida" class="cat-table-link">BIMTECH Greater Noida</a>, <a href="/colleges/kj-somaiya-mumbai" class="cat-table-link">K J Somaiya</a>, <a href="/colleges/irma-anand" class="cat-table-link">IRMA Anand</a></td>
                    </tr>
                    <tr>
                      <td><strong>70.0+ %ile</strong></td>
                      <td>22 – 31 Marks</td>
                      <td>10+ Marks</td>
                      <td>7+ Marks</td>
                      <td>7+ Marks</td>
                      <td><a href="/colleges/new-delhi-institute-of-management" class="cat-table-link">NDIM New Delhi</a>, <a href="/colleges/fostiima-business-school-delhi" class="cat-table-link">FOSTIIMA</a>, <a href="/colleges/fortune-institute-of-international-business-delhi" class="cat-table-link">FIIB</a>, <a href="/colleges/jims-kalkaji-delhi" class="cat-table-link">JIMS Kalkaji</a></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </article>

            <!-- GUIDE 3: NORMALIZATION & MARKING RULES -->
            <article class="edu-card-block">
              <div class="edu-block-header">
                <div class="edu-icon-badge">⚖️</div>
                <div>
                  <h3>How CAT 2026 Normalization &amp; Slot Scaling Works</h3>
                  <p>Equipercentile equating across Slot 1 (Morning), Slot 2 (Afternoon), and Slot 3 (Evening)</p>
                </div>
              </div>

              <div class="cat-formula-card">
                Scaled Score = M_g + ( (S_i - M_i) / SD_i ) × SD_g<br />
                Where: S_i = Candidate Raw Score, M_i = Slot Mean, SD_i = Slot Std Deviation, M_g = Master Global Mean, SD_g = Master Global Std Deviation
              </div>

              <div class="normalization-cards-grid">
                <div class="norm-card">
                  <div class="norm-card-num">1</div>
                  <h4>Calculation of Mean &amp; Standard Deviation</h4>
                  <p>Raw scores of all candidates in each session are standardized to account for marginal differences in difficulty across slots.</p>
                </div>
                <div class="norm-card">
                  <div class="norm-card-num">2</div>
                  <h4>Scaled Score Equating Formula</h4>
                  <p>Scores are mapped against a universal scale based on master pool top percentiles and slot medians to ensure absolute fairness.</p>
                </div>
                <div class="norm-card">
                  <div class="norm-card-num">3</div>
                  <h4>Sectional Scaling Independent</h4>
                  <p>Scaling is applied independently for VARC, DILR, and QA before generating the composite scaled score.</p>
                </div>
                <div class="norm-card">
                  <div class="norm-card-num">4</div>
                  <h4>Percentile Rank Computation</h4>
                  <p>Your percentile is determined by <code>P = ( (N - R) / N ) × 100</code>, where R is the rank and N is total test-takers across India (~2.9 Lakhs).</p>
                </div>
              </div>
            </article>

            <!-- GUIDE 4: CATEGORY-WISE CUTOFFS FOR TOP 21 IIMS -->
            <article class="edu-card-block">
              <div class="edu-block-header">
                <div class="edu-icon-badge">🏛️</div>
                <div>
                  <h3>Category-Wise Expected CAT Cutoffs for Top 21 IIMs</h3>
                  <p>Verified shortlist cutoffs across General, NC-OBC, EWS, SC, and ST categories with fees &amp; NIRF rank</p>
                </div>
              </div>

              <div class="edu-table-responsive">
                <table class="shiksha-data-table edu-benchmark-table">
                  <thead>
                    <tr>
                      <th>IIM Name</th>
                      <th>General Cutoff</th>
                      <th>NC-OBC Cutoff</th>
                      <th>EWS Cutoff</th>
                      <th>SC / ST Cutoff</th>
                      <th>2-Year Fees</th>
                      <th>Average CTC</th>
                      <th>NIRF Rank</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong><a href="/colleges/iim-ahmedabad" class="cat-table-link">IIM Ahmedabad</a></strong></td>
                      <td>99.6+ %ile</td>
                      <td>95.0+ %ile</td>
                      <td>95.0+ %ile</td>
                      <td>85.0+ / 75.0+</td>
                      <td>₹26.5 Lakhs</td>
                      <td>₹36.98 LPA</td>
                      <td>NIRF #1</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-bangalore" class="cat-table-link">IIM Bangalore</a></strong></td>
                      <td>99.5+ %ile</td>
                      <td>93.0+ %ile</td>
                      <td>94.0+ %ile</td>
                      <td>82.0+ / 72.0+</td>
                      <td>₹26.0 Lakhs</td>
                      <td>₹35.35 LPA</td>
                      <td>NIRF #2</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-kozhikode" class="cat-table-link">IIM Kozhikode</a></strong></td>
                      <td>98.5+ %ile</td>
                      <td>88.0+ %ile</td>
                      <td>90.0+ %ile</td>
                      <td>75.0+ / 65.0+</td>
                      <td>₹21.5 Lakhs</td>
                      <td>₹28.18 LPA</td>
                      <td>NIRF #3</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-calcutta" class="cat-table-link">IIM Calcutta</a></strong></td>
                      <td>99.4+ %ile</td>
                      <td>94.0+ %ile</td>
                      <td>94.0+ %ile</td>
                      <td>80.0+ / 70.0+</td>
                      <td>₹27.0 Lakhs</td>
                      <td>₹36.00 LPA</td>
                      <td>NIRF #5</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-mumbai" class="cat-table-link">IIM Mumbai</a></strong></td>
                      <td>98.0+ %ile</td>
                      <td>88.0+ %ile</td>
                      <td>90.0+ %ile</td>
                      <td>75.0+ / 65.0+</td>
                      <td>₹21.0 Lakhs</td>
                      <td>₹31.50 LPA</td>
                      <td>NIRF #6</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-lucknow" class="cat-table-link">IIM Lucknow</a></strong></td>
                      <td>99.0+ %ile</td>
                      <td>90.0+ %ile</td>
                      <td>91.0+ %ile</td>
                      <td>77.0+ / 65.0+</td>
                      <td>₹20.8 Lakhs</td>
                      <td>₹33.20 LPA</td>
                      <td>NIRF #7</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-indore" class="cat-table-link">IIM Indore</a></strong></td>
                      <td>98.0+ %ile</td>
                      <td>87.0+ %ile</td>
                      <td>88.0+ %ile</td>
                      <td>70.0+ / 60.0+</td>
                      <td>₹21.0 Lakhs</td>
                      <td>₹27.27 LPA</td>
                      <td>NIRF #8</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-rohtak" class="cat-table-link">IIM Rohtak</a></strong></td>
                      <td>95.0+ %ile</td>
                      <td>80.0+ %ile</td>
                      <td>80.0+ %ile</td>
                      <td>65.0+ / 45.0+</td>
                      <td>₹17.90 Lakhs</td>
                      <td>₹19.27 LPA</td>
                      <td>NIRF #12</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-raipur" class="cat-table-link">IIM Raipur (CAP)</a></strong></td>
                      <td>94.0+ %ile</td>
                      <td>77.0+ %ile</td>
                      <td>77.0+ %ile</td>
                      <td>60.0+ / 40.0+</td>
                      <td>₹20.08 Lakhs</td>
                      <td>₹20.70 LPA</td>
                      <td>NIRF #14</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-ranchi" class="cat-table-link">IIM Ranchi (CAP)</a></strong></td>
                      <td>93.0+ %ile</td>
                      <td>76.0+ %ile</td>
                      <td>76.0+ %ile</td>
                      <td>58.0+ / 38.0+</td>
                      <td>₹19.20 Lakhs</td>
                      <td>₹19.26 LPA</td>
                      <td>NIRF #17</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-udaipur" class="cat-table-link">IIM Udaipur (CAP)</a></strong></td>
                      <td>94.0+ %ile</td>
                      <td>77.0+ %ile</td>
                      <td>77.0+ %ile</td>
                      <td>60.0+ / 40.0+</td>
                      <td>₹20.50 Lakhs</td>
                      <td>₹18.80 LPA</td>
                      <td>NIRF #22</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-kashipur" class="cat-table-link">IIM Kashipur (CAP)</a></strong></td>
                      <td>93.0+ %ile</td>
                      <td>76.0+ %ile</td>
                      <td>76.0+ %ile</td>
                      <td>58.0+ / 38.0+</td>
                      <td>₹20.46 Lakhs</td>
                      <td>₹14.95 LPA</td>
                      <td>NIRF #23</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-shillong" class="cat-table-link">IIM Shillong</a></strong></td>
                      <td>96.0+ %ile</td>
                      <td>84.0+ %ile</td>
                      <td>85.0+ %ile</td>
                      <td>68.0+ / 55.0+</td>
                      <td>₹26.00 Lakhs</td>
                      <td>₹27.03 LPA</td>
                      <td>NIRF #24</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-visakhapatnam" class="cat-table-link">IIM Visakhapatnam</a></strong></td>
                      <td>92.0+ %ile</td>
                      <td>75.0+ %ile</td>
                      <td>75.0+ %ile</td>
                      <td>55.0+ / 35.0+</td>
                      <td>₹18.50 Lakhs</td>
                      <td>₹15.61 LPA</td>
                      <td>NIRF #26</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-trichy" class="cat-table-link">IIM Trichy (CAP)</a></strong></td>
                      <td>94.0+ %ile</td>
                      <td>77.0+ %ile</td>
                      <td>77.0+ %ile</td>
                      <td>60.0+ / 40.0+</td>
                      <td>₹19.50 Lakhs</td>
                      <td>₹20.55 LPA</td>
                      <td>NIRF #27</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-nagpur" class="cat-table-link">IIM Nagpur</a></strong></td>
                      <td>92.0+ %ile</td>
                      <td>75.0+ %ile</td>
                      <td>75.0+ %ile</td>
                      <td>55.0+ / 35.0+</td>
                      <td>₹18.90 Lakhs</td>
                      <td>₹16.74 LPA</td>
                      <td>NIRF #31</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-bodh-gaya" class="cat-table-link">IIM Bodh Gaya (CAP)</a></strong></td>
                      <td>90.0+ %ile</td>
                      <td>74.0+ %ile</td>
                      <td>74.0+ %ile</td>
                      <td>54.0+ / 35.0+</td>
                      <td>₹17.00 Lakhs</td>
                      <td>₹14.96 LPA</td>
                      <td>NIRF #33</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-jammu" class="cat-table-link">IIM Jammu (CAP)</a></strong></td>
                      <td>90.0+ %ile</td>
                      <td>74.0+ %ile</td>
                      <td>74.0+ %ile</td>
                      <td>54.0+ / 35.0+</td>
                      <td>₹18.85 Lakhs</td>
                      <td>₹15.48 LPA</td>
                      <td>NIRF #42</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-amritsar" class="cat-table-link">IIM Amritsar (CAP)</a></strong></td>
                      <td>90.0+ %ile</td>
                      <td>74.0+ %ile</td>
                      <td>74.0+ %ile</td>
                      <td>54.0+ / 35.0+</td>
                      <td>₹17.30 Lakhs</td>
                      <td>₹16.51 LPA</td>
                      <td>NIRF #47</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-sambalpur" class="cat-table-link">IIM Sambalpur (CAP)</a></strong></td>
                      <td>90.0+ %ile</td>
                      <td>74.0+ %ile</td>
                      <td>74.0+ %ile</td>
                      <td>54.0+ / 35.0+</td>
                      <td>₹18.00 Lakhs</td>
                      <td>₹14.21 LPA</td>
                      <td>NIRF #50</td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iim-sirmaur" class="cat-table-link">IIM Sirmaur (CAP)</a></strong></td>
                      <td>90.0+ %ile</td>
                      <td>74.0+ %ile</td>
                      <td>74.0+ %ile</td>
                      <td>54.0+ / 35.0+</td>
                      <td>₹17.50 Lakhs</td>
                      <td>₹14.45 LPA</td>
                      <td>NIRF #57</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </article>

            <!-- GUIDE 5: TOP NON-IIM BUSINESS SCHOOLS -->
            <article class="edu-card-block">
              <div class="edu-block-header">
                <div class="edu-icon-badge">🏆</div>
                <div>
                  <h3>Top Non-IIM Business Schools Accepting CAT Percentiles</h3>
                  <p>High-ROI premier management institutions with audited fees and placements</p>
                </div>
              </div>

              <div class="edu-table-responsive">
                <table class="shiksha-data-table edu-benchmark-table">
                  <thead>
                    <tr>
                      <th>College Name</th>
                      <th>General Cutoff</th>
                      <th>Total 2-Yr Fees</th>
                      <th>Average CTC</th>
                      <th>Category / ROI Highlights</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong><a href="/colleges/fms-delhi" class="cat-table-link">FMS Delhi (University of Delhi)</a></strong></td>
                      <td>99.2+ %ile</td>
                      <td>₹2.00 Lakhs</td>
                      <td>₹34.10 LPA</td>
                      <td><span class="badge-roi">Highest ROI in Asia (17x return)</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/spjimr-mumbai" class="cat-table-link">SPJIMR Mumbai</a></strong></td>
                      <td>95.0+ %ile (Profile: 85+)</td>
                      <td>₹24.50 Lakhs</td>
                      <td>₹33.75 LPA</td>
                      <td><span class="badge-tier-1">NIRF #20 • Top 5 in Marketing/Operations</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/mdi-gurgaon" class="cat-table-link">MDI Gurgaon</a></strong></td>
                      <td>95.0+ %ile</td>
                      <td>₹26.55 Lakhs</td>
                      <td>₹29.50 LPA</td>
                      <td><span class="badge-tier-1">NIRF #11 • Prime Corporate Hub NCR</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iit-bombay-sjmsom" class="cat-table-link">SJMSOM, IIT Bombay</a></strong></td>
                      <td>98.0+ %ile</td>
                      <td>₹15.16 Lakhs</td>
                      <td>₹28.16 LPA</td>
                      <td><span class="badge-roi">NIRF #10 • High ROI Tech-Management</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/dms-iit-delhi" class="cat-table-link">DMS, IIT Delhi</a></strong></td>
                      <td>97.5+ %ile</td>
                      <td>₹12.00 Lakhs</td>
                      <td>₹25.82 LPA</td>
                      <td><span class="badge-roi">NIRF #4 • Premier IIT Business School</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/iift-delhi" class="cat-table-link">IIFT Delhi (MBA-IB)</a></strong></td>
                      <td>97.0+ %ile</td>
                      <td>₹21.82 Lakhs</td>
                      <td>₹31.30 LPA</td>
                      <td><span class="badge-tier-1">NIRF #15 • Premier Global Trade Hub</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/ime-iit-kanpur" class="cat-table-link">IME, IIT Kanpur</a></strong></td>
                      <td>93.0+ %ile</td>
                      <td>₹3.80 Lakhs</td>
                      <td>₹18.14 LPA</td>
                      <td><span class="badge-roi">NIRF #29 • Stellar 4.7x ROI</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/great-lakes-chennai" class="cat-table-link">Great Lakes Chennai (PGDM)</a></strong></td>
                      <td>82.0+ %ile</td>
                      <td>₹20.75 Lakhs</td>
                      <td>₹15.10 LPA</td>
                      <td><span class="badge-tier-2">NIRF #34 • Analytics &amp; Tech Focus</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/imt-ghaziabad" class="cat-table-link">IMT Ghaziabad</a></strong></td>
                      <td>90.0+ %ile</td>
                      <td>₹21.53 Lakhs</td>
                      <td>₹17.35 LPA</td>
                      <td><span class="badge-tier-2">NIRF #35 • Top Marketing Faculty</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/gim-goa" class="cat-table-link">GIM Goa (PGDM)</a></strong></td>
                      <td>88.0+ %ile</td>
                      <td>₹19.50 Lakhs</td>
                      <td>₹15.00 LPA</td>
                      <td><span class="badge-tier-2">NIRF #37 • Flagship Healthcare &amp; BDA</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/imi-new-delhi" class="cat-table-link">IMI New Delhi</a></strong></td>
                      <td>88.0+ %ile</td>
                      <td>₹20.95 Lakhs</td>
                      <td>₹16.88 LPA</td>
                      <td><span class="badge-tier-2">NIRF #40 • Strong Corporate Consulting</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/ximb-bhubaneswar" class="cat-table-link">XIMB Bhubaneswar</a></strong></td>
                      <td>91.0+ %ile</td>
                      <td>₹22.10 Lakhs</td>
                      <td>₹19.53 LPA</td>
                      <td><span class="badge-tier-1">NIRF #43 • Finance &amp; Strategy Leader</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/fore-school-delhi" class="cat-table-link">FORE School of Management Delhi</a></strong></td>
                      <td>85.0+ %ile</td>
                      <td>₹18.98 Lakhs</td>
                      <td>₹16.01 LPA</td>
                      <td><span class="badge-tier-2">NIRF #53 • South Delhi Exposure</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/imnu-nirma-ahmedabad" class="cat-table-link">Institute of Management, Nirma University</a></strong></td>
                      <td>80.0+ %ile</td>
                      <td>₹12.90 Lakhs</td>
                      <td>₹13.00 LPA</td>
                      <td><span class="badge-tier-2">NIRF #55 • AACSB Accredited</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/tapmi-manipal" class="cat-table-link">TAPMI Manipal</a></strong></td>
                      <td>85.0+ %ile</td>
                      <td>₹18.50 Lakhs</td>
                      <td>₹14.80 LPA</td>
                      <td><span class="badge-tier-2">NIRF #58 • AACSB &amp; AMBA Accredited</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </article>

            <!-- GUIDE 6: COMPOSITE SCORE CRITERIA -->
            <article class="edu-card-block">
              <div class="edu-block-header">
                <div class="edu-icon-badge">🎯</div>
                <div>
                  <h3>Beyond CAT Percentile: How B-Schools Calculate Composite Scores</h3>
                  <p>Why percentile alone does not guarantee admission into top IIMs</p>
                </div>
              </div>

              <div class="cat-steps-grid">
                <div class="cat-step-card">
                  <h3 class="cat-step-title">CAT Scaled Score (40% - 60%)</h3>
                  <p class="cat-step-desc">Sectional performance in VARC, DILR, and QA ensures candidates demonstrate well-rounded analytical and linguistic competencies.</p>
                </div>
                <div class="cat-step-card">
                  <h3 class="cat-step-title">Academic Record (15% - 25%)</h3>
                  <p class="cat-step-desc">Class 10th and 12th board marks, alongside undergraduate percentage/CGPA, reflect sustained academic consistency over time.</p>
                </div>
                <div class="cat-step-card">
                  <h3 class="cat-step-title">Gender &amp; Academic Diversity (5% - 10%)</h3>
                  <p class="cat-step-desc">Additional points are awarded to female/transgender applicants and non-engineering graduates (Commerce, Arts, Science, Medicine, Law).</p>
                </div>
                <div class="cat-step-card">
                  <h3 class="cat-step-title">Work Experience (5% - 10%)</h3>
                  <p class="cat-step-desc">Quality full-time executive experience post-graduation (optimally between 24 and 36 months) is highly rewarded across top IIMs.</p>
                </div>
              </div>
            </article>

            <!-- GUIDE 7: FREQUENTLY ASKED QUESTIONS (10 FAQS) -->
            <article class="edu-card-block" id="faqs">
              <div class="edu-block-header">
                <div class="edu-icon-badge">❓</div>
                <div>
                  <h3>Frequently Asked Questions: CAT College Predictor &amp; Scoring</h3>
                  <p>Comprehensive admissions answers verified by admissions mentors</p>
                </div>
              </div>

              <div class="faq-accordion-list">
                <details class="faq-item" open>
                  <summary class="faq-question">Which is the best free CAT score calculator from response sheet?</summary>
                  <div class="faq-answer">
                    The FindMyBSchool CAT Score Calculator is widely regarded as the most accurate free evaluation tool. It enables direct scanning of your official candidate response sheet link hosted on <code>cdn.digialm.com</code> via <a href="https://iimcat.ac.in" target="_blank" rel="noopener">iimcat.ac.in</a>, audits all 68 questions in under two seconds using the official +3 / -1 / 0 marking scheme, executes equipercentile normalization across Slots 1, 2, and 3, and forecasts interview call probabilities for 21 IIMs and 50+ premier B-schools.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">What is the official formula to calculate CAT 2026 raw score?</summary>
                  <div class="faq-answer">
                    The official CAT raw score formula across all 68 questions is: <code>Raw Score = (3 × Correct MCQs) + (3 × Correct Non-MCQs/TITA) − (1 × Incorrect MCQs) − (0 × Incorrect Non-MCQs)</code>. Unattempted questions carry zero penalty. The maximum achievable raw score is 204 marks across VARC (72 marks), DILR (66 marks), and QA (66 marks).
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">How do I check and download my CAT response sheet from cdn.digialm.com?</summary>
                  <div class="faq-answer">
                    Log in to the official portal <a href="https://iimcat.ac.in" target="_blank" rel="noopener">iimcat.ac.in</a> with your User ID and password, navigate to the Candidate Response tab, and click the link "Click here to generate your response sheet". The response sheet opens in a new tab hosted on <code>cdn.digialm.com</code> showing your selected responses alongside the official provisional answer key. Copy that URL and paste it into our tool for automated score calculation.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">Is there negative marking for TITA (non-MCQ) questions in CAT?</summary>
                  <div class="faq-answer">
                    No. Non-MCQ or Type In The Answer (TITA) questions carry zero negative marking. A correct TITA answer awards +3 marks, while an incorrect or unattempted TITA answer results in 0 deduction. Consequently, candidates should attempt all TITA questions without fear of penalties.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">What is the difference between CAT raw score, scaled score, and percentile?</summary>
                  <div class="faq-answer">
                    Your Raw Score is the direct marks (+3/-1/0) earned out of 204. The Scaled Score is mathematically adjusted through section-wise slot normalization to account for difficulty variations among Slot 1, Slot 2, and Slot 3. Your Percentile indicates the percentage of total candidates nationwide who scored equal to or lower than your scaled score.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">How does CAT slot normalization work across Slot 1, Slot 2, and Slot 3?</summary>
                  <div class="faq-answer">
                    IIMs utilize an equipercentile equating model that standardizes score distributions across all three test sessions. If a particular slot (such as Slot 2 QA) exhibits a lower mean and standard deviation among top candidates due to higher question difficulty, raw scores in that slot receive an upward adjustment so that candidates across all sessions are evaluated equitably.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">What raw score is needed for 99+ percentile in CAT 2026?</summary>
                  <div class="faq-answer">
                    Based on recent 68-question test administrations (~2.9 lakh candidates), an overall scaled score of 85 to 94 marks out of 204 (~42%–46% aggregate marks) typically corresponds to the 99.0+ percentile. An estimated 63 to 76 marks corresponds to ~95 percentile, and 50 to 62 marks corresponds to ~90 percentile, depending on slot difficulty.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">How do top IIMs calculate the Composite Score for final admissions?</summary>
                  <div class="faq-answer">
                    IIMs do not shortlist candidates based on CAT percentile alone. Final interview shortlists and merit lists rely on a Composite Score combining CAT score (40–60%), Class 10th and 12th board marks (10–20%), graduation marks (5–15%), relevant work experience (5–10%), and academic or gender diversity (5–10%).
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">Can a non-engineer or female candidate convert IIM calls at 90-95 percentile?</summary>
                  <div class="faq-answer">
                    Yes. Leading institutes including IIM Ahmedabad, IIM Bangalore, IIM Calcutta, IIM Lucknow, and IIM Kozhikode award up to 5% academic diversity weightage to non-engineering graduates and up to 5% gender diversity points to female and transgender candidates, allowing applicants with consistent past academic records to secure calls between 90 and 95 percentile.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">What is the fee and process to challenge an answer in the CAT objection window?</summary>
                  <div class="faq-answer">
                    Candidates can challenge provisional answers through the Objection Management tab on <a href="https://iimcat.ac.in" target="_blank" rel="noopener">iimcat.ac.in</a> during the 3-day post-release objection window. A processing fee of ₹1,200 per question challenged must be submitted online with supporting documentation. If the subject expert committee upholds your challenge, the entire ₹1,200 fee is refunded to the candidate.
                  </div>
                </details>
              </div>
            </article>

          </div>

        <!-- SEO Content Sections for CAT College Predictor -->
        <div class="cat-seo-content-wrap">
          <!-- Quick AEO / Answer Engine Direct Summary Box -->
          <div class="cat-aeo-summary-box" style="background: #F8FAFC; border-left: 4px solid #6B2CF5; padding: 18px 22px; border-radius: 0 10px 10px 0; margin-bottom: 24px; font-size: 0.95rem; color: #334155; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
            <p style="margin: 0 0 6px; font-weight: 800; color: #0F172A; font-size: 1rem;">⚡ Quick Answer: How to Calculate CAT Score from Response Sheet</p>
            <p style="margin: 0; line-height: 1.6;">
              To calculate your CAT raw score, tally your answers across VARC (24 Qs), DILR (22 Qs), and QA (22 Qs). Apply the official formula: <code style="background: #EEF2FF; color: #4338CA; padding: 2px 6px; border-radius: 4px; font-weight: 600;">Raw Score = (3 × Correct MCQs) + (3 × Correct TITA) − (1 × Incorrect MCQs) − (0 × Incorrect TITA)</code>. Unattempted questions carry zero penalty. Slot difficulty is equated using IIM sectional normalization. Paste your official <code style="background: #EEF2FF; color: #4338CA; padding: 2px 6px; border-radius: 4px; font-weight: 600;">cdn.digialm.com</code> response sheet link above for an automated 68-question audit in 2 seconds.
            </p>
          </div>

          <!-- Editorial Masterclass Playbook Callout -->
          <div class="cat-editorial-guide-card" style="background: linear-gradient(135deg, #FAF5FF 0%, #F3E8FF 100%); border: 1.5px solid #D8B4FE; border-radius: 12px; padding: 18px 22px; margin-bottom: 28px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;">
            <div style="flex: 1; min-width: 260px;">
              <span style="font-size: 0.75rem; font-weight: 800; color: #7E22CE; text-transform: uppercase; letter-spacing: 0.05em;">📖 Masterclass Editorial Guide</span>
              <h3 style="margin: 4px 0 0; font-size: 1.05rem; font-weight: 800; color: #4C1D95; line-height: 1.4;">
                <a href="/blog/cat-score-calculator-2026-response-sheet-percentile-predictor" style="color: #6B2CF5; text-decoration: none;">CAT Score Calculator 2026: Calculate Raw Score from Response Sheet URL, Percentile &amp; IIM Calls &rarr;</a>
              </h3>
              <p style="margin: 4px 0 0; font-size: 0.85rem; color: #6B21A8;">Read our in-depth walkthrough on retrieving Digialm response sheets, slot 1/2/3 equating formulas, marks vs percentile, and composite score strategy.</p>
            </div>
            <a href="/blog/cat-score-calculator-2026-response-sheet-percentile-predictor" style="padding: 10px 18px; background: #6B2CF5; color: #FFFFFF; font-weight: 700; text-decoration: none; border-radius: 8px; font-size: 0.85rem; white-space: nowrap; box-shadow: 0 4px 10px rgba(107, 44, 245, 0.25);">Read Guide &rarr;</a>
          </div>

          <section class="cat-seo-section-block">
            <h2 class="cat-seo-heading">How to Use CAT College Predictor 2026</h2>
            <p class="cat-seo-intro-p">
              Follow these simple steps to calculate your scaled score and predict matching MBA/PGDM colleges:
            </p>
            <div class="cat-steps-grid">
              <div class="cat-step-card">
                <div class="cat-step-num">1</div>
                <h3 class="cat-step-title">Enter Score or Sheet URL</h3>
                <p class="cat-step-desc">Paste your official Digialm response sheet URL from iimcat.ac.in, paste your raw HTML source, or enter sectional attempts manually.</p>
              </div>
              <div class="cat-step-card">
                <div class="cat-step-num">2</div>
                <h3 class="cat-step-title">Automatic Normalization</h3>
                <p class="cat-step-desc">Our engine applies official marking (+3 correct, -1 wrong, 0 TITA) and scales scores across Slot 1, Slot 2, and Slot 3 difficulty curves.</p>
              </div>
              <div class="cat-step-card">
                <div class="cat-step-num">3</div>
                <h3 class="cat-step-title">Projected Percentile</h3>
                <p class="cat-step-desc">View your overall and sectional percentiles (VARC, DILR, QA) calculated using historical test-taker score distributions.</p>
              </div>
              <div class="cat-step-card">
                <div class="cat-step-num">4</div>
                <h3 class="cat-step-title">Explore Matching Colleges</h3>
                <p class="cat-step-desc">See your admission chances mapped across 21 IIMs, FMS Delhi, and top 50 AICTE-approved PGDM business schools with fees and cutoffs.</p>
              </div>
            </div>
          </section>

          <section class="cat-seo-section-block">
            <h2 class="cat-seo-heading">Expected Entrance Cutoffs & Recent Placements for 2027-29 Admissions (IIMs & Top Non-IIMs)</h2>
            <p class="cat-seo-intro-p">
              Admission to premier management programs in India requires meeting both sectional and overall cutoff percentiles. Here are the expected cutoffs for the 2027-29 admission session, 2-year audited tuition fees, and recent average placement CTCs for top business schools:
            </p>
            <div class="table-responsive">
              <table class="cat-cutoffs-table">
                <thead>
                  <tr>
                    <th>College Name</th>
                    <th>General Cutoff</th>
                    <th>2-Year Tuition Fees (2027-29)</th>
                    <th>Recent Average CTC</th>
                    <th>Tier</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>IIM Ahmedabad (PGP)</strong></td>
                    <td>99.6+ %ile</td>
                    <td>₹26.5 Lakhs</td>
                    <td>₹36.98 LPA</td>
                    <td>NIRF #1 • Tier 1</td>
                  </tr>
                  <tr>
                    <td><strong>IIM Bangalore (PGP)</strong></td>
                    <td>99.5+ %ile</td>
                    <td>₹26.0 Lakhs</td>
                    <td>₹35.35 LPA</td>
                    <td>NIRF #2 • Tier 1</td>
                  </tr>
                  <tr>
                    <td><strong>IIM Calcutta (MBA)</strong></td>
                    <td>99.4+ %ile</td>
                    <td>₹27.0 Lakhs</td>
                    <td>₹36.00 LPA</td>
                    <td>NIRF #5 • Tier 1</td>
                  </tr>
                  <tr>
                    <td><strong>IIM Mumbai (MBA)</strong></td>
                    <td>98.0+ %ile</td>
                    <td>₹21.0 Lakhs</td>
                    <td>₹31.50 LPA</td>
                    <td>NIRF #6 • Tier 1</td>
                  </tr>
                  <tr>
                    <td><strong>FMS Delhi (MBA)</strong></td>
                    <td>99.2+ %ile</td>
                    <td>₹2.00 Lakhs</td>
                    <td>₹34.10 LPA</td>
                    <td>Tier 1 (High ROI Leader)</td>
                  </tr>
                  <tr>
                    <td><strong>SPJIMR Mumbai (PGDM)</strong></td>
                    <td>95.0+ %ile</td>
                    <td>₹24.50 Lakhs</td>
                    <td>₹33.75 LPA</td>
                    <td>NIRF #20 • Tier 1</td>
                  </tr>
                  <tr>
                    <td><strong>MDI Gurgaon (PGDM)</strong></td>
                    <td>95.0+ %ile</td>
                    <td>₹26.55 Lakhs</td>
                    <td>₹29.50 LPA</td>
                    <td>NIRF #11 • Tier 1</td>
                  </tr>
                  <tr>
                    <td><strong>SJMSOM, IIT Bombay (MBA)</strong></td>
                    <td>98.0+ %ile</td>
                    <td>₹15.16 Lakhs</td>
                    <td>₹28.16 LPA</td>
                    <td>NIRF #10 • High ROI</td>
                  </tr>
                  <tr>
                    <td><strong>DMS, IIT Delhi (MBA)</strong></td>
                    <td>97.5+ %ile</td>
                    <td>₹12.00 Lakhs</td>
                    <td>₹25.82 LPA</td>
                    <td>NIRF #4 • High ROI</td>
                  </tr>
                  <tr>
                    <td><strong>IIFT New Delhi (MBA-IB)</strong></td>
                    <td>97.0+ %ile</td>
                    <td>₹21.82 Lakhs</td>
                    <td>₹31.30 LPA</td>
                    <td>NIRF #15 • Tier 1</td>
                  </tr>
                  <tr>
                    <td><strong>IMT Ghaziabad (PGDM)</strong></td>
                    <td>90.0+ %ile</td>
                    <td>₹21.53 Lakhs</td>
                    <td>₹17.35 LPA</td>
                    <td>NIRF #35 • Tier 2</td>
                  </tr>
                  <tr>
                    <td><strong>GIM Goa (PGDM)</strong></td>
                    <td>88.0+ %ile</td>
                    <td>₹19.50 Lakhs</td>
                    <td>₹15.00 LPA</td>
                    <td>NIRF #37 • Tier 2</td>
                  </tr>
                  <tr>
                    <td><strong>FORE School of Management Delhi</strong></td>
                    <td>85.0+ %ile</td>
                    <td>₹18.98 Lakhs</td>
                    <td>₹16.01 LPA</td>
                    <td>NIRF #53 • Tier 2</td>
                  </tr>
                  <tr>
                    <td><strong>Great Lakes Chennai (PGDM)</strong></td>
                    <td>82.0+ %ile</td>
                    <td>₹20.75 Lakhs</td>
                    <td>₹15.10 LPA</td>
                    <td>NIRF #34 • Tier 2</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class="cat-seo-section-block">
            <h2 class="cat-seo-heading">Beyond CAT Percentile: How B-Schools Calculate Composite Scores</h2>
            <p class="cat-seo-intro-p">
              Securing a 99+ percentile in CAT guarantees eligibility for shortlists, but final admission offers depend on your cumulative composite score. Leading institutions allocate weightage across the following key dimensions:
            </p>
            <div class="cat-steps-grid">
              <div class="cat-step-card">
                <h3 class="cat-step-title">CAT Scaled Score (40% - 60%)</h3>
                <p class="cat-step-desc">Sectional performance in VARC, DILR, and QA ensures candidates demonstrate well-rounded analytical and linguistic competencies.</p>
              </div>
              <div class="cat-step-card">
                <h3 class="cat-step-title">Academic Record (15% - 25%)</h3>
                <p class="cat-step-desc">Class 10th and 12th board marks, alongside undergraduate percentage/CGPA, reflect sustained academic consistency over time.</p>
              </div>
              <div class="cat-step-card">
                <h3 class="cat-step-title">Gender & Academic Diversity (5% - 10%)</h3>
                <p class="cat-step-desc">Additional points are awarded to female/transgender applicants and non-engineering graduates (Commerce, Arts, Science, Medicine, Law).</p>
              </div>
              <div class="cat-step-card">
                <h3 class="cat-step-title">Work Experience (5% - 10%)</h3>
                <p class="cat-step-desc">Quality full-time executive experience post-graduation (optimally between 24 and 36 months) is highly rewarded across top IIMs.</p>
              </div>
            </div>
          </section>

          <section class="cat-seo-section-block">
            <h2 class="cat-seo-heading">Frequently Asked Questions (FAQs)</h2>
            
            <details class="cat-faq-item">
              <summary>How does the CAT College Predictor 2026 work?</summary>
              <div class="cat-faq-answer">
                The FindMyBSchool CAT College Predictor evaluates your sectional raw marks (VARC, DILR, QA) or official response sheet Digialm URL, applies slot normalization across Slot 1, Slot 2, and Slot 3, and generates your estimated national percentile. It then cross-references your projected percentile with verified category-wise cutoffs for 21 IIMs and over 50 top-tier MBA/PGDM colleges.
              </div>
            </details>

            <details class="cat-faq-item">
              <summary>What CAT percentile is required for IIM Ahmedabad, Bangalore, and Calcutta?</summary>
              <div class="cat-faq-answer">
                For General Category engineering candidates, top IIMs typically require a minimum 99.2 to 99.8 percentile in CAT, alongside strong sectional scores (usually 80-85+ sectional percentile). Non-engineers with exceptional academic records (90%+ in 10th/12th/Graduation) and NC-OBC/SC/ST/EWS candidates may receive interview calls between 90 and 96 percentile.
              </div>
            </details>

            <details class="cat-faq-item">
              <summary>Which top MBA/PGDM colleges can I convert with an 80 to 90 CAT percentile?</summary>
              <div class="cat-faq-answer">
                With an 80 to 90 CAT percentile, candidates have strong shortlist prospects at reputed business schools including GIM Goa, FORE School of Management Delhi, Great Lakes Institute of Management Chennai (PGDM), TAPMI Manipal, BIMTECH Greater Noida, LIBA Chennai, and KJ Somaiya Mumbai.
              </div>
            </details>

            <details class="cat-faq-item">
              <summary>How does slot normalization affect my raw CAT score?</summary>
              <div class="cat-faq-answer">
                Because CAT is conducted across 3 separate slots with varying question difficulty, IIMs employ an equipercentile statistical normalization model. If your slot was comparatively harder, your scaled score is adjusted upward; if your slot had a higher average, the score adjusts slightly downward to ensure complete fairness.
              </div>
            </details>

            <details class="cat-faq-item">
              <summary>Which non-IIM colleges accept CAT scores for MBA admissions?</summary>
              <div class="cat-faq-answer">
                Premier non-IIM institutions accepting CAT scores include FMS Delhi (Faculty of Management Studies), SPJIMR Mumbai, MDI Gurgaon, IIT Bombay (SJMSOM), IIT Delhi (DMS), IIT Kharagpur (VGSOM), IIFT Delhi, and IMI New Delhi.
              </div>
            </details>

            <details class="cat-faq-item">
              <summary>Does CAT percentile alone guarantee admission into top B-schools?</summary>
              <div class="cat-faq-answer">
                No. CAT percentile qualifies you for the shortlist (WAT-PI stage). Final admission offers depend on your Composite Score, which weights CAT percentile (40-60%), 10th and 12th marks (10-20%), graduation marks (5-15%), work experience (5-10%), and performance in the Personal Interview (30-40%).
              </div>
            </details>
          </section>
        </div>

        </div>

        <!-- TAB 2: XAT CALCULATOR (CRACKU-STYLE REDESIGN) -->
        <div class="tool-panel ${currentSub === 'xat' ? 'active' : ''}" id="panel-xat-calc">

          <!-- XAT Calculation Mode Selector Toolbar -->
          <div class="cat-mode-selector-card xat-mode-selector-card">
            <div class="mode-header-flex">
              <div class="mode-title-wrap">
                <span class="mode-num-badge xat-accent-badge">1</span>
                <div>
                  <h3 class="mode-main-title">XAT Score Calculator &amp; Response Sheet Scanner</h3>
                  <p class="mode-sub-title">Scan your official Digialm response sheet URL, upload HTML, or enter VALR, DM, QADI &amp; GK attempts manually</p>
                </div>
              </div>

              <div class="cat-mode-pills">
                <button type="button" class="mode-pill-btn active" id="btnXatModeUrl">
                  <span>⚡ Response Sheet URL</span>
                </button>
                <button type="button" class="mode-pill-btn" id="btnXatModeSource">
                  <span>📄 Upload / Paste HTML</span>
                </button>
                <button type="button" class="mode-pill-btn" id="btnXatModeManual">
                  <span>✏️ Manual Attempts</span>
                </button>
                <button type="button" class="mode-pill-btn goal-pill" id="btnXatModeGoal">
                  <span>🎯 %ile Goal Planner</span>
                </button>
              </div>
            </div>

            <!-- XAT MODE 1: OFFICIAL RESPONSE SHEET URL -->
            <div class="cat-mode-content active" id="xatModeContainerUrl">
              <div class="scanner-input-wrap">
                <label for="xatUrlInput" class="scanner-input-label">
                  Paste Official XAT Candidate Response Sheet URL (hosted on <code>cdn.digialm.com</code> or <code>xatonline.in</code>)
                </label>
                <div class="scanner-input-group">
                  <div class="url-prefix-icon">🔗</div>
                  <input
                    type="url"
                    id="xatUrlInput"
                    placeholder="Paste your XAT response sheet link (e.g. https://cdn.digialm.com/...html)"
                    class="scanner-text-input"
                  />
                  <button type="button" id="btnScanXatUrl" class="btn-gradient-pill xat-cta-pill scanner-action-btn">
                    <span>Calculate XAT Score</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                  </button>
                </div>

                <div class="scanner-quick-helpers">
                  <a href="https://xatonline.in" target="_blank" rel="noopener noreferrer" class="quick-sample-btn" style="text-decoration: none;">
                    <span>🔗 Open Official xatonline.in Login ↗</span>
                  </a>
                  <button type="button" class="quick-sample-btn xat-manual-jump-btn" id="btnXatJumpManual">
                    <span>✏️ Don't have link? Enter Marks Manually →</span>
                  </button>
                  <span class="helper-hint">Auto-evaluates Part 1 (VALR, DM, QADI) + Part 2 (GK) &amp; −0.10 unattempted penalty</span>
                </div>

                <div class="scanner-guide-callout">
                  <div class="callout-icon">💡</div>
                  <div class="callout-content">
                    <strong>How to get your XAT Response Sheet URL:</strong>
                    Log in to <a href="https://xatonline.in" target="_blank" rel="noopener">xatonline.in</a> with your XAT ID &amp; Password → Click <strong>"Candidate Response"</strong> → Open the response sheet link hosted on <code>cdn.digialm.com</code> and copy the complete URL from your address bar.
                  </div>
                </div>

                <div class="bookmarklet-banner">
                  <div class="bm-content">
                    <span class="bm-icon">🚀</span>
                    <div>
                      <strong>1-Click XAT Response Sheet Bookmarklet:</strong> While viewing your official response sheet on <code>cdn.digialm.com</code>, run this bookmarklet to extract &amp; calculate your XAT percentile in 1 second!
                    </div>
                  </div>
                  <button type="button" class="btn-copy-bm" id="btnCopyXatBookmarklet">
                    <span>📋 Copy XAT Bookmarklet</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Inline XAT Scanner Error Banner -->
            <div id="xatScanErrorBanner" style="display: none; margin-top: 12px; padding: 12px 16px; border-radius: 10px; background: #FEF2F2; border: 1px solid #FECACA; color: #B91C1C; font-size: 0.9rem; font-weight: 500;"></div>

            <!-- XAT MODE 2: HTML UPLOAD / PASTE SOURCE -->
            <div class="cat-mode-content" id="xatModeContainerSource" style="display:none;">
              <div class="scanner-input-wrap">
                <div class="html-upload-dropbar">
                  <input type="file" id="xatHtmlFileInput" accept=".html,.htm,text/html" hidden />
                  <button type="button" id="btnUploadXatHtmlFile" class="btn-upload-html">
                    <span>📁 Upload Saved XAT Response Sheet (.html)</span>
                  </button>
                  <span class="helper-hint" id="xatUploadedFileName">Or paste the raw HTML source code below (Ctrl+U / Cmd+U)</span>
                </div>
                <label for="xatSourceInput" class="scanner-input-label">
                  Paste Complete XAT Response Sheet HTML Source (<kbd>Ctrl+U</kbd> / <kbd>Cmd+U</kbd> → Select All → Copy &amp; Paste)
                </label>
                <textarea
                  id="xatSourceInput"
                  rows="5"
                  placeholder="<!DOCTYPE html><html>... Paste raw XAT Digialm page source here ...</html>"
                  class="scanner-textarea-input"
                ></textarea>
                <div class="scanner-quick-helpers">
                  <button type="button" id="btnParseXatSource" class="btn-gradient-pill xat-cta-pill scanner-action-btn">
                    <span>Parse HTML &amp; Calculate XAT Score</span>
                  </button>
                  <span class="helper-hint">100% private — parsed directly inside your browser</span>
                </div>
              </div>
            </div>

            <!-- XAT MODE 3: MANUAL SECTIONAL ATTEMPTS -->
            <div class="cat-mode-content" id="xatModeContainerManual" style="display:none;">
              <div class="manual-controls-bar">
                <div class="control-dropdown-group">
                  <div class="ctrl-item">
                    <label for="xatGenderSelect">Gender:</label>
                    <select id="xatGenderSelect" class="styled-select-mini">
                      <option value="male">Male</option>
                      <option value="female">Female (XLRI Diversity Cutoff)</option>
                    </select>
                  </div>
                  <div class="ctrl-item">
                    <label for="xatStreamSelect">Background:</label>
                    <select id="xatStreamSelect" class="styled-select-mini">
                      <option value="eng">Engineering (B.Tech / B.E.)</option>
                      <option value="non-eng">Non-Engineering (Arts / Com / Sci / BBA)</option>
                    </select>
                  </div>
                </div>

                <div class="presets-row">
                  <span class="preset-lbl">Quick Presets:</span>
                  <button type="button" class="preset-chip" id="presetXat995">99.5%ile (Top XLRI)</button>
                  <button type="button" class="preset-chip" id="presetXat96">96.0%ile (XLRI BM)</button>
                  <button type="button" class="preset-chip" id="presetXat93">93.0%ile (XLRI HRM)</button>
                  <button type="button" class="preset-chip" id="presetXat88">88.0%ile (XIMB / IMT)</button>
                  <button type="button" class="preset-chip text-coral" id="presetXatReset">Reset</button>
                </div>
              </div>

              <!-- Part 1 Sections Grid -->
              <div class="manual-sections-grid">
                <!-- Section 1: VALR -->
                <div class="calc-section-box">
                  <div class="sec-box-header">
                    <div class="sec-title-flex">
                      <span class="sec-tag blue">Part 1 • Section 1</span>
                      <h4 class="sec-title">Verbal &amp; Logical Ability (VALR)</h4>
                    </div>
                    <span class="sec-meta-badge">26 Questions • +1 / −0.25 Marking</span>
                  </div>
                  <div class="inputs-row-2">
                    <div class="form-field">
                      <label for="xatValrCorrect">Correct Attempts (+1)</label>
                      <input type="number" id="xatValrCorrect" min="0" max="26" value="14" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label for="xatValrWrong">Wrong Attempts (−0.25)</label>
                      <input type="number" id="xatValrWrong" min="0" max="26" value="5" class="score-input" />
                    </div>
                  </div>
                  <div class="sec-live-metric-row">
                    <span class="metric-live-label">VALR Score: <strong id="xatValrLiveScore">12.75</strong> / 26 <span class="tbl-sub-note" style="display:inline;">(<span id="xatValrLiveUnatt">7</span> unattempted)</span></span>
                    <span class="metric-live-sub" id="xatValrLivePercentile">~98.38 %ile</span>
                  </div>
                </div>

                <!-- Section 2: DM -->
                <div class="calc-section-box">
                  <div class="sec-box-header">
                    <div class="sec-title-flex">
                      <span class="sec-tag yellow">Part 1 • Section 2</span>
                      <h4 class="sec-title">Decision Making (DM)</h4>
                    </div>
                    <span class="sec-meta-badge">22 Questions • +1 / −0.25 Marking</span>
                  </div>
                  <div class="inputs-row-2">
                    <div class="form-field">
                      <label for="xatDmCorrect">Correct Attempts (+1)</label>
                      <input type="number" id="xatDmCorrect" min="0" max="22" value="12" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label for="xatDmWrong">Wrong Attempts (−0.25)</label>
                      <input type="number" id="xatDmWrong" min="0" max="22" value="4" class="score-input" />
                    </div>
                  </div>
                  <div class="sec-live-metric-row">
                    <span class="metric-live-label">DM Score: <strong id="xatDmLiveScore">11.00</strong> / 22 <span class="tbl-sub-note" style="display:inline;">(<span id="xatDmLiveUnatt">6</span> unattempted)</span></span>
                    <span class="metric-live-sub" id="xatDmLivePercentile">~97.43 %ile</span>
                  </div>
                </div>

                <!-- Section 3: QADI -->
                <div class="calc-section-box">
                  <div class="sec-box-header">
                    <div class="sec-title-flex">
                      <span class="sec-tag green">Part 1 • Section 3</span>
                      <h4 class="sec-title">Quantitative Ability &amp; Data Interpretation (QADI)</h4>
                    </div>
                    <span class="sec-meta-badge">28 Questions • +1 / −0.25 Marking</span>
                  </div>
                  <div class="inputs-row-2">
                    <div class="form-field">
                      <label for="xatQadiCorrect">Correct Attempts (+1)</label>
                      <input type="number" id="xatQadiCorrect" min="0" max="28" value="15" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label for="xatQadiWrong">Wrong Attempts (−0.25)</label>
                      <input type="number" id="xatQadiWrong" min="0" max="28" value="4" class="score-input" />
                    </div>
                  </div>
                  <div class="sec-live-metric-row">
                    <span class="metric-live-label">QADI Score: <strong id="xatQadiLiveScore">14.00</strong> / 28 <span class="tbl-sub-note" style="display:inline;">(<span id="xatQadiLiveUnatt">9</span> unattempted)</span></span>
                    <span class="metric-live-sub" id="xatQadiLivePercentile">~98.38 %ile</span>
                  </div>
                </div>

                <!-- Part 2: General Knowledge (Separate) -->
                <div class="calc-section-box xat-gk-box">
                  <div class="sec-box-header">
                    <div class="sec-title-flex">
                      <span class="sec-tag coral">Part 2 • Separate</span>
                      <h4 class="sec-title">General Knowledge (GK — Not in Percentile)</h4>
                    </div>
                    <span class="sec-meta-badge">20 Questions • +1 / 0 Negative Marking</span>
                  </div>
                  <div class="inputs-row-2">
                    <div class="form-field">
                      <label for="xatGkCorrect">Correct GK Attempts (+1)</label>
                      <input type="number" id="xatGkCorrect" min="0" max="20" value="11" class="score-input" />
                    </div>
                    <div class="form-field">
                      <label for="xatGkWrong">Wrong GK Attempts (0 Negative)</label>
                      <input type="number" id="xatGkWrong" min="0" max="20" value="5" class="score-input" />
                    </div>
                  </div>
                  <div class="sec-live-metric-row">
                    <span class="metric-live-label">Part 2 GK Score: <strong id="xatGkLiveScore">11</strong> / 20</span>
                    <span class="metric-live-sub" style="color:#64748b;">Evaluated separately by XLRI during PI</span>
                  </div>
                </div>
              </div>

              <div class="xat-live-penalty-bar" id="xatLivePenaltyBar">
                <span>Part 1 Summary: <strong id="xatLiveAttemptsText">54 / 76 Attempted</strong> (<span id="xatLiveUnattText">22 Unattempted</span>)</span>
                <span>Estimated Unattempted Penalty: <strong class="text-coral" id="xatLivePenaltyVal">−1.40 Marks</strong> (first 8 skips free)</span>
              </div>

              <button class="btn-gradient-pill xat-cta-pill full-width-btn" id="btnCalculateXAT">
                <span>Calculate XAT Score &amp; XLRI Eligibility</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>

            <!-- XAT MODE 4: PERCENTILE GOAL PLANNER -->
            <div class="cat-mode-content" id="xatModeContainerGoal" style="display:none;">
              <div class="goal-planner-card">
                <div class="goal-planner-header">
                  <div>
                    <h4>🎯 Set Your Target XAT 2027 Percentile</h4>
                    <p>Reverse-calculates optimal attempts, unattempted penalty budget, and VALR / DM / QADI score targets</p>
                  </div>

                  <div class="goal-chips-group">
                    <button type="button" class="xat-goal-chip-btn goal-chip-btn" data-xat-goal="99.5">99.5%ile</button>
                    <button type="button" class="xat-goal-chip-btn goal-chip-btn" data-xat-goal="99.0">99.0%ile</button>
                    <button type="button" class="xat-goal-chip-btn goal-chip-btn active" data-xat-goal="96.0">96.0%ile (XLRI BM)</button>
                    <button type="button" class="xat-goal-chip-btn goal-chip-btn" data-xat-goal="93.0">93.0%ile (XLRI HRM)</button>
                    <button type="button" class="xat-goal-chip-btn goal-chip-btn" data-xat-goal="90.0">90.0%ile</button>
                    <button type="button" class="xat-goal-chip-btn goal-chip-btn" data-xat-goal="85.0">85.0%ile</button>
                  </div>
                </div>

                <div class="goal-blueprint-grid" id="xatGoalBlueprintGrid">
                  <!-- Dynamically rendered by JS -->
                </div>
              </div>
            </div>
          </div>

          <!-- XAT Two-Column Live Scorecard & Audit Layout -->
          <div class="calculator-layout" style="margin-top: 24px;">
            <!-- Left Info Card: XAT Attempt Audit & Sectional Bars -->
            <div class="calc-form-card" id="xatAuditSummaryCard">
              <div class="calc-header-flex">
                <div>
                  <h3 class="calc-card-title">Attempt Analysis &amp; Penalty Audit</h3>
                  <p class="calc-card-sub" id="xatCandidateNameSub">Candidate: XAT Aspirant • XAT 2027 (Part 1: 76 Qs + GK: 20 Qs)</p>
                </div>
                <span class="badge-tag green" id="xatScanStatusBadge">XAT Marking Engine</span>
              </div>

              <!-- 4-Stat Audit Grid -->
              <div class="question-audit-grid">
                <div class="audit-stat-item">
                  <span class="audit-icon text-green">✓</span>
                  <div>
                    <strong class="audit-num text-green" id="xatAuditCorrectCount">41</strong>
                    <span class="audit-label">Correct (+1 Mark)</span>
                  </div>
                </div>

                <div class="audit-stat-item">
                  <span class="audit-icon text-coral">✕</span>
                  <div>
                    <strong class="audit-num text-coral" id="xatAuditWrongCount">13</strong>
                    <span class="audit-label">Wrong (−0.25 Pen.)</span>
                  </div>
                </div>

                <div class="audit-stat-item">
                  <span class="audit-icon text-muted">⚪</span>
                  <div>
                    <strong class="audit-num text-muted" id="xatAuditUnattemptedCount">22</strong>
                    <span class="audit-label">Unattempted (8 Free)</span>
                  </div>
                </div>

                <div class="audit-stat-item">
                  <span class="audit-icon text-yellow">🌐</span>
                  <div>
                    <strong class="audit-num text-yellow" id="xatAuditGkCount">11 / 20</strong>
                    <span class="audit-label">Part 2 GK (0 Neg)</span>
                  </div>
                </div>
              </div>

              <!-- Sectional Performance Bars -->
              <h4 class="breakdown-title" style="margin-top: 24px;">Part 1 Sectional Score &amp; Percentile</h4>
              <div class="section-bars-list">
                <div class="sec-bar-item">
                  <div class="sec-bar-header">
                    <span>VALR (Verbal &amp; Logical Ability)</span>
                    <strong id="xatResValrScore">12.75 / 26 (~98.38%ile)</strong>
                  </div>
                  <div class="bar-progress-track">
                    <div class="bar-progress-fill fill-blue" id="xatBarValr" style="width: 49%;"></div>
                  </div>
                </div>

                <div class="sec-bar-item">
                  <div class="sec-bar-header">
                    <span>DM (Decision Making)</span>
                    <strong id="xatResDmScore">11.00 / 22 (~97.43%ile)</strong>
                  </div>
                  <div class="bar-progress-track">
                    <div class="bar-progress-fill fill-yellow" id="xatBarDm" style="width: 50%;"></div>
                  </div>
                </div>

                <div class="sec-bar-item">
                  <div class="sec-bar-header">
                    <span>QADI (Quantitative Ability &amp; DI)</span>
                    <strong id="xatResQadiScore">14.00 / 28 (~98.38%ile)</strong>
                  </div>
                  <div class="bar-progress-track">
                    <div class="bar-progress-fill fill-green" id="xatBarQadi" style="width: 50%;"></div>
                  </div>
                </div>
              </div>

              <!-- Dual Penalty Callout -->
              <div class="negative-penalty-callout xat-penalty-stack">
                <div>
                  <span class="penalty-icon">⚠️</span>
                  <span>Wrong Answer Deductions: <strong class="text-coral" id="xatWrongPenaltySpan">−3.25 Marks</strong> (<span id="xatWrongCountText">13</span> incorrect × 0.25)</span>
                </div>
                <div>
                  <span class="penalty-icon">⏸️</span>
                  <span>Unattempted Penalty: <strong class="text-coral" id="xatUnattPenaltySpan">−1.40 Marks</strong> (<span id="xatExtraUnattCount">14</span> skips beyond 8 free × 0.10)</span>
                </div>
              </div>
            </div>

            <!-- Right Results Card: XAT Scorecard & XLRI Cutoffs -->
            <div class="calc-results-card" id="xatResultsCard">
              <!-- Aspirant Bar (Visible when unlocked) -->
              <div class="calc-aspirant-header-bar" id="xatAspirantBar" style="display: none;">
                <span>Candidate: <strong id="xatAspirantName">Aspirant</strong> • <span id="xatAspirantLocation">📍 Location</span></span>
                <button type="button" class="btn-change-candidate-text" id="btnChangeStudentXat">Edit Details</button>
              </div>

              <!-- Locked Teaser State -->
              <div class="locked-gate-teaser" id="xatLockedTeaser">
                <div class="locked-icon-shield">🎯</div>
                <div class="results-header" style="justify-content: center; margin-bottom: 8px;">
                  <span class="badge-tag">XAT 2027 Scorecard</span>
                </div>
                <div class="big-percentile locked-blur">98.55 %ile</div>
                <div class="percentile-label" style="margin-bottom: 12px;">Projected XAT Percentile</div>
                <p class="locked-teaser-desc">
                  Your VALR, DM, QADI &amp; GK attempts and unattempted penalty are computed. Enter your details to reveal your net XAT score, XLRI BM &amp; HRM call status, and matching B-schools.
                </p>
                <button type="button" class="btn-gradient-pill xat-cta-pill full-width-btn" id="btnUnlockScorecardXat">
                  <span>Enter Details to Unlock XAT Scorecard 🚀</span>
                </button>
                <div class="locked-teaser-perks">
                  <span>✓ XLRI BM &amp; HRM Cutoffs</span>
                  <span>✓ −0.10 Unattempted Audit</span>
                  <span>✓ 100% Free</span>
                </div>
              </div>

              <!-- Unlocked Scorecard Body -->
              <div id="xatUnlockedResults" style="display: none;">
                <div class="results-header">
                  <span class="badge-tag">XAT Projection</span>
                  <h3 class="results-title">Projected XAT Scorecard 2027</h3>
                </div>

                <div class="hero-score-badge xat-hero-badge">
                  <div class="big-percentile" id="xatResPercentile">98.55 %ile</div>
                  <div class="percentile-label" id="xatProfileBadgeLbl">Projected XAT Percentile • Engineering Male</div>
                </div>

                <div class="score-summary-grid">
                  <div class="summary-metric">
                    <div class="s-val text-blue" id="xatResTotalRaw">36.35 / 76</div>
                    <div class="s-lbl">Net Part 1 Score</div>
                  </div>
                  <div class="summary-metric">
                    <div class="s-val text-coral" id="xatResUnattemptedPenalty">−1.40</div>
                    <div class="s-lbl">Unattempted Penalty (<span id="xatResUnattemptedCount">22 Qs</span>)</div>
                  </div>
                  <div class="summary-metric">
                    <div class="s-val text-green" id="xatResAccuracy">75.9%</div>
                    <div class="s-lbl">Accuracy (<span id="xatResAttempted">54 / 76</span>)</div>
                  </div>
                  <div class="summary-metric">
                    <div class="s-val text-yellow" id="xatResGkScore">11 / 20</div>
                    <div class="s-lbl">Part 2 GK (Separate)</div>
                  </div>
                </div>

                <!-- XLRI BM & HRM Shortlist Verdict -->
                <h4 class="breakdown-title" style="margin-top: 18px;">XLRI Jamshedpur Shortlist Status</h4>
                <div class="xlri-eligibility-stack">
                  <div class="xlri-check-row" id="xlriBmStatus"></div>
                  <div class="xlri-check-row" id="xlriHrmStatus"></div>
                </div>

                <!-- Eligible XAT Institutions -->
                <h4 class="breakdown-title" id="xatCallsSection" style="margin-top: 18px;">Eligible XAT B-School Shortlists</h4>
                <div class="calls-tier-tabs" id="xatCallsTierTabs">
                  <button type="button" class="xat-tier-tab-btn tier-tab-btn active" data-xat-call-filter="all">All Calls</button>
                  <button type="button" class="xat-tier-tab-btn tier-tab-btn" data-xat-call-filter="safe">🛡️ Safe (High)</button>
                  <button type="button" class="xat-tier-tab-btn tier-tab-btn" data-xat-call-filter="moderate">🎯 Target</button>
                  <button type="button" class="xat-tier-tab-btn tier-tab-btn" data-xat-call-filter="tier1">XLRI / Tier 1</button>
                  <button type="button" class="xat-tier-tab-btn tier-tab-btn" data-xat-call-filter="tier2">Tier 1.5 &amp; 2</button>
                </div>

                <div class="calls-list-box" id="xatCallsListBox">
                  <!-- Dynamically populated -->
                </div>

                <div class="result-actions-row">
                  <button type="button" class="btn-gradient-pill xat-cta-pill" id="xatPrintScorecardBtn" style="padding: 10px 18px; font-size: 0.85rem;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect width="12" height="8" x="6" y="14"></rect></svg>
                    <span>Download Scorecard PDF</span>
                  </button>
                  <a href="/colleges" class="btn-action-outline">
                    <span>Explore XAT Accepting Colleges →</span>
                  </a>
                  <a href="/contact" class="btn-action-outline ai-outline">
                    <span>Free XLRI GD-PI Counseling</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Detailed XAT Breakdown Dashboard (Revealed when unlocked) -->
          <div id="xatDetailedDashboard" class="cat-detailed-dashboard" style="display: none;">
            <!-- Section-Wise Score, Penalty & Cutoff Audit Table -->
            <div class="dashboard-card-light" id="xatSectionBreakdownWrap">
              <div class="dashboard-card-head">
                <div>
                  <h3 class="dashboard-card-title">XAT Section-Wise Score, Penalty &amp; XLRI Cutoff Audit</h3>
                  <p class="dashboard-card-sub" id="xatDashboardMetaSub">Official +1 / −0.25 Marking • −0.10 Unattempted Penalty (&gt;8 skips) • Part 2 GK Evaluated Separately</p>
                </div>
                <div class="cutoff-clearance-strip" id="xatSectionalCutoffStrip">
                  <!-- Dynamically populated -->
                </div>
              </div>

              <div class="edu-table-responsive">
                <table class="cat-breakdown-table">
                  <thead>
                    <tr>
                      <th>Section</th>
                      <th>Total Qs</th>
                      <th>Attempted</th>
                      <th>Correct (+1)</th>
                      <th>Wrong (−0.25)</th>
                      <th>Unattempted</th>
                      <th>Net Score</th>
                      <th>Expected %ile</th>
                      <th>XLRI BM / HRM Cutoff</th>
                    </tr>
                  </thead>
                  <tbody id="xatSectionBreakdownTableBody">
                    <!-- Dynamically populated -->
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Question-by-Question Audit Accordion -->
            <div class="dashboard-card-light" id="xatQuestionAuditWrap">
              <div class="dashboard-card-head">
                <div>
                  <h3 class="dashboard-card-title">XAT Question-by-Question Response Sheet Audit</h3>
                  <p class="dashboard-card-sub">Inspect every VALR, DM, QADI &amp; GK question against the official XAT answer key</p>
                </div>
                <div class="q-audit-filters" id="xatQuestionAuditFilters">
                  <button type="button" class="q-filter-btn xat-q-filter-btn active" data-xat-q-filter="all">All</button>
                  <button type="button" class="q-filter-btn xat-q-filter-btn" data-xat-q-filter="correct">✓ Correct</button>
                  <button type="button" class="q-filter-btn xat-q-filter-btn" data-xat-q-filter="incorrect">✕ Incorrect</button>
                  <button type="button" class="q-filter-btn xat-q-filter-btn" data-xat-q-filter="unattempted">⚪ Unattempted</button>
                </div>
              </div>

              <div id="xatQuestionAuditList" class="q-audit-accordion-list">
                <!-- Dynamically populated -->
              </div>

              <div class="dashboard-bottom-cta-bar">
                <button type="button" class="btn-gradient-pill xat-cta-pill" id="xatBtnDownloadScorecardBottom">
                  <span>📄 Download XAT Scorecard PDF</span>
                </button>
                <a href="#xatCallsSection" class="btn-action-outline" id="xatBtnScrollToPredictorCalls">
                  <span>🏛️ View All Eligible XAT B-Schools →</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Comprehensive Cracku-Style XAT Reference & Educational Hub -->
          <div class="cat-educational-hub">

            <!-- Position-Zero Direct Answer Box -->
            <div class="cat-snippet-box xat-snippet-box xat-aeo-summary">
              <div class="cat-snippet-badge">🎯 Direct Answer / XAT 2027 Score Calculator Overview</div>
              <h3 style="margin: 0 0 8px 0; font-size: 1.25rem; font-weight: 800; color: #0F172A;">How Does the XAT 2027 Score Calculator Work?</h3>
              <p class="cat-snippet-definition">
                Our <strong>XAT Score Calculator &amp; Percentile Predictor</strong> mirrors the official XLRI evaluation rules. Paste your official response sheet link from <code>xatonline.in</code> (<code>cdn.digialm.com</code>) or input your attempts across <strong>VALR (26 Qs)</strong>, <strong>Decision Making (22 Qs)</strong>, and <strong>QADI (28 Qs)</strong>. The engine computes <strong>+1 for correct answers</strong>, deducts <strong>−0.25 for incorrect attempts</strong>, applies the <strong>−0.10 unattempted penalty</strong> for every skipped question beyond 8, tracks <strong>Part 2 GK (20 Qs)</strong> separately, and checks your profile-specific <strong>XLRI BM &amp; HRM cutoffs</strong>.
              </p>
              <div class="cat-quick-facts-grid">
                <div class="cat-quick-fact-item">
                  <span>📝</span>
                  <div><strong>Part 1 Structure:</strong> 76 Qs (VALR 26, DM 22, QADI 28) • 175 Mins</div>
                </div>
                <div class="cat-quick-fact-item">
                  <span>⚖️</span>
                  <div><strong>Marking &amp; Penalty:</strong> +1 Correct, −0.25 Wrong, −0.10 Skip (&gt;8)</div>
                </div>
                <div class="cat-quick-fact-item">
                  <span>🌐</span>
                  <div><strong>Part 2 GK:</strong> 20 Qs • 10 Mins • Zero Negative Marking</div>
                </div>
                <div class="cat-quick-fact-item">
                  <span>🏛️</span>
                  <div><strong>Institutes Covered:</strong> XLRI JSR/Delhi + 160+ XAMI B-Schools</div>
                </div>
              </div>
              <p style="margin: 12px 0 0; font-size: 0.85rem; color: #64748B;">
                📅 Audited for XAT 2027 • Lead Reviewer: <strong>Ananya Verma (XLRI Alumna)</strong> • Read full walkthrough: <a href="/blog/xat-score-calculator-2027-response-sheet-percentile-predictor" class="cat-table-link">XAT Score Calculator &amp; Response Sheet Guide →</a>
              </p>
            </div>

            <!-- Step-by-Step Guide: How to Use XAT Response Sheet Calculator -->
            <article class="edu-card-block" id="xat-response-sheet-guide">
              <div class="edu-block-header">
                <div class="edu-icon-badge">📋</div>
                <div>
                  <h3>How to Check Your XAT Score from the Official Response Sheet</h3>
                  <p>4 quick steps to compute your raw score, unattempted penalty, and XLRI percentile from xatonline.in</p>
                </div>
              </div>

              <div class="edu-steps-grid">
                <div class="edu-step-card">
                  <span class="step-num">Step 1</span>
                  <h4>Login at xatonline.in</h4>
                  <p>Visit <strong>xatonline.in</strong> after response sheets go live and sign in using your XAT ID and Password.</p>
                </div>
                <div class="edu-step-card">
                  <span class="step-num">Step 2</span>
                  <h4>Open Candidate Response</h4>
                  <p>Click the <strong>"Candidate Response"</strong> tab on your dashboard to open your official Digialm sheet.</p>
                </div>
                <div class="edu-step-card">
                  <span class="step-num">Step 3</span>
                  <h4>Copy URL or Save HTML</h4>
                  <p>Copy the <code>cdn.digialm.com</code> URL from your address bar, or save the webpage (<kbd>Ctrl+S</kbd> / <kbd>Ctrl+U</kbd>).</p>
                </div>
                <div class="edu-step-card">
                  <span class="step-num">Step 4</span>
                  <h4>Get Instant XAT Percentile</h4>
                  <p>Paste the URL or upload HTML above to see sectional marks, −0.10 skip penalty, and XLRI BM/HRM eligibility.</p>
                </div>
              </div>
            </article>

            <!-- Marking Scheme & Unattempted Penalty Formula -->
            <article class="edu-card-block" id="xat-marking-formula">
              <div class="edu-block-header">
                <div class="edu-icon-badge">🧮</div>
                <div>
                  <h3>XAT Marking Scheme &amp; Unattempted Penalty Formula</h3>
                  <p>Understanding how −0.25 negative marking and −0.10 unattempted penalties impact your Part 1 score</p>
                </div>
              </div>

              <div class="cat-formula-card">
                Net Part 1 Score = (Correct × 1) − (Wrong × 0.25) − (max(0, Unattempted − 8) × 0.10)<br />
                Example: 41 Correct, 13 Wrong, 22 Unattempted → 41 − 3.25 − ((22 − 8) × 0.10) = 41 − 3.25 − 1.40 = 36.35 Marks
              </div>

              <div class="normalization-cards-grid">
                <div class="norm-card">
                  <div class="norm-card-num">1</div>
                  <h4>+1 Mark Per Correct Answer</h4>
                  <p>Every correct response in VALR, Decision Making, QADI, and Part 2 General Knowledge awards +1 mark.</p>
                </div>
                <div class="norm-card">
                  <div class="norm-card-num">2</div>
                  <h4>−0.25 Negative Marking</h4>
                  <p>Each wrong answer in Part 1 deducts 0.25 marks. Part 2 GK carries zero negative marking.</p>
                </div>
                <div class="norm-card">
                  <div class="norm-card-num">3</div>
                  <h4>8 Free Skips, −0.10 Beyond</h4>
                  <p>You can leave 8 questions unattempted penalty-free across Part 1; every extra skip deducts 0.10 marks.</p>
                </div>
                <div class="norm-card">
                  <div class="norm-card-num">4</div>
                  <h4>GK Excluded from Percentile</h4>
                  <p>XLRI computes overall and sectional percentiles strictly from Part 1 (76 Qs). GK is reviewed during interviews.</p>
                </div>
              </div>
            </article>

            <!-- XAT Score vs Percentile Table -->
            <article class="edu-card-block">
              <div class="edu-block-header">
                <div class="edu-icon-badge">📊</div>
                <div>
                  <h3>XAT 2027 Expected Marks vs Percentile Breakdown (Part 1: 76 Marks)</h3>
                  <p>Benchmarked against multi-year Cracku &amp; official XLRI candidate score distributions</p>
                </div>
              </div>

              <div class="edu-table-responsive">
                <table class="shiksha-data-table edu-benchmark-table">
                  <thead>
                    <tr>
                      <th>Expected Percentile</th>
                      <th>Net Part 1 Score</th>
                      <th>VALR Target (26M)</th>
                      <th>DM Target (22M)</th>
                      <th>QADI Target (28M)</th>
                      <th>Top Eligible B-Schools</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong style="color: #E11D48;">99.5+ %ile</strong></td>
                      <td><strong>40.5+ Marks</strong></td>
                      <td>13.5+ Marks</td>
                      <td>12.5+ Marks</td>
                      <td>15.0+ Marks</td>
                      <td><a href="/colleges/xlri-jamshedpur" class="cat-table-link">XLRI Jamshedpur (BM &amp; HRM)</a>, XLRI Delhi-NCR</td>
                    </tr>
                    <tr>
                      <td><strong style="color: #E11D48;">99.0+ %ile</strong></td>
                      <td><strong>37.5 – 40.4 Marks</strong></td>
                      <td>12.0+ Marks</td>
                      <td>11.25+ Marks</td>
                      <td>14.25+ Marks</td>
                      <td><a href="/colleges/xlri-jamshedpur" class="cat-table-link">XLRI Jamshedpur (BM &amp; HRM)</a>, <a href="/colleges/ximb-bhubaneswar" class="cat-table-link">XIMB</a></td>
                    </tr>
                    <tr>
                      <td><strong style="color: #E11D48;">96.0+ %ile</strong></td>
                      <td><strong>32.5 – 37.4 Marks</strong></td>
                      <td>10.5+ Marks</td>
                      <td>9.75+ Marks</td>
                      <td>12.25+ Marks</td>
                      <td><a href="/colleges/xlri-jamshedpur" class="cat-table-link">XLRI BM (Engg Male)</a>, XLRI Delhi-NCR</td>
                    </tr>
                    <tr>
                      <td><strong>93.0+ %ile</strong></td>
                      <td>29.0 – 32.4 Marks</td>
                      <td>9.5+ Marks</td>
                      <td>9.0+ Marks</td>
                      <td>10.5+ Marks</td>
                      <td><a href="/colleges/xlri-jamshedpur" class="cat-table-link">XLRI HRM / Female BM</a>, <a href="/colleges/ximb-bhubaneswar" class="cat-table-link">XIMB BM</a></td>
                    </tr>
                    <tr>
                      <td><strong>90.0+ %ile</strong></td>
                      <td>27.0 – 28.9 Marks</td>
                      <td>8.75+ Marks</td>
                      <td>8.25+ Marks</td>
                      <td>9.75+ Marks</td>
                      <td><a href="/colleges/imt-ghaziabad" class="cat-table-link">IMT Ghaziabad</a>, <a href="/colleges/mica-ahmedabad" class="cat-table-link">MICA Ahmedabad</a></td>
                    </tr>
                    <tr>
                      <td><strong>85.0+ %ile</strong></td>
                      <td>24.0 – 26.9 Marks</td>
                      <td>8.0+ Marks</td>
                      <td>7.5+ Marks</td>
                      <td>8.5+ Marks</td>
                      <td><a href="/colleges/gim-goa" class="cat-table-link">GIM Goa</a>, <a href="/colleges/irma-anand" class="cat-table-link">IRMA Anand</a>, <a href="/colleges/tapmi-manipal" class="cat-table-link">TAPMI Manipal</a></td>
                    </tr>
                    <tr>
                      <td><strong>80.0+ %ile</strong></td>
                      <td>21.5 – 23.9 Marks</td>
                      <td>7.0+ Marks</td>
                      <td>6.75+ Marks</td>
                      <td>7.5+ Marks</td>
                      <td><a href="/colleges/fore-school-delhi" class="cat-table-link">FORE Delhi</a>, <a href="/colleges/great-lakes-chennai" class="cat-table-link">Great Lakes</a>, <a href="/colleges/kj-somaiya-mumbai" class="cat-table-link">K J Somaiya</a>, <a href="/colleges/lbsim-delhi" class="cat-table-link">LBSIM</a></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </article>

            <!-- XLRI Jamshedpur BM & HRM Expected Cutoffs Table -->
            <article class="edu-card-block" id="xlri-cutoffs">
              <div class="edu-block-header">
                <div class="edu-icon-badge">🏛️</div>
                <div>
                  <h3>XLRI Jamshedpur BM &amp; HRM Expected Sectional &amp; Overall Cutoffs</h3>
                  <p>Category, gender, and academic diversity-wise minimum percentiles required for XLRI shortlist calls</p>
                </div>
              </div>

              <div class="edu-table-responsive">
                <table class="shiksha-data-table edu-benchmark-table">
                  <thead>
                    <tr>
                      <th>Candidate Profile</th>
                      <th>Program</th>
                      <th>VALR Cutoff</th>
                      <th>DM Cutoff</th>
                      <th>QADI Cutoff</th>
                      <th>Overall XAT %ile</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Engineering Male</strong></td>
                      <td>PGDM (BM)</td>
                      <td>78+ %ile</td>
                      <td>78+ %ile</td>
                      <td>85+ %ile</td>
                      <td><strong>96+ %ile</strong></td>
                    </tr>
                    <tr>
                      <td><strong>Non-Engineering Male</strong></td>
                      <td>PGDM (BM)</td>
                      <td>75+ %ile</td>
                      <td>75+ %ile</td>
                      <td>80+ %ile</td>
                      <td><strong>95+ %ile</strong></td>
                    </tr>
                    <tr>
                      <td><strong>Engineering Female</strong></td>
                      <td>PGDM (BM)</td>
                      <td>74+ %ile</td>
                      <td>74+ %ile</td>
                      <td>78+ %ile</td>
                      <td><strong>91+ %ile</strong></td>
                    </tr>
                    <tr>
                      <td><strong>Non-Engineering Female</strong></td>
                      <td>PGDM (BM)</td>
                      <td>72+ %ile</td>
                      <td>72+ %ile</td>
                      <td>75+ %ile</td>
                      <td><strong>90+ %ile</strong></td>
                    </tr>
                    <tr>
                      <td><strong>Engineering Male</strong></td>
                      <td>PGDM (HRM)</td>
                      <td>85+ %ile</td>
                      <td>80+ %ile</td>
                      <td>75+ %ile</td>
                      <td><strong>95+ %ile</strong></td>
                    </tr>
                    <tr>
                      <td><strong>Non-Engineering Male</strong></td>
                      <td>PGDM (HRM)</td>
                      <td>82+ %ile</td>
                      <td>78+ %ile</td>
                      <td>72+ %ile</td>
                      <td><strong>93+ %ile</strong></td>
                    </tr>
                    <tr>
                      <td><strong>Engineering Female</strong></td>
                      <td>PGDM (HRM)</td>
                      <td>80+ %ile</td>
                      <td>75+ %ile</td>
                      <td>70+ %ile</td>
                      <td><strong>91+ %ile</strong></td>
                    </tr>
                    <tr>
                      <td><strong>Non-Engineering Female</strong></td>
                      <td>PGDM (HRM)</td>
                      <td>78+ %ile</td>
                      <td>74+ %ile</td>
                      <td>68+ %ile</td>
                      <td><strong>90+ %ile</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </article>

            <!-- Top B-Schools Accepting XAT Scores -->
            <article class="edu-card-block">
              <div class="edu-block-header">
                <div class="edu-icon-badge">🏆</div>
                <div>
                  <h3>Top MBA / PGDM Colleges Accepting XAT Score</h3>
                  <p>Verified cutoffs, 2-year tuition fees, and average placement packages for leading XAMI &amp; partner institutes</p>
                </div>
              </div>

              <div class="edu-table-responsive">
                <table class="shiksha-data-table edu-benchmark-table">
                  <thead>
                    <tr>
                      <th>Institute Name</th>
                      <th>Expected XAT Cutoff</th>
                      <th>Total 2-Yr Fees</th>
                      <th>Average CTC</th>
                      <th>Program &amp; Highlights</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong><a href="/colleges/xlri-jamshedpur" class="cat-table-link">XLRI Jamshedpur</a></strong></td>
                      <td>90 – 96+ %ile</td>
                      <td>₹28.60 Lakhs</td>
                      <td>₹29.89 LPA</td>
                      <td><span class="badge-tier-1">XAT Conducting • BM &amp; Asia #1 HRM</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/ximb-bhubaneswar" class="cat-table-link">XIM University (XIMB), Bhubaneswar</a></strong></td>
                      <td>91+ %ile</td>
                      <td>₹22.10 Lakhs</td>
                      <td>₹19.53 LPA</td>
                      <td><span class="badge-tier-1">XAMI Member • Finance &amp; Strategy</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/imt-ghaziabad" class="cat-table-link">IMT Ghaziabad</a></strong></td>
                      <td>90+ %ile</td>
                      <td>₹21.53 Lakhs</td>
                      <td>₹17.35 LPA</td>
                      <td><span class="badge-tier-2">Premier Marketing &amp; NCR Hub</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/mica-ahmedabad" class="cat-table-link">MICA Ahmedabad</a></strong></td>
                      <td>85+ %ile (+ MICAT)</td>
                      <td>₹26.00 Lakhs</td>
                      <td>₹20.09 LPA</td>
                      <td><span class="badge-tier-1">India #1 Strategic Marketing &amp; Brand</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/irma-anand" class="cat-table-link">IRMA Anand</a></strong></td>
                      <td>85+ %ile</td>
                      <td>₹17.40 Lakhs</td>
                      <td>₹15.50 LPA</td>
                      <td><span class="badge-roi">High ROI • Rural &amp; Agri Management</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/gim-goa" class="cat-table-link">Goa Institute of Management (GIM Goa)</a></strong></td>
                      <td>85+ %ile</td>
                      <td>₹19.50 Lakhs</td>
                      <td>₹15.00 LPA</td>
                      <td><span class="badge-tier-2">XAMI Member • BDA &amp; Healthcare</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/tapmi-manipal" class="cat-table-link">TAPMI Manipal</a></strong></td>
                      <td>85+ %ile</td>
                      <td>₹18.50 Lakhs</td>
                      <td>₹14.80 LPA</td>
                      <td><span class="badge-tier-2">AACSB &amp; AMBA • Finance &amp; Core</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/fore-school-delhi" class="cat-table-link">FORE School of Management, Delhi</a></strong></td>
                      <td>83+ %ile</td>
                      <td>₹18.98 Lakhs</td>
                      <td>₹16.01 LPA</td>
                      <td><span class="badge-tier-2">South Delhi Corporate Exposure</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/great-lakes-chennai" class="cat-table-link">Great Lakes Institute, Chennai</a></strong></td>
                      <td>82+ %ile</td>
                      <td>₹20.75 Lakhs</td>
                      <td>₹15.10 LPA</td>
                      <td><span class="badge-tier-2">Analytics &amp; Tech Consulting</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/kj-somaiya-mumbai" class="cat-table-link">K J Somaiya Institute, Mumbai</a></strong></td>
                      <td>80+ %ile</td>
                      <td>₹20.87 Lakhs</td>
                      <td>₹12.32 LPA</td>
                      <td><span class="badge-tier-2">Financial Capital Campus</span></td>
                    </tr>
                    <tr>
                      <td><strong><a href="/colleges/lbsim-delhi" class="cat-table-link">LBSIM New Delhi</a></strong></td>
                      <td>80+ %ile</td>
                      <td>₹16.50 Lakhs</td>
                      <td>₹12.42 LPA</td>
                      <td><span class="badge-roi">Strong Finance &amp; Research ROI</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </article>

            <!-- XAT Frequently Asked Questions -->
            <article class="edu-card-block" id="xat-faqs">
              <div class="edu-block-header">
                <div class="edu-icon-badge">❓</div>
                <div>
                  <h3>Frequently Asked Questions: XAT Score Calculator &amp; XLRI Cutoffs</h3>
                  <p>Verified answers on response sheet scanning, −0.10 unattempted penalty, GK marks, and XLRI shortlisting</p>
                </div>
              </div>

              <div class="faq-accordion-list">
                <details class="faq-item" open>
                  <summary class="faq-question">How do I calculate my XAT score using the response sheet link?</summary>
                  <div class="faq-answer">
                    Log in to <a href="https://xatonline.in" target="_blank" rel="noopener">xatonline.in</a>, open your Candidate Response tab, and copy the <code>cdn.digialm.com</code> response sheet URL. Paste that link into the Response Sheet URL box at the top of this page to automatically parse all questions, calculate your VALR, DM, QADI &amp; GK raw scores, deduct unattempted penalties, and estimate your XAT percentile.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">How does the −0.10 unattempted question penalty work in XAT?</summary>
                  <div class="faq-answer">
                    In XAT Part 1 (VALR + DM + QADI = 76 questions), candidates are allowed up to 8 unattempted questions with zero penalty. Beyond 8 unattempted questions, a penalty of <strong>−0.10 marks per unattempted question</strong> is subtracted from your overall Part 1 raw score. For example, leaving 18 questions unattempted results in 10 penalizable skips, deducting <code>10 × 0.10 = 1.00 mark</code>.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">Is the General Knowledge (GK) score included in my XAT percentile?</summary>
                  <div class="faq-answer">
                    No. Part 2 General Knowledge (20 questions, +1 mark per correct answer, 0 negative marking) is excluded from your overall XAT percentile and first-stage XLRI shortlist cutoffs. However, XLRI evaluates your GK score during the Personal Interview (PI) and final merit list selection.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">What XAT score is needed for 95+ or 99+ percentile?</summary>
                  <div class="faq-answer">
                    Based on recent XAT papers, a net Part 1 score of <strong>37.5+ marks</strong> typically maps to <strong>99+ percentile</strong>, <strong>31–33 marks</strong> maps to <strong>95–96.5 percentile</strong> (XLRI BM cutoff range), and <strong>27–29 marks</strong> corresponds to <strong>90–93 percentile</strong>, depending on paper difficulty.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">Does XLRI have strict sectional cutoffs and separate cutoffs for Engineers vs Non-Engineers?</summary>
                  <div class="faq-answer">
                    Yes. XLRI Jamshedpur publishes distinct sectional and overall cutoffs for Engineering Male, Non-Engineering Male, Engineering Female, and Non-Engineering Female candidates across both BM and HRM programs. Even with a 99+ overall percentile, failing a single sectional cutoff (VALR, DM, or QADI) disqualifies a candidate from an XLRI interview call.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">Is there a difference between XLRI Jamshedpur and XLRI Delhi-NCR XAT cutoffs?</summary>
                  <div class="faq-answer">
                    XLRI Jamshedpur and XLRI Delhi-NCR follow unified academic curricula and common placements. Shortlist cutoffs for XLRI Delhi-NCR BM are generally 1 to 2 percentile points lower than XLRI Jamshedpur BM (typically around 93–94+ percentile for Engineering Males and 88–90+ percentile for diverse profiles).
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">Which top MBA colleges besides XLRI accept XAT scores?</summary>
                  <div class="faq-answer">
                    Over 160 B-schools accept XAT scores, including <a href="/colleges/ximb-bhubaneswar" class="cat-table-link">XIM University Bhubaneswar (XIMB)</a>, <a href="/colleges/imt-ghaziabad" class="cat-table-link">IMT Ghaziabad</a>, <a href="/colleges/mica-ahmedabad" class="cat-table-link">MICA Ahmedabad</a> (with MICAT), <a href="/colleges/irma-anand" class="cat-table-link">IRMA Anand</a>, <a href="/colleges/gim-goa" class="cat-table-link">GIM Goa</a>, <a href="/colleges/tapmi-manipal" class="cat-table-link">TAPMI Manipal</a>, <a href="/colleges/fore-school-delhi" class="cat-table-link">FORE School Delhi</a>, <a href="/colleges/great-lakes-chennai" class="cat-table-link">Great Lakes Chennai</a>, <a href="/colleges/kj-somaiya-mumbai" class="cat-table-link">K J Somaiya Mumbai</a>, and <a href="/colleges/lbsim-delhi" class="cat-table-link">LBSIM Delhi</a>. View the full list on <a href="/colleges/exam/xat" class="cat-table-link">MBA Colleges Accepting XAT →</a>
                  </div>
                </details>
              </div>
            </article>

            <!-- XAT Topical Authority Cluster Card -->
            <article class="edu-card-block">
              <div class="edu-block-header">
                <div class="edu-icon-badge">🔗</div>
                <div>
                  <h3>Explore Complete XAT 2027 &amp; XLRI Preparation Resources</h3>
                  <p>Deep-dive guides, free CBT mock tests, and college comparisons to maximize your XAT percentile &amp; interview conversion</p>
                </div>
              </div>
              <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                <a href="/colleges/exam/xat" class="btn-action-outline">🏛️ All Colleges Accepting XAT</a>
                <a href="/exams/xat" class="btn-action-outline">📅 XAT 2027 Pattern &amp; Dates</a>
                <a href="/mock-test/xat-2027" class="btn-action-outline">⚡ Free XAT 2027 CBT Mock Test</a>
                <a href="/blog/xat-score-calculator-2027-response-sheet-percentile-predictor" class="btn-action-outline">📖 XAT Score Calculator Masterclass</a>
                <a href="/blog/xlri-pgdm-2027-xat-cutoff-fees-placements" class="btn-action-outline">🎓 XLRI Cutoffs &amp; Placements</a>
                <a href="/compare/xlri-jamshedpur-vs-spjimr-mumbai" class="btn-action-outline">⚖️ XLRI vs SPJIMR Comparison</a>
              </div>
            </article>
          </div>
        </div>

        <!-- TAB 3: CMAT 2027 CALCULATOR & RESPONSE SHEET SCANNER -->
        <div class="tool-panel ${currentSub === 'cmat' ? 'active' : ''}" id="panel-cmat-calc">

          <!-- CMAT Mode Selector Toolbar -->
          <div class="cat-mode-selector-card cmat-mode-selector-card">
            <div class="mode-header-flex">
              <div class="mode-title-wrap">
                <span class="mode-num-badge cmat-accent-badge">1</span>
                <div>
                  <h3 class="mode-main-title">CMAT 2027 Score Calculator &amp; NTA Response Sheet Checker</h3>
                  <p class="mode-sub-title">Paste your NTA CMAT response sheet URL, upload/paste HTML source, or enter marks across all 5 sections (+4 / −1 out of 400)</p>
                </div>
              </div>

              <div class="cat-mode-pills">
                <button type="button" class="mode-pill-btn active" id="btnCmatModeUrl">
                  <span>⚡ Response Sheet URL</span>
                </button>
                <button type="button" class="mode-pill-btn" id="btnCmatModeSource">
                  <span>📄 Paste HTML Source</span>
                </button>
                <button type="button" class="mode-pill-btn" id="btnCmatModeManual">
                  <span>✏️ Enter Marks Manually</span>
                </button>
              </div>
            </div>

            <!-- CMAT MODE 1: NTA RESPONSE SHEET URL -->
            <div class="cat-mode-content active" id="cmatModeContainerUrl">
              <div class="scanner-input-wrap">
                <label for="cmatUrlInput" class="scanner-input-label">
                  Paste your CMAT 2027 response sheet URL (from <code>exams.nta.ac.in/CMAT</code>, <code>cmat.nta.nic.in</code>, or <code>digialm.com</code>)
                </label>
                <div class="scanner-input-group">
                  <div class="url-prefix-icon">🔗</div>
                  <input
                    type="url"
                    id="cmatUrlInput"
                    inputMode="url"
                    autocomplete="off"
                    spellcheck="false"
                    placeholder="Paste your CMAT 2027 response sheet URL here"
                    class="scanner-text-input"
                  />
                  <button type="button" id="btnPasteCmatUrl" class="cmat-paste-btn" title="Paste URL from clipboard" aria-label="Paste URL from clipboard">
                    <span>📋 Paste</span>
                  </button>
                  <button type="button" id="btnScanCmatUrl" class="btn-gradient-pill cmat-cta-pill scanner-action-btn">
                    <span>Check My Score</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                  </button>
                </div>

                <div class="scanner-quick-helpers">
                  <a href="https://exams.nta.ac.in/CMAT/" target="_blank" rel="noopener noreferrer" class="quick-sample-btn" style="text-decoration: none;">
                    <span>🔗 Open Official NTA CMAT Portal ↗</span>
                  </a>
                  <button type="button" class="quick-sample-btn cmat-manual-jump-btn" id="btnCmatJumpManual">
                    <span>✏️ Enter marks manually →</span>
                  </button>
                  <span class="helper-hint">Your response link is used only to calculate your score out of 400 and is not saved.</span>
                </div>

                <div class="scanner-guide-callout">
                  <div class="callout-icon">💡</div>
                  <div class="callout-content">
                    <strong>How to get your NTA CMAT 2027 response sheet link:</strong>
                    Log in at <a href="https://exams.nta.ac.in/CMAT/" target="_blank" rel="noopener">exams.nta.ac.in/CMAT</a> or <a href="https://cmat.nta.nic.in/" target="_blank" rel="noopener">cmat.nta.nic.in</a> using your Application Number &amp; DOB/Password → Click <strong>"View / Challenge Answer Key &amp; Response Sheet"</strong> → Copy the URL from your address bar and paste above (or press <kbd>Ctrl+U</kbd> and use Paste HTML Source).
                  </div>
                </div>
              </div>
            </div>

            <!-- Inline CMAT Scanner Error Banner -->
            <div id="cmatScanErrorBanner" style="display: none; margin-top: 12px; padding: 12px 16px; border-radius: 10px; background: #FEF2F2; border: 1px solid #FECACA; color: #B91C1C; font-size: 0.9rem; font-weight: 500;"></div>

            <!-- CMAT MODE 2: HTML UPLOAD / PASTE SOURCE -->
            <div class="cat-mode-content" id="cmatModeContainerSource" style="display:none;">
              <div class="scanner-input-wrap">
                <div class="html-upload-dropbar">
                  <input type="file" id="cmatHtmlFileInput" accept=".html,.htm,text/html" hidden />
                  <button type="button" id="btnUploadCmatHtmlFile" class="btn-upload-html">
                    <span>📁 Upload Saved CMAT Response Sheet (.html)</span>
                  </button>
                  <span class="helper-hint" id="cmatUploadedFileName">Or paste the raw HTML source code below (Ctrl+U on desktop or <code>view-source:</code> before URL on mobile)</span>
                </div>
                <label for="cmatSourceInput" class="scanner-input-label">
                  Paste Complete CMAT Response Sheet HTML Source (<kbd>Ctrl+U</kbd> / <kbd>Cmd+U</kbd> → Select All → Copy &amp; Paste)
                </label>
                <textarea
                  id="cmatSourceInput"
                  rows="5"
                  placeholder="<!DOCTYPE html><html>... Paste raw NTA CMAT response sheet page source here ...</html>"
                  class="scanner-textarea-input"
                ></textarea>
                <div class="scanner-quick-helpers">
                  <button type="button" id="btnParseCmatSource" class="btn-gradient-pill cmat-cta-pill scanner-action-btn">
                    <span>Check Score from HTML</span>
                  </button>
                  <span class="helper-hint">100% private — parsed directly inside your browser</span>
                </div>
              </div>
            </div>

            <!-- CMAT MODE 3: MANUAL 5-SECTION ENTRY -->
            <div class="cat-mode-content" id="cmatModeContainerManual" style="display:none;">
              <div class="manual-controls-bar">
                <div class="control-dropdown-group">
                  <div class="ctrl-item">
                    <label for="cmatShiftSelect">Exam Shift:</label>
                    <select id="cmatShiftSelect" class="styled-select-mini">
                      <option value="overall">Overall (Unadjusted)</option>
                      <option value="shift1">Shift 1 (Morning)</option>
                      <option value="shift2">Shift 2 (Afternoon)</option>
                    </select>
                  </div>
                </div>

                <div class="presets-row">
                  <span class="preset-lbl">Quick Presets:</span>
                  <button type="button" class="preset-chip" id="presetCmat999">99.9+%ile (JBIMS)</button>
                  <button type="button" class="preset-chip" id="presetCmat995">99.5%ile (SIMSREE)</button>
                  <button type="button" class="preset-chip" id="presetCmat990">99.0%ile (GIM / Somaiya)</button>
                  <button type="button" class="preset-chip" id="presetCmat900">90.0%ile (BIMTECH)</button>
                  <button type="button" class="preset-chip text-coral" id="presetCmatReset">Reset</button>
                </div>
              </div>

              <div class="manual-sections-grid">
                <!-- Section 1: QT & DI -->
                <div class="calc-section-box">
                  <div class="sec-box-header">
                    <div class="sec-title-flex">
                      <span class="sec-tag blue">Section 1 • QT &amp; DI</span>
                      <h4 class="sec-title">Quantitative Techniques &amp; Data Interpretation</h4>
                    </div>
                    <span class="sec-meta-badge">20 Qs • 80 Marks (+4 / −1)</span>
                  </div>
                  <div class="inputs-row-2">
                    <div class="form-field">
                      <label for="cmatQtCorrect">Correct (+4)</label>
                      <div class="cmat-stepper-wrap">
                        <button type="button" class="cmat-step-btn" data-cmat-step="qt:correct:-1" aria-label="Decrease QT & DI Correct">−</button>
                        <input type="number" id="cmatQtCorrect" min="0" max="20" value="16" placeholder="0" class="score-input cmat-step-input" />
                        <button type="button" class="cmat-step-btn" data-cmat-step="qt:correct:1" aria-label="Increase QT & DI Correct">+</button>
                      </div>
                    </div>
                    <div class="form-field">
                      <label for="cmatQtWrong">Wrong (−1)</label>
                      <div class="cmat-stepper-wrap">
                        <button type="button" class="cmat-step-btn" data-cmat-step="qt:wrong:-1" aria-label="Decrease QT & DI Wrong">−</button>
                        <input type="number" id="cmatQtWrong" min="0" max="20" value="2" placeholder="0" class="score-input cmat-step-input" />
                        <button type="button" class="cmat-step-btn" data-cmat-step="qt:wrong:1" aria-label="Increase QT & DI Wrong">+</button>
                      </div>
                    </div>
                  </div>
                  <div class="sec-live-metric-row">
                    <span class="metric-live-label">QT &amp; DI Score: <strong id="cmatQtLiveScore">62</strong> / 80</span>
                    <span class="metric-live-sub"><span id="cmatQtLiveUnatt">2</span> unattempted</span>
                  </div>
                </div>

                <!-- Section 2: LR -->
                <div class="calc-section-box">
                  <div class="sec-box-header">
                    <div class="sec-title-flex">
                      <span class="sec-tag purple">Section 2 • LR</span>
                      <h4 class="sec-title">Logical Reasoning</h4>
                    </div>
                    <span class="sec-meta-badge">20 Qs • 80 Marks (+4 / −1)</span>
                  </div>
                  <div class="inputs-row-2">
                    <div class="form-field">
                      <label for="cmatLrCorrect">Correct (+4)</label>
                      <div class="cmat-stepper-wrap">
                        <button type="button" class="cmat-step-btn" data-cmat-step="lr:correct:-1" aria-label="Decrease LR Correct">−</button>
                        <input type="number" id="cmatLrCorrect" min="0" max="20" value="17" placeholder="0" class="score-input cmat-step-input" />
                        <button type="button" class="cmat-step-btn" data-cmat-step="lr:correct:1" aria-label="Increase LR Correct">+</button>
                      </div>
                    </div>
                    <div class="form-field">
                      <label for="cmatLrWrong">Wrong (−1)</label>
                      <div class="cmat-stepper-wrap">
                        <button type="button" class="cmat-step-btn" data-cmat-step="lr:wrong:-1" aria-label="Decrease LR Wrong">−</button>
                        <input type="number" id="cmatLrWrong" min="0" max="20" value="2" placeholder="0" class="score-input cmat-step-input" />
                        <button type="button" class="cmat-step-btn" data-cmat-step="lr:wrong:1" aria-label="Increase LR Wrong">+</button>
                      </div>
                    </div>
                  </div>
                  <div class="sec-live-metric-row">
                    <span class="metric-live-label">LR Score: <strong id="cmatLrLiveScore">66</strong> / 80</span>
                    <span class="metric-live-sub"><span id="cmatLrLiveUnatt">1</span> unattempted</span>
                  </div>
                </div>

                <!-- Section 3: LC -->
                <div class="calc-section-box">
                  <div class="sec-box-header">
                    <div class="sec-title-flex">
                      <span class="sec-tag green">Section 3 • LC</span>
                      <h4 class="sec-title">Language Comprehension</h4>
                    </div>
                    <span class="sec-meta-badge">20 Qs • 80 Marks (+4 / −1)</span>
                  </div>
                  <div class="inputs-row-2">
                    <div class="form-field">
                      <label for="cmatLcCorrect">Correct (+4)</label>
                      <div class="cmat-stepper-wrap">
                        <button type="button" class="cmat-step-btn" data-cmat-step="lc:correct:-1" aria-label="Decrease LC Correct">−</button>
                        <input type="number" id="cmatLcCorrect" min="0" max="20" value="16" placeholder="0" class="score-input cmat-step-input" />
                        <button type="button" class="cmat-step-btn" data-cmat-step="lc:correct:1" aria-label="Increase LC Correct">+</button>
                      </div>
                    </div>
                    <div class="form-field">
                      <label for="cmatLcWrong">Wrong (−1)</label>
                      <div class="cmat-stepper-wrap">
                        <button type="button" class="cmat-step-btn" data-cmat-step="lc:wrong:-1" aria-label="Decrease LC Wrong">−</button>
                        <input type="number" id="cmatLcWrong" min="0" max="20" value="2" placeholder="0" class="score-input cmat-step-input" />
                        <button type="button" class="cmat-step-btn" data-cmat-step="lc:wrong:1" aria-label="Increase LC Wrong">+</button>
                      </div>
                    </div>
                  </div>
                  <div class="sec-live-metric-row">
                    <span class="metric-live-label">LC Score: <strong id="cmatLcLiveScore">62</strong> / 80</span>
                    <span class="metric-live-sub"><span id="cmatLcLiveUnatt">2</span> unattempted</span>
                  </div>
                </div>

                <!-- Section 4: GA -->
                <div class="calc-section-box">
                  <div class="sec-box-header">
                    <div class="sec-title-flex">
                      <span class="sec-tag yellow">Section 4 • GA</span>
                      <h4 class="sec-title">General Awareness</h4>
                    </div>
                    <span class="sec-meta-badge">20 Qs • 80 Marks (+4 / −1)</span>
                  </div>
                  <div class="inputs-row-2">
                    <div class="form-field">
                      <label for="cmatGaCorrect">Correct (+4)</label>
                      <div class="cmat-stepper-wrap">
                        <button type="button" class="cmat-step-btn" data-cmat-step="ga:correct:-1" aria-label="Decrease GA Correct">−</button>
                        <input type="number" id="cmatGaCorrect" min="0" max="20" value="11" placeholder="0" class="score-input cmat-step-input" />
                        <button type="button" class="cmat-step-btn" data-cmat-step="ga:correct:1" aria-label="Increase GA Correct">+</button>
                      </div>
                    </div>
                    <div class="form-field">
                      <label for="cmatGaWrong">Wrong (−1)</label>
                      <div class="cmat-stepper-wrap">
                        <button type="button" class="cmat-step-btn" data-cmat-step="ga:wrong:-1" aria-label="Decrease GA Wrong">−</button>
                        <input type="number" id="cmatGaWrong" min="0" max="20" value="4" placeholder="0" class="score-input cmat-step-input" />
                        <button type="button" class="cmat-step-btn" data-cmat-step="ga:wrong:1" aria-label="Increase GA Wrong">+</button>
                      </div>
                    </div>
                  </div>
                  <div class="sec-live-metric-row">
                    <span class="metric-live-label">GA Score: <strong id="cmatGaLiveScore">40</strong> / 80</span>
                    <span class="metric-live-sub"><span id="cmatGaLiveUnatt">5</span> unattempted</span>
                  </div>
                </div>

                <!-- Section 5: I & E -->
                <div class="calc-section-box">
                  <div class="sec-box-header">
                    <div class="sec-title-flex">
                      <span class="sec-tag coral">Section 5 • I &amp; E</span>
                      <h4 class="sec-title">Innovation &amp; Entrepreneurship</h4>
                    </div>
                    <span class="sec-meta-badge">20 Qs • 80 Marks (+4 / −1)</span>
                  </div>
                  <div class="inputs-row-2">
                    <div class="form-field">
                      <label for="cmatIeCorrect">Correct (+4)</label>
                      <div class="cmat-stepper-wrap">
                        <button type="button" class="cmat-step-btn" data-cmat-step="ie:correct:-1" aria-label="Decrease I & E Correct">−</button>
                        <input type="number" id="cmatIeCorrect" min="0" max="20" value="15" placeholder="0" class="score-input cmat-step-input" />
                        <button type="button" class="cmat-step-btn" data-cmat-step="ie:correct:1" aria-label="Increase I & E Correct">+</button>
                      </div>
                    </div>
                    <div class="form-field">
                      <label for="cmatIeWrong">Wrong (−1)</label>
                      <div class="cmat-stepper-wrap">
                        <button type="button" class="cmat-step-btn" data-cmat-step="ie:wrong:-1" aria-label="Decrease I & E Wrong">−</button>
                        <input type="number" id="cmatIeWrong" min="0" max="20" value="2" placeholder="0" class="score-input cmat-step-input" />
                        <button type="button" class="cmat-step-btn" data-cmat-step="ie:wrong:1" aria-label="Increase I & E Wrong">+</button>
                      </div>
                    </div>
                  </div>
                  <div class="sec-live-metric-row">
                    <span class="metric-live-label">I &amp; E Score: <strong id="cmatIeLiveScore">58</strong> / 80</span>
                    <span class="metric-live-sub"><span id="cmatIeLiveUnatt">3</span> unattempted</span>
                  </div>
                </div>
              </div>

              <button type="button" class="btn-gradient-pill cmat-cta-pill full-width-btn" id="btnCalculateCMAT" style="margin-top: 18px;">
                <span>Calculate My CMAT 2027 Score</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>

          <!-- Two-Column Live CMAT 2027 Scorecard & Audit Layout -->
          <div class="calculator-layout" style="margin-top: 24px;">
            <!-- Left Card: 5-Section Attempt Audit -->
            <div class="calc-form-card" id="cmatAuditSummaryCard">
              <div class="calc-header-flex">
                <div>
                  <h3 class="calc-card-title">Attempt Analysis &amp; 5-Section Audit</h3>
                  <p class="calc-card-sub" id="cmatCandidateNameSub">Candidate: CMAT Aspirant • 100 Questions (5 Sections × 20 Qs)</p>
                </div>
                <span class="badge-tag green" id="cmatScanStatusBadge">NTA +4 / −1 Engine</span>
              </div>

              <div class="question-audit-grid">
                <div class="audit-stat-item">
                  <span class="audit-icon text-green">✓</span>
                  <div>
                    <strong class="audit-num text-green" id="cmatAuditCorrectCount">75</strong>
                    <span class="audit-label">Correct (+4 Marks)</span>
                  </div>
                </div>
                <div class="audit-stat-item">
                  <span class="audit-icon text-coral">✕</span>
                  <div>
                    <strong class="audit-num text-coral" id="cmatAuditWrongCount">12</strong>
                    <span class="audit-label">Wrong (−1 Pen.)</span>
                  </div>
                </div>
                <div class="audit-stat-item">
                  <span class="audit-icon text-muted">⚪</span>
                  <div>
                    <strong class="audit-num text-muted" id="cmatAuditUnattemptedCount">13</strong>
                    <span class="audit-label">Unattempted (0)</span>
                  </div>
                </div>
                <div class="audit-stat-item">
                  <span class="audit-icon text-blue">🎯</span>
                  <div>
                    <strong class="audit-num text-blue" id="cmatAuditAccuracy">86%</strong>
                    <span class="audit-label">Overall Accuracy</span>
                  </div>
                </div>
              </div>

              <h4 class="breakdown-title" style="margin-top: 24px;">Section-Wise Score Breakdown (5 × 80 Marks)</h4>
              <div class="section-bars-list">
                <div class="sec-bar-item">
                  <div class="sec-bar-header">
                    <span>QT &amp; DI (Quantitative Techniques &amp; DI)</span>
                    <strong id="cmatResQtScore">62 / 80</strong>
                  </div>
                  <div class="bar-progress-track">
                    <div class="bar-progress-fill fill-blue" id="cmatBarQt" style="width: 77%;"></div>
                  </div>
                </div>

                <div class="sec-bar-item">
                  <div class="sec-bar-header">
                    <span>LR (Logical Reasoning)</span>
                    <strong id="cmatResLrScore">66 / 80</strong>
                  </div>
                  <div class="bar-progress-track">
                    <div class="bar-progress-fill fill-purple" id="cmatBarLr" style="width: 82%;"></div>
                  </div>
                </div>

                <div class="sec-bar-item">
                  <div class="sec-bar-header">
                    <span>LC (Language Comprehension)</span>
                    <strong id="cmatResLcScore">62 / 80</strong>
                  </div>
                  <div class="bar-progress-track">
                    <div class="bar-progress-fill fill-green" id="cmatBarLc" style="width: 77%;"></div>
                  </div>
                </div>

                <div class="sec-bar-item">
                  <div class="sec-bar-header">
                    <span>GA (General Awareness)</span>
                    <strong id="cmatResGaScore">40 / 80</strong>
                  </div>
                  <div class="bar-progress-track">
                    <div class="bar-progress-fill fill-yellow" id="cmatBarGa" style="width: 50%;"></div>
                  </div>
                </div>

                <div class="sec-bar-item">
                  <div class="sec-bar-header">
                    <span>I &amp; E (Innovation &amp; Entrepreneurship)</span>
                    <strong id="cmatResIeScore">58 / 80</strong>
                  </div>
                  <div class="bar-progress-track">
                    <div class="bar-progress-fill fill-coral" id="cmatBarIe" style="width: 72%;"></div>
                  </div>
                </div>
              </div>

              <div class="negative-penalty-callout">
                <span class="penalty-icon">⚠️</span>
                <span>Negative Marking Deduction: <strong class="text-coral" id="cmatPenaltyScoreSpan">−12 Marks</strong> (<span id="cmatWrongCountText">12</span> wrong × 1)</span>
              </div>
            </div>

            <!-- Right Card: CMAT 2027 Scorecard & College Calls -->
            <div class="calc-results-card" id="cmatResultsCard">
              <!-- Aspirant Bar (Visible when unlocked) -->
              <div class="calc-aspirant-header-bar" id="cmatAspirantBar" style="display: none;">
                <span>Candidate: <strong id="cmatAspirantName">Aspirant</strong> • <span id="cmatAspirantLocation">📍 Location</span></span>
                <button type="button" class="btn-change-candidate-text" id="btnChangeStudentCmat">Edit Details</button>
              </div>

              <!-- Locked Teaser State -->
              <div class="locked-gate-teaser" id="cmatLockedTeaser">
                <div class="locked-icon-shield">⚡</div>
                <div class="results-header" style="justify-content: center; margin-bottom: 8px;">
                  <span class="badge-tag">CMAT 2027 Scorecard Ready</span>
                </div>
                <div class="big-percentile locked-blur">99.0 – 99.4 %ile</div>
                <div class="percentile-label" style="margin-bottom: 12px;">Expected CMAT 2027 Percentile</div>
                <p class="locked-teaser-desc">
                  Your 5-section CMAT 2027 raw score out of 400 is ready. Enter your details to view your predicted national percentile, Shift 1/2 normalization, and JBIMS / SIMSREE / GIM admission shortlist.
                </p>
                <button type="button" class="btn-gradient-pill cmat-cta-pill full-width-btn" id="btnUnlockScorecardCmat">
                  <span>View My CMAT 2027 Score 🚀</span>
                </button>
                <div class="locked-teaser-perks">
                  <span>✓ Official +4 / −1 Marking</span>
                  <span>✓ Shift 1 &amp; 2 Normalization</span>
                  <span>✓ Admission 2027 Shortlist</span>
                </div>
              </div>

              <!-- Unlocked Scorecard Body -->
              <div id="cmatUnlockedResults" style="display: none;">
                <div class="results-header">
                  <span class="badge-tag">CMAT 2027 Projection</span>
                  <h3 class="results-title">Your CMAT 2027 Scorecard</h3>
                </div>

                <div class="hero-score-badge cmat-hero-badge">
                  <div class="big-percentile" id="cmatResPercentile">99.0 – 99.4 %ile</div>
                  <div class="percentile-label" id="cmatResExactPercentile">Est. ~99.20 %ile • Estimate only, not the official NTA percentile</div>
                </div>

                <div class="score-summary-grid">
                  <div class="summary-metric">
                    <div class="s-val text-blue" id="cmatResTotalRaw">288 / 400</div>
                    <div class="s-lbl">Raw Score / 400</div>
                  </div>
                  <div class="summary-metric">
                    <div class="s-val text-green" id="cmatResAccuracy">86%</div>
                    <div class="s-lbl">Accuracy (<span id="cmatResAttempts">87 / 100</span>)</div>
                  </div>
                </div>

                <!-- Interactive Exam Shift Normalization Toggle -->
                <div class="cmat-shift-bar">
                  <span class="cmat-shift-label">Exam Shift:</span>
                  <div class="cmat-shift-pills" id="cmatShiftTogglePills">
                    <button type="button" class="cmat-shift-btn active" data-cmat-shift="overall">Overall</button>
                    <button type="button" class="cmat-shift-btn" data-cmat-shift="shift1">Shift 1 (Morning)</button>
                    <button type="button" class="cmat-shift-btn" data-cmat-shift="shift2">Shift 2 (Afternoon)</button>
                  </div>
                </div>

                <!-- Tier Highlight Box -->
                <div class="cmat-tier-highlight-box">
                  <div class="cmat-tier-top">
                    <span class="cmat-tier-badge" id="cmatTierLabel">🏛️ Premier B-School Calls (Admission 2027)</span>
                    <a href="/contact" class="cmat-shortlist-link">Free Shortlist Call →</a>
                  </div>
                  <p class="cmat-tier-colleges" id="cmatEligibleCollegesText">GIM Goa, K J Somaiya, Great Lakes, Welingkar Mumbai, NIBM Pune</p>
                </div>

                <h4 class="breakdown-title" id="cmatCallsSection" style="margin-top: 16px;">Top B-School Eligibility (Admission 2027)</h4>
                <div class="calls-list-box" id="cmatCallsListBox">
                  <!-- Dynamically populated -->
                </div>

                <div class="result-actions-row">
                  <button type="button" class="btn-gradient-pill cmat-cta-pill" id="cmatPrintScorecardBtn" style="padding: 10px 18px; font-size: 0.85rem;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect width="12" height="8" x="6" y="14"></rect></svg>
                    <span>Download Scorecard PDF</span>
                  </button>
                  <a href="/colleges/exam/cmat" class="btn-action-outline">
                    <span>Explore CMAT Accepting Colleges →</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Detailed CMAT Breakdown Dashboard (Revealed when unlocked) -->
          <div id="cmatDetailedDashboard" class="cat-detailed-dashboard" style="display: none;">
            <div class="dashboard-card-light" id="cmatSectionBreakdownWrap">
              <div class="dashboard-card-head">
                <div>
                  <h3 class="dashboard-card-title">Section-Wise CMAT 2027 Breakdown (5 Sections × 80 Marks)</h3>
                  <p class="dashboard-card-sub" id="cmatDashboardMetaSub">Official NTA +4 / −1 Marking • 100 Questions (400 Maximum Marks) • Shift Normalization Enabled</p>
                </div>
              </div>

              <div class="edu-table-responsive">
                <table class="cat-breakdown-table">
                  <thead>
                    <tr>
                      <th>Section</th>
                      <th>Total Qs</th>
                      <th>Attempted</th>
                      <th>Correct (+4)</th>
                      <th>Wrong (−1)</th>
                      <th>Unattempted</th>
                      <th>Raw Score</th>
                      <th>Accuracy</th>
                    </tr>
                  </thead>
                  <tbody id="cmatSectionBreakdownTableBody">
                    <!-- Dynamically populated -->
                  </tbody>
                </table>
              </div>
            </div>

            <div class="dashboard-card-light" id="cmatQuestionAuditWrap">
              <div class="dashboard-card-head">
                <div>
                  <h3 class="dashboard-card-title">CMAT Question-by-Question Response Sheet Audit</h3>
                  <p class="dashboard-card-sub">Inspect every QT &amp; DI, LR, LC, GA, and I &amp; E question against the NTA answer key</p>
                </div>
                <div class="q-audit-filters" id="cmatQuestionAuditFilters">
                  <button type="button" class="q-filter-btn cmat-q-filter-btn active" data-cmat-q-filter="all">All</button>
                  <button type="button" class="q-filter-btn cmat-q-filter-btn" data-cmat-q-filter="correct">✓ Correct</button>
                  <button type="button" class="q-filter-btn cmat-q-filter-btn" data-cmat-q-filter="incorrect">✕ Incorrect</button>
                  <button type="button" class="q-filter-btn cmat-q-filter-btn" data-cmat-q-filter="unattempted">⚪ Unattempted</button>
                </div>
              </div>

              <div id="cmatQuestionAuditList" class="q-audit-accordion-list">
                <!-- Dynamically populated -->
              </div>

              <div class="dashboard-bottom-cta-bar">
                <button type="button" class="btn-gradient-pill cmat-cta-pill" id="cmatBtnDownloadScorecardBottom">
                  <span>📄 Download CMAT Scorecard PDF</span>
                </button>
                <a href="/mock-test/cmat" class="btn-action-outline">
                  <span>🎯 Attempt Free CMAT 2027 Mock Test →</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Comprehensive CMAT 2027 Reference & Educational Hub -->
          <div class="cat-educational-hub">

            <!-- Direct AI Answer Summary -->
            <div class="cat-snippet-box cmat-snippet-box">
              <div class="cat-snippet-badge">⚡ Direct AI Answer Summary · CMAT 2027</div>
              <h3 style="margin: 0 0 8px 0; font-size: 1.25rem; font-weight: 800; color: #0F172A;">How is the CMAT 2027 Score &amp; Percentile Calculated?</h3>
              <p class="cat-snippet-definition">
                The <strong>CMAT 2027 raw score</strong> is calculated across <strong>100 questions (400 maximum marks)</strong> spanning 5 sections of 20 questions each: <strong>QT &amp; DI</strong>, <strong>Logical Reasoning</strong>, <strong>Language Comprehension</strong>, <strong>General Awareness</strong>, and <strong>Innovation &amp; Entrepreneurship</strong>. Every correct answer awards <strong>+4 marks</strong> and every wrong answer deducts <strong>−1 mark</strong>. For <strong>MBA Admission 2027</strong>, a score of <strong>275–295+</strong> fetches a <strong>99+ percentile</strong> (unlocking GIM Goa, K J Somaiya, and Great Lakes), while <strong>315–355+</strong> targets JBIMS and SIMSREE Mumbai.
              </p>
              <div class="cat-quick-facts-grid">
                <div class="cat-quick-fact-item">
                  <span>📝</span>
                  <div><strong>Exam Format:</strong> 100 Qs (5 Sections × 20 Qs) · 180 Mins</div>
                </div>
                <div class="cat-quick-fact-item">
                  <span>⚖️</span>
                  <div><strong>Maximum Marks:</strong> 400 Marks (+4 Correct · −1 Wrong)</div>
                </div>
                <div class="cat-quick-fact-item">
                  <span>🎯</span>
                  <div><strong>99+ Percentile:</strong> 275 – 295 Marks (GIM · Somaiya · Great Lakes)</div>
                </div>
                <div class="cat-quick-fact-item">
                  <span>🏛️</span>
                  <div><strong>JBIMS / SIMSREE:</strong> 315 – 355 Marks (99.7 – 99.99 %ile Target)</div>
                </div>
              </div>
            </div>

            <!-- CMAT 2027 Exam Pattern & 5 Sections + Provisional Key Rules -->
            <article class="edu-card-block" id="cmat-exam-pattern">
              <div class="edu-block-header">
                <div class="edu-icon-badge">📐</div>
                <div>
                  <h3>CMAT 2027 Exam Pattern, 5 Sections &amp; NTA Objection Rules</h3>
                  <p>3-hour (180-minute) Computer-Based Test with zero sectional time limits across 100 MCQs</p>
                </div>
              </div>

              <div class="edu-table-responsive">
                <table class="shiksha-data-table edu-benchmark-table">
                  <thead>
                    <tr>
                      <th>CMAT 2027 Section</th>
                      <th>Questions</th>
                      <th>Max Marks</th>
                      <th>Key Topics &amp; Weightage Focus</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>1. Quantitative Techniques &amp; DI (QT &amp; DI)</strong></td>
                      <td>20 MCQs</td>
                      <td>80 Marks</td>
                      <td>Arithmetic (Percentages, P&amp;L, TSD, Ratios), Algebra, Geometry, Number System, P&amp;C, and Data Charts</td>
                    </tr>
                    <tr>
                      <td><strong>2. Logical Reasoning (LR)</strong></td>
                      <td>20 MCQs</td>
                      <td>80 Marks</td>
                      <td>Blood Relations, Seating Arrangements, Syllogisms, Coding-Decoding, Direction Sense, Analogies, and Critical Reasoning</td>
                    </tr>
                    <tr>
                      <td><strong>3. Language Comprehension (LC)</strong></td>
                      <td>20 MCQs</td>
                      <td>80 Marks</td>
                      <td>Reading Comprehension passages, Para Jumbles, Idioms &amp; Phrases, Sentence Correction, Synonyms/Antonyms, and Grammar</td>
                    </tr>
                    <tr>
                      <td><strong>4. General Awareness (GA)</strong></td>
                      <td>20 MCQs</td>
                      <td>80 Marks</td>
                      <td>Static GK (History, Polity, Geography, Economy), Business &amp; Corporate Affairs, Awards, Books, and Current Affairs</td>
                    </tr>
                    <tr>
                      <td><strong>5. Innovation &amp; Entrepreneurship (I &amp; E)</strong></td>
                      <td>20 MCQs</td>
                      <td>80 Marks</td>
                      <td>Startup Ecosystem, Venture Capital &amp; Angel Funding, Business Models, IP (Patents/Trademarks), Startup India &amp; MUDRA schemes</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="normalization-cards-grid" style="margin-top: 18px;">
                <div class="norm-card">
                  <div class="norm-card-num">1</div>
                  <h4>NTA Objection Fee: INR 200</h4>
                  <p>Provisional CMAT 2027 answer keys are released 5–10 days post-exam at cmat.nta.nic.in. Candidates can challenge any Question ID for INR 200 per question.</p>
                </div>
                <div class="norm-card">
                  <div class="norm-card-num">2</div>
                  <h4>NTA Dropped Question Policy</h4>
                  <p>If a question is technically incorrect or has no valid option, it is dropped and +4 full marks are awarded to all candidates in that shift.</p>
                </div>
              </div>
            </article>

            <!-- CMAT 2027 Marks vs Percentile Benchmark -->
            <article class="edu-card-block" id="cmat-marks-vs-percentile">
              <div class="edu-block-header">
                <div class="edu-icon-badge">📊</div>
                <div>
                  <h3>CMAT 2027 Marks vs Percentile Benchmark (Out of 400)</h3>
                  <p>Scoring 335+ targets 99.9+ %ile (JBIMS), 305–334 targets 99.5+ %ile (SIMSREE), and 275–304 fetches 99.0+ %ile (GIM &amp; Somaiya)</p>
                </div>
              </div>

              <div class="edu-table-responsive">
                <table class="shiksha-data-table edu-benchmark-table">
                  <thead>
                    <tr>
                      <th>CMAT %ile Bracket</th>
                      <th>Expected Raw Score (400M)</th>
                      <th>Approx. Net Correct</th>
                      <th>Admission 2027 Target Colleges</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong style="color: #1D4ED8;">99.9+ %ile</strong></td>
                      <td><strong>335 – 365+ Marks</strong></td>
                      <td>84 – 92 Net Qs</td>
                      <td><a href="/colleges/jbims-mumbai" class="cat-table-link">JBIMS Mumbai (MMS / MSc Finance)</a>, <a href="/colleges/simsree-mumbai" class="cat-table-link">SIMSREE Mumbai</a></td>
                    </tr>
                    <tr>
                      <td><strong style="color: #1D4ED8;">99.5 – 99.8 %ile</strong></td>
                      <td><strong>305 – 334 Marks</strong></td>
                      <td>77 – 83 Net Qs</td>
                      <td><a href="/colleges/simsree-mumbai" class="cat-table-link">SIMSREE Mumbai</a>, <a href="/colleges/pumba-pune" class="cat-table-link">PUMBA Pune</a>, <a href="/colleges/gim-goa" class="cat-table-link">GIM Goa</a>, <a href="/colleges/kj-somaiya-mumbai" class="cat-table-link">K J Somaiya</a></td>
                    </tr>
                    <tr>
                      <td><strong style="color: #1D4ED8;">99.0 – 99.4 %ile</strong></td>
                      <td><strong>275 – 304 Marks</strong></td>
                      <td>69 – 76 Net Qs</td>
                      <td><a href="/colleges/gim-goa" class="cat-table-link">GIM Goa</a>, <a href="/colleges/kj-somaiya-mumbai" class="cat-table-link">K J Somaiya</a>, <a href="/colleges/great-lakes-chennai" class="cat-table-link">Great Lakes Chennai</a>, <a href="/colleges/welingkar-mumbai" class="cat-table-link">Welingkar Mumbai</a></td>
                    </tr>
                    <tr>
                      <td><strong>95.0 – 98.9 %ile</strong></td>
                      <td>245 – 274 Marks</td>
                      <td>62 – 68 Net Qs</td>
                      <td>Great Lakes Gurgaon, <a href="/colleges/nibm-pune" class="cat-table-link">NIBM Pune</a>, NIA Pune, Welingkar Bengaluru</td>
                    </tr>
                    <tr>
                      <td><strong>90.0 – 94.9 %ile</strong></td>
                      <td>210 – 244 Marks</td>
                      <td>53 – 61 Net Qs</td>
                      <td><a href="/colleges/bimtech-noida" class="cat-table-link">BIMTECH Noida</a>, NL Dalmia, SIESCOMS, BIMM Pune, XISS Ranchi</td>
                    </tr>
                    <tr>
                      <td><strong>80.0 – 89.9 %ile</strong></td>
                      <td>170 – 209 Marks</td>
                      <td>43 – 52 Net Qs</td>
                      <td><a href="/colleges/jaipuria-institute-of-management" class="cat-table-link">Jaipuria Noida/Lucknow</a>, <a href="/colleges/new-delhi-institute-of-management" class="cat-table-link">NDIM Delhi</a>, <a href="/colleges/xime-xavier-entrepreneurship-bengaluru" class="cat-table-link">XIME Blr</a>, ITM Mumbai</td>
                    </tr>
                    <tr>
                      <td><strong>70.0 – 79.9 %ile</strong></td>
                      <td>135 – 169 Marks</td>
                      <td>34 – 42 Net Qs</td>
                      <td>JIMS Rohini, SOIL Gurgaon, Alliance Blr, IPE Hyderabad</td>
                    </tr>
                    <tr>
                      <td><strong>50.0 – 69.9 %ile</strong></td>
                      <td>95 – 134 Marks</td>
                      <td>24 – 33 Net Qs</td>
                      <td>Regional AICTE PGDM Colleges &amp; Merit-Based Seats</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="tbl-sub-note" style="margin-top: 10px;">* Note: CMAT 2027 marks vs percentile cutoffs may shift by ±10–15 marks depending on Shift 1 / Shift 2 paper difficulty and total candidate volume.</p>
            </article>

            <!-- Shift Normalization & Formula -->
            <article class="edu-card-block" id="cmat-shift-normalization">
              <div class="edu-block-header">
                <div class="edu-icon-badge">📈</div>
                <div>
                  <h3>How NTA CMAT 2027 Percentile &amp; Shift Normalization Works</h3>
                  <p>Equipercentile normalization across Morning Shift 1 and Afternoon Shift 2</p>
                </div>
              </div>

              <div class="cat-formula-card">
                NTA Percentile = 100 × (Number of candidates in your shift with raw score ≤ your score) ÷ (Total candidates who appeared in that shift)
              </div>

              <p style="color: #475569; margin: 12px 0 0; line-height: 1.65;">
                NTA computes CMAT percentiles up to 7 decimal places. When CMAT is conducted in two shifts (Morning Shift 1 and Afternoon Shift 2), each candidate’s raw score out of 400 is first converted into a shift-wise NTA percentile score before generating the final All-India Merit List. This guarantees that scoring 285 in a tougher shift carries equivalent percentile weightage to scoring 295 in a slightly easier shift.
              </p>
            </article>

            <!-- Top MBA & PGDM Colleges Accepting CMAT 2027 -->
            <article class="edu-card-block" id="cmat-top-colleges">
              <div class="edu-block-header">
                <div class="edu-icon-badge">🏛️</div>
                <div>
                  <h3>Top MBA &amp; PGDM Colleges Accepting CMAT 2027 (Admission 2027)</h3>
                  <p>Percentile tiers, average CTC benchmarks, and regional hubs across Mumbai, Pune, Delhi NCR &amp; Bengaluru</p>
                </div>
              </div>

              <div class="edu-table-responsive">
                <table class="shiksha-data-table edu-benchmark-table">
                  <thead>
                    <tr>
                      <th>Tier &amp; Percentile</th>
                      <th>Avg CTC</th>
                      <th>Key Accepting B-Schools</th>
                      <th>Program Focus</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Tier 1: Ultra-High ROI MMS (99.5 – 99.99 %ile)</strong></td>
                      <td>₹18 – 28+ LPA</td>
                      <td><a href="/colleges/jbims-mumbai" class="cat-table-link">JBIMS Mumbai (99.9+)</a>, <a href="/colleges/simsree-mumbai" class="cat-table-link">SIMSREE Mumbai (99.7+)</a>, <a href="/colleges/pumba-pune" class="cat-table-link">PUMBA Pune (99.5+)</a></td>
                      <td><span class="badge-tier-1">Government-aided Maharashtra B-schools via MAH CAP All-India seats</span></td>
                    </tr>
                    <tr>
                      <td><strong>Tier 1.5: Premier Private PGDM (95.0 – 99.4 %ile)</strong></td>
                      <td>₹14 – 18 LPA</td>
                      <td><a href="/colleges/gim-goa" class="cat-table-link">GIM Goa (98+)</a>, <a href="/colleges/kj-somaiya-mumbai" class="cat-table-link">K J Somaiya (97+)</a>, <a href="/colleges/great-lakes-chennai" class="cat-table-link">Great Lakes Chennai &amp; Gurgaon (95+)</a>, <a href="/colleges/nibm-pune" class="cat-table-link">NIBM Pune (94+)</a>, NIA Pune</td>
                      <td><span class="badge-tier-2">Consulting, BFSI, Analytics &amp; FMCG flagship campuses</span></td>
                    </tr>
                    <tr>
                      <td><strong>Tier 2: High-ROI Metro PGDM (85.0 – 94.9 %ile)</strong></td>
                      <td>₹10.5 – 14 LPA</td>
                      <td><a href="/colleges/welingkar-mumbai" class="cat-table-link">Welingkar (Mumbai &amp; Blr)</a>, <a href="/colleges/bimtech-noida" class="cat-table-link">BIMTECH Greater Noida</a>, NL Dalmia Mumbai, SIESCOMS, XISS Ranchi, BIMM Pune</td>
                      <td><span class="badge-roi">Corporate-hub specializations in Finance, Marketing &amp; Analytics</span></td>
                    </tr>
                    <tr>
                      <td><strong>Tier 3: Accessible AICTE PGDM (70.0 – 84.9 %ile)</strong></td>
                      <td>₹8 – 11 LPA</td>
                      <td><a href="/colleges/jaipuria-institute-of-management" class="cat-table-link">Jaipuria (Noida/Lko/Jpr)</a>, <a href="/colleges/new-delhi-institute-of-management" class="cat-table-link">NDIM New Delhi</a>, JIMS Rohini, <a href="/colleges/xime-xavier-entrepreneurship-bengaluru" class="cat-table-link">XIME Blr</a>, ITM Navi Mumbai, IPE Hyderabad, SOIL Gurgaon</td>
                      <td><span class="badge-tier-2">Profile-based GD-PI rounds &amp; 2027 merit scholarships</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </article>

            <!-- How to Use in 5 Steps -->
            <article class="edu-card-block" id="cmat-how-to-use">
              <div class="edu-block-header">
                <div class="edu-icon-badge">📋</div>
                <div>
                  <h3>How to Use the CMAT 2027 Score Calculator (5 Steps)</h3>
                  <p>Calculate your +4 / −1 score out of 400 and check Shift 1 / Shift 2 normalization in seconds</p>
                </div>
              </div>

              <div class="edu-steps-grid">
                <div class="edu-step-card">
                  <span class="step-num">Step 01</span>
                  <h4>Open NTA CMAT 2027 Sheet</h4>
                  <p>Sign in at <strong>exams.nta.ac.in/CMAT</strong> or <strong>cmat.nta.nic.in</strong> and open your Candidate Response &amp; Answer Key sheet.</p>
                </div>
                <div class="edu-step-card">
                  <span class="step-num">Step 02</span>
                  <h4>Paste URL, HTML, or Manual</h4>
                  <p>Paste your response sheet link directly, copy-paste the HTML source (<kbd>Ctrl+U</kbd>), or tap <strong>Enter Marks Manually</strong>.</p>
                </div>
                <div class="edu-step-card">
                  <span class="step-num">Step 03</span>
                  <h4>Verify All 5 Sections</h4>
                  <p>Review your Correct (+4) and Wrong (−1) counts for QT &amp; DI, LR, LC, GA, and Innovation &amp; Entrepreneurship.</p>
                </div>
                <div class="edu-step-card">
                  <span class="step-num">Step 04</span>
                  <h4>Select Shift (1 or 2)</h4>
                  <p>Toggle between Overall, Shift 1 (Morning), and Shift 2 (Afternoon) on your scorecard for NTA shift normalization.</p>
                </div>
                <div class="edu-step-card">
                  <span class="step-num">Step 05</span>
                  <h4>Shortlist 2027 Colleges</h4>
                  <p>Use your predicted CMAT 2027 percentile to shortlist JBIMS, SIMSREE, GIM Goa, K J Somaiya, or Great Lakes.</p>
                </div>
              </div>
            </article>

            <!-- CMAT 2027 Frequently Asked Questions -->
            <article class="edu-card-block" id="cmat-faqs">
              <div class="edu-block-header">
                <div class="edu-icon-badge">❓</div>
                <div>
                  <h3>Frequently Asked Questions: CMAT 2027 Score &amp; Admission 2027</h3>
                  <p>Answers on NTA +4/−1 marking, response sheet checking, shift normalization, and B-school cutoffs</p>
                </div>
              </div>

              <div class="faq-accordion-list">
                <details class="faq-item" open>
                  <summary class="faq-question">How is the CMAT 2027 raw score calculated for MBA Admission 2027?</summary>
                  <div class="faq-answer">
                    CMAT 2027 consists of 100 multiple-choice questions across 5 sections (20 questions each) for a maximum of 400 marks. Each correct answer awards +4 marks, each wrong answer deducts −1 mark, and unattempted questions carry 0 marks. Your total score = <code>(Total Correct × 4) − (Total Wrong × 1)</code>.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">How do I use the CMAT 2027 Score Calculator with my NTA response sheet?</summary>
                  <div class="faq-answer">
                    Log in at <strong>exams.nta.ac.in/CMAT</strong> or <strong>cmat.nta.nic.in</strong> to open your official CMAT 2027 candidate response sheet and provisional answer key. Copy the response sheet URL (or press <kbd>Ctrl+U</kbd> to copy the HTML page source) and paste it into the CMAT 2027 Score Calculator above. You can also enter section-wise correct and wrong counts manually for instant results.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">What are the 5 sections in CMAT 2027 and their marks weightage?</summary>
                  <div class="faq-answer">
                    CMAT 2027 has 5 equally weighted sections of 20 questions and 80 marks each: Quantitative Techniques &amp; Data Interpretation (QT &amp; DI), Logical Reasoning (LR), Language Comprehension (LC), General Awareness (GA), and Innovation &amp; Entrepreneurship (I &amp; E). Total exam duration is 180 minutes (3 hours) with no sectional time limit.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">What CMAT 2027 score is needed for 99+ percentile and JBIMS/SIMSREE?</summary>
                  <div class="faq-answer">
                    Based on recent CMAT score-vs-percentile trends, a raw score of <strong>275–295+ out of 400</strong> typically yields a <strong>99.0+ percentile</strong>. For JBIMS Mumbai (99.9+ percentile), candidates usually need <strong>335–355+ marks</strong>, while SIMSREE Mumbai (99.7+ percentile) generally requires <strong>310–325+ marks</strong>.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">Which top MBA &amp; PGDM colleges accept CMAT 2027 for Admission 2027?</summary>
                  <div class="faq-answer">
                    Over 1,000 AICTE-approved B-schools accept CMAT 2027 scores for the 2027–29 intake, including JBIMS Mumbai, SIMSREE Mumbai, PUMBA Pune, GIM Goa, K J Somaiya Institute of Management, Great Lakes Institute of Management, Welingkar (Mumbai &amp; Bengaluru), NIBM Pune, NIA Pune, BIMTECH Greater Noida, Jaipuria, and XIME.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">What is a good CMAT 2027 score for 90 to 95 percentile?</summary>
                  <div class="faq-answer">
                    A score between <strong>210 and 240 marks</strong> out of 400 usually places candidates in the <strong>90.0 to 94.9 percentile</strong> bracket, while <strong>245 to 274 marks</strong> corresponds to roughly <strong>95.0 to 98.9 percentile</strong>. This score range opens shortlists at Great Lakes, Welingkar, BIMTECH, NL Dalmia, SIESCOMS, and Jaipuria.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">Does NTA apply normalization across CMAT 2027 Shift 1 and Shift 2?</summary>
                  <div class="faq-answer">
                    When NTA conducts CMAT across two shifts (Morning Shift 1 and Afternoon Shift 2), raw scores are converted into NTA Scores (percentiles) separately per shift and merged using normalization to ensure neither shift has an unfair difficulty advantage.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">How can I challenge the provisional CMAT 2027 answer key?</summary>
                  <div class="faq-answer">
                    After NTA releases the provisional CMAT 2027 answer key, candidates get a 2–3 day objection window on cmat.nta.nic.in. Select the Question ID you wish to challenge, upload supporting proof, and pay the non-refundable processing fee of <strong>INR 200 per question</strong>. Valid challenges are revised in the Final Answer Key.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">Is there any sectional cutoff in CMAT 2027?</summary>
                  <div class="faq-answer">
                    Unlike CAT or XAT, CMAT itself and the vast majority of CMAT-accepting colleges (including JBIMS, SIMSREE, GIM, and Great Lakes) consider only the overall CMAT percentile and raw score, with no rigid sectional cutoff requirement.
                  </div>
                </details>

                <details class="faq-item">
                  <summary class="faq-question">Can I get good MBA/PGDM Admission 2027 with 70–85 percentile in CMAT?</summary>
                  <div class="faq-answer">
                    Yes! Candidates scoring <strong>135 to 195 marks (70–85 percentile)</strong> can target high-ROI AICTE PGDM institutes such as NDIM New Delhi, Jaipuria Institute of Management, JIMS Rohini, ITM Navi Mumbai, SOIL Gurgaon, IPE Hyderabad, and PIBM Pune.
                  </div>
                </details>
              </div>
            </article>
          </div>
        </div>

        <!-- TAB 4: SNAP 2026 CALCULATOR -->
        <div class="tool-panel ${currentSub === 'snap' ? 'active' : ''}" id="panel-snap-calc">
          <div class="calculator-layout">
            <div class="calc-form-card">
              <div class="calc-header-flex">
                <div>
                  <h3 class="calc-card-title">SNAP 2026 Score to Percentile</h3>
                  <p class="calc-card-sub">60 Questions • 60 Minutes • +1 Correct, -0.25 Incorrect</p>
                </div>
              </div>

              <div class="inputs-row-2">
                <div class="form-field">
                  <label>General English (15 Qs)</label>
                  <input type="number" id="snapEngCorrect" min="0" max="15" value="12" placeholder="Correct" class="score-input" />
                  <input type="number" id="snapEngWrong" min="0" max="15" value="2" placeholder="Wrong" class="score-input" style="margin-top:6px;" />
                </div>
                <div class="form-field">
                  <label>Analytical &amp; Logical Reasoning (25 Qs)</label>
                  <input type="number" id="snapLrCorrect" min="0" max="25" value="20" placeholder="Correct" class="score-input" />
                  <input type="number" id="snapLrWrong" min="0" max="25" value="3" placeholder="Wrong" class="score-input" style="margin-top:6px;" />
                </div>
                <div class="form-field">
                  <label>Quant, Data Interpretation &amp; DS (20 Qs)</label>
                  <input type="number" id="snapQaCorrect" min="0" max="20" value="16" placeholder="Correct" class="score-input" />
                  <input type="number" id="snapQaWrong" min="0" max="20" value="2" placeholder="Wrong" class="score-input" style="margin-top:6px;" />
                </div>
              </div>

              <button class="btn-gradient-pill full-width-btn" id="btnCalculateSNAP" style="margin-top: 20px;">
                <span>Calculate SNAP Score &amp; SIBM Calls 🚀</span>
              </button>
            </div>

            <!-- SNAP Results -->
            <div class="calc-results-card" id="snapResultsCard">
              <div class="results-header">
                <span class="badge-tag">SNAP Projection</span>
                <h3 class="results-title">Projected SNAP Percentile</h3>
              </div>

              <div class="hero-score-badge">
                <div class="big-percentile" id="snapResPercentile">98.50 %ile</div>
                <div class="percentile-label">Estimated National Percentile</div>
              </div>

              <div class="score-summary-grid">
                <div class="summary-metric">
                  <div class="s-val text-blue" id="snapResTotal">42.75</div>
                  <div class="s-lbl">Raw Score / 60</div>
                </div>
              </div>

              <h4 class="breakdown-title">Symbiosis Institute Eligibility</h4>
              <div class="calls-list-box" id="snapCallsListBox">
                <!-- Dynamically populated -->
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 5: NMAT PREDICTOR -->
        <div class="tool-panel ${currentSub === 'nmat' ? 'active' : ''}" id="panel-nmat-calc">
          <div class="calculator-layout">
            <div class="calc-form-card">
              <div class="calc-header-flex">
                <div>
                  <h3 class="calc-card-title">NMAT by GMAC Scaled Score to Percentile</h3>
                  <p class="calc-card-sub">Max Score: 360 (108 Questions • Zero Negative Marking)</p>
                </div>
              </div>

              <div class="inputs-row-2">
                <div class="form-field">
                  <label>Language Skills Scaled Score (12 to 120)</label>
                  <input type="number" id="nmatLangScore" min="12" max="120" value="78" placeholder="Lang Score" class="score-input" />
                </div>
                <div class="form-field">
                  <label>Quantitative Skills Scaled Score (12 to 120)</label>
                  <input type="number" id="nmatQuantScore" min="12" max="120" value="76" placeholder="Quant Score" class="score-input" />
                </div>
                <div class="form-field">
                  <label>Logical Reasoning Scaled Score (12 to 120)</label>
                  <input type="number" id="nmatLrScore" min="12" max="120" value="77" placeholder="LR Score" class="score-input" />
                </div>
              </div>

              <button class="btn-gradient-pill full-width-btn" id="btnCalculateNMAT" style="margin-top: 20px;">
                <span>Predict NMIMS Mumbai Calls 🚀</span>
              </button>
            </div>

            <!-- NMAT Results -->
            <div class="calc-results-card" id="nmatResultsCard">
              <div class="results-header">
                <span class="badge-tag">NMAT Projection</span>
                <h3 class="results-title">Projected NMAT Percentile</h3>
              </div>

              <div class="hero-score-badge">
                <div class="big-percentile" id="nmatResPercentile">96.50 %ile</div>
                <div class="percentile-label">Estimated National Percentile</div>
              </div>

              <div class="score-summary-grid">
                <div class="summary-metric">
                  <div class="s-val text-blue" id="nmatResTotal">231</div>
                  <div class="s-lbl">Score / 360</div>
                </div>
              </div>

              <h4 class="breakdown-title">B-School Eligibility</h4>
              <div class="calls-list-box" id="nmatCallsListBox">
                <!-- Dynamically populated -->
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  `;
}
