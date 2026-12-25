import { DIRECT_ADMISSION_COLLEGES } from '../data/directAdmission2027Data.js';
import { getCollegesData } from '../data/collegesLoader.js';
import { sendLeadToCRM } from '../utils/crm.js';

const NCR_SUBCITIES = ['Delhi', 'Noida', 'Greater Noida', 'Ghaziabad', 'Faridabad', 'Gurugram'];

function trackEvent(eventName, params = {}) {
  try {
    if (typeof window !== 'undefined') {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
      }
      if (typeof window.fbq === 'function') {
        window.fbq('trackCustom', eventName, params);
      }
    }
  } catch (e) {
    // Ignore analytics errors
  }
}

function formatFee(fee) {
  if (fee === null || fee === undefined || fee === '' || Number(fee) <= 0) {
    return 'Contact counsellor';
  }
  return `₹${Number(fee)} Lakh`;
}

function formatAppFee(fee) {
  if (fee === null || fee === undefined || fee === '' || Number(fee) <= 0) {
    return 'Contact counsellor';
  }
  return `₹${Number(fee).toLocaleString('en-IN')}`;
}

function formatPackage(pkg) {
  if (pkg === null || pkg === undefined || pkg === '' || Number(pkg) <= 0) {
    return 'Contact counsellor';
  }
  return `₹${Number(pkg)} LPA`;
}

function isCouponValid(college) {
  if (!college.coupon_code || !String(college.coupon_code).trim()) return false;
  if (!college.coupon_expiry) return true;
  const today = new Date().toISOString().slice(0, 10);
  return String(college.coupon_expiry) >= today;
}

function getProgramFees(college) {
  if (Array.isArray(college.programs) && college.programs.length > 0) {
    return college.programs
      .map((p) => Number(p.total_fee))
      .filter((f) => !Number.isNaN(f) && f > 0);
  }
  const f = Number(college.total_fee);
  return !Number.isNaN(f) && f > 0 ? [f] : [];
}

function getMinFee(college) {
  const fees = getProgramFees(college);
  return fees.length > 0 ? Math.min(...fees) : Infinity;
}

function matchesBudget(college, budget) {
  if (!budget || budget === 'all') return true;
  const fees = getProgramFees(college);
  if (fees.length === 0) return false;
  if (budget === 'under-5') return fees.some((f) => f <= 5);
  if (budget === 'under-8') return fees.some((f) => f <= 8);
  if (budget === 'under-10') return fees.some((f) => f <= 10);
  if (budget === 'under-15') return fees.some((f) => f <= 15);
  if (budget === '15-plus') return fees.some((f) => f >= 15);
  return true;
}

function matchesProgram(college, program) {
  if (!program || program === 'all') return true;
  if (Array.isArray(college.programs) && college.programs.length > 0) {
    return college.programs.some(
      (p) => (p.type || p.name || '').toUpperCase().includes(program.toUpperCase())
    );
  }
  return false;
}

function getLocationOptions() {
  const regions = new Set(['All']);
  DIRECT_ADMISSION_COLLEGES.forEach((c) => {
    if (c.region) regions.add(c.region);
    else if (c.city) regions.add(c.city);
  });
  return Array.from(regions);
}

export function initDirectAdmission2027Interactions() {
  const pageEl = document.getElementById('da27Page');
  if (!pageEl) return;

  const state = {
    location: 'All',
    subcity: 'All',
    budget: 'all',
    program: 'all',
    exam: 'all',
    sort: 'fee-asc',
    q: '',
    college: ''
  };

  let existingSlugs = new Set();
  getCollegesData()
    .then((list) => {
      if (Array.isArray(list)) {
        existingSlugs = new Set(list.map((c) => c.slug).filter(Boolean));
      }
    })
    .catch(() => {});

  const els = {
    searchInput: document.getElementById('da27SearchInput'),
    heroCounsellingBtn: document.getElementById('da27HeroCounsellingBtn'),
    locationTabs: document.getElementById('da27LocationTabs'),
    subcityRow: document.getElementById('da27SubcityRow'),
    budgetFilter: document.getElementById('da27BudgetFilter'),
    programFilter: document.getElementById('da27ProgramFilter'),
    examFilter: document.getElementById('da27ExamFilter'),
    sortSelect: document.getElementById('da27SortSelect'),
    clearBtn: document.getElementById('da27ClearFiltersBtn'),
    resultCount: document.getElementById('da27ResultCount'),
    mobileResultCount: document.getElementById('da27MobileResultCount'),
    listingContainer: document.getElementById('da27ListingContainer'),
    mobileSheet: document.getElementById('da27MobileSheet'),
    openMobileFiltersBtn: document.getElementById('da27OpenMobileFiltersBtn'),
    closeMobileSheetBtn: document.getElementById('da27CloseMobileSheetBtn'),
    mobileLocation: document.getElementById('da27MobileLocation'),
    mobileSubcityWrap: document.getElementById('da27MobileSubcityWrap'),
    mobileSubcity: document.getElementById('da27MobileSubcity'),
    mobileBudget: document.getElementById('da27MobileBudget'),
    mobileProgram: document.getElementById('da27MobileProgram'),
    mobileExam: document.getElementById('da27MobileExam'),
    mobileSort: document.getElementById('da27MobileSort'),
    mobileClearBtn: document.getElementById('da27MobileClearBtn'),
    mobileApplyBtn: document.getElementById('da27MobileApplyBtn'),
    drawerBackdrop: document.getElementById('da27DrawerBackdrop'),
    drawerPanel: document.getElementById('da27DrawerPanel'),
    faqList: document.getElementById('da27FaqList'),
    counsellingSection: document.getElementById('da27CounsellingSection'),
    counsellingForm: document.getElementById('da27CounsellingForm'),
    formCollegeInput: document.getElementById('da27FormCollege'),
    prefilledBanner: document.getElementById('da27PrefilledCollegeBanner'),
    formStatus: document.getElementById('da27FormStatus')
  };

  function readStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    state.location = params.get('location') || 'All';
    state.subcity = params.get('subcity') || 'All';
    state.budget = params.get('budget') || 'all';
    state.program = params.get('program') || 'all';
    state.exam = params.get('exam') || 'all';
    state.sort = params.get('sort') || 'fee-asc';
    state.q = params.get('q') || '';
    state.college = params.get('college') || '';
  }

  function writeStateToUrl(push = false) {
    const params = new URLSearchParams();
    if (state.location && state.location !== 'All') params.set('location', state.location);
    if (state.location === 'Delhi NCR' && state.subcity && state.subcity !== 'All') {
      params.set('subcity', state.subcity);
    }
    if (state.budget !== 'all') params.set('budget', state.budget);
    if (state.program !== 'all') params.set('program', state.program);
    if (state.exam !== 'all') params.set('exam', state.exam);
    if (state.sort !== 'fee-asc') params.set('sort', state.sort);
    if (state.q.trim()) params.set('q', state.q.trim());
    if (state.college) params.set('college', state.college);

    const qs = params.toString();
    const newUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}`;
    if (push) {
      window.history.pushState({ ...state }, '', newUrl);
    } else {
      window.history.replaceState({ ...state }, '', newUrl);
    }
  }

  function syncControlsToState() {
    if (els.searchInput) els.searchInput.value = state.q;
    if (els.budgetFilter) els.budgetFilter.value = state.budget;
    if (els.programFilter) els.programFilter.value = state.program;
    if (els.examFilter) els.examFilter.value = state.exam;
    if (els.sortSelect) els.sortSelect.value = state.sort;

    if (els.mobileLocation) els.mobileLocation.value = state.location;
    if (els.mobileSubcity) els.mobileSubcity.value = state.subcity;
    if (els.mobileBudget) els.mobileBudget.value = state.budget;
    if (els.mobileProgram) els.mobileProgram.value = state.program;
    if (els.mobileExam) els.mobileExam.value = state.exam;
    if (els.mobileSort) els.mobileSort.value = state.sort;
    if (els.mobileSubcityWrap) {
      els.mobileSubcityWrap.style.display = state.location === 'Delhi NCR' ? 'block' : 'none';
    }
  }

  function renderLocationTabs() {
    const locations = getLocationOptions();
    if (els.locationTabs) {
      els.locationTabs.innerHTML = locations
        .map(
          (loc) => `
          <button
            type="button"
            class="da27-tab-btn ${state.location === loc ? 'active' : ''}"
            data-location="${loc}"
            role="tab"
            aria-selected="${state.location === loc}"
          >${loc}</button>
        `
        )
        .join('');
    }

    if (els.mobileLocation) {
      els.mobileLocation.innerHTML = locations
        .map((loc) => `<option value="${loc}">${loc}</option>`)
        .join('');
    }

    if (els.subcityRow) {
      if (state.location === 'Delhi NCR') {
        els.subcityRow.style.display = 'flex';
        els.subcityRow.innerHTML = `
          <span class="da27-subcity-label">NCR Sub-cities:</span>
          ${['All', ...NCR_SUBCITIES]
            .map(
              (sc) => `
              <button
                type="button"
                class="da27-subcity-btn ${state.subcity === sc ? 'active' : ''}"
                data-subcity="${sc}"
              >${sc}</button>
            `
            )
            .join('')}
        `;
      } else {
        els.subcityRow.style.display = 'none';
        els.subcityRow.innerHTML = '';
      }
    }

    if (els.mobileSubcity) {
      els.mobileSubcity.innerHTML = ['All', ...NCR_SUBCITIES]
        .map((sc) => `<option value="${sc}">${sc}</option>`)
        .join('');
    }
  }

  function getFilteredColleges() {
    const qLower = state.q.trim().toLowerCase();
    const filtered = DIRECT_ADMISSION_COLLEGES.filter((c) => {
      if (qLower && !c.name.toLowerCase().includes(qLower)) return false;
      if (state.location !== 'All') {
        const region = c.region || c.city;
        if (region !== state.location) return false;
        if (state.location === 'Delhi NCR' && state.subcity !== 'All' && c.city !== state.subcity) {
          return false;
        }
      }
      if (!matchesBudget(c, state.budget)) return false;
      if (!matchesProgram(c, state.program)) return false;
      if (state.exam !== 'all') {
        const exams = Array.isArray(c.accepted_exams) ? c.accepted_exams : [];
        if (!exams.some((e) => e.toUpperCase() === state.exam.toUpperCase())) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (state.sort === 'pkg-desc') {
        return (Number(b.average_package) || 0) - (Number(a.average_package) || 0);
      }
      if (state.sort === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      return getMinFee(a) - getMinFee(b);
    });

    return filtered;
  }

  function renderListing() {
    const list = getFilteredColleges();
    const countText = `${list.length} ${list.length === 1 ? 'college' : 'colleges'} found`;
    if (els.resultCount) els.resultCount.textContent = countText;
    if (els.mobileResultCount) els.mobileResultCount.textContent = countText;

    if (!els.listingContainer) return;

    if (list.length === 0) {
      els.listingContainer.innerHTML = `
        <div class="da27-empty-state">
          <h3>No colleges match your selected filters</h3>
          <p>Try clearing one or more filters or broadening your budget/location selection.</p>
          <button type="button" id="da27EmptyClearBtn" class="da27-btn-primary">Clear all filters</button>
        </div>
      `;
      const emptyBtn = document.getElementById('da27EmptyClearBtn');
      if (emptyBtn) emptyBtn.addEventListener('click', clearAllFilters);
      return;
    }

    const grouped = new Map();
    list.forEach((c) => {
      const city = c.city || 'Other';
      if (!grouped.has(city)) grouped.set(city, []);
      grouped.get(city).push(c);
    });

    let html = '';
    grouped.forEach((colleges, city) => {
      html += `
        <div class="da27-city-group">
          <h2 class="da27-city-heading">
            <span>${city}</span>
            <span class="da27-city-count">${colleges.length} ${colleges.length === 1 ? 'College' : 'Colleges'}</span>
          </h2>
          <div class="da27-cards-grid">
            ${colleges.map((c) => renderCardHtml(c)).join('')}
          </div>
        </div>
      `;
    });

    els.listingContainer.innerHTML = html;
  }

  function renderCardHtml(c) {
    const initials = c.name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();

    const programText =
      Array.isArray(c.programs) && c.programs.length > 0
        ? c.programs.map((p) => `${p.name} (${p.fee_display || formatFee(p.total_fee)})`).join(' • ')
        : 'Contact counsellor';

    const minFee = getMinFee(c);
    const feeDisplay = minFee === Infinity ? 'Contact counsellor' : formatFee(minFee);
    const pkgDisplay = formatPackage(c.average_package);

    return `
      <article class="da27-card" data-slug="${c.slug}" tabindex="0" role="button" aria-label="View details for ${c.name}">
        <div class="da27-card-head">
          ${
            c.logo
              ? `<img src="${c.logo}" alt="${c.name} logo" class="da27-card-logo" loading="lazy" />`
              : `<div class="da27-card-logo" aria-hidden="true">${initials}</div>`
          }
          <div>
            <h3 class="da27-card-title">${c.name}</h3>
            <div class="da27-card-city">${c.city}${c.region && c.region !== c.city ? `, ${c.region}` : ''}</div>
          </div>
        </div>
        <div class="da27-card-programs">
          <strong>Programs:</strong> ${programText}
        </div>
        <div class="da27-card-metrics">
          <div>
            <div class="da27-metric-label">Total Fee (from)</div>
            <div class="da27-metric-val">${feeDisplay}</div>
          </div>
          <div>
            <div class="da27-metric-label">Avg. Package</div>
            <div class="da27-metric-val">${pkgDisplay}</div>
          </div>
        </div>
        <div class="da27-card-actions">
          <button type="button" class="da27-btn-primary da27-apply-btn" data-slug="${c.slug}">Apply Now</button>
          <button type="button" class="da27-btn-outline da27-details-btn" data-slug="${c.slug}">Details</button>
        </div>
      </article>
    `;
  }

  function openLeadGate(college, actionType) {
    const backdrop = document.getElementById('da27GateModalBackdrop');
    const sub = document.getElementById('da27GateModalSub');
    const form = document.getElementById('da27GateForm');
    const successBox = document.getElementById('da27GateSuccessBox');
    const statusEl = document.getElementById('da27GateStatus');
    if (!backdrop || !form || !successBox) return;

    form.dataset.collegeName = college.name;
    form.dataset.actionType = actionType;
    if (sub) sub.textContent = `${college.name} — ${actionType}`;
    form.style.display = 'block';
    successBox.style.display = 'none';
    if (statusEl) statusEl.textContent = '';

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
  }

  function closeLeadGate() {
    const backdrop = document.getElementById('da27GateModalBackdrop');
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('da27GateCloseBtn')?.addEventListener('click', closeLeadGate);
  document.getElementById('da27GateModalBackdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'da27GateModalBackdrop') closeLeadGate();
  });

  document.getElementById('da27GateForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const collegeName = form.dataset.collegeName || '';
    const actionType = form.dataset.actionType || 'Apply Now';
    const name = document.getElementById('da27GateName')?.value.trim();
    const phone = document.getElementById('da27GatePhone')?.value.trim();
    const email = document.getElementById('da27GateEmail')?.value.trim();
    const location = document.getElementById('da27GateLocation')?.value.trim();
    const statusEl = document.getElementById('da27GateStatus');
    const submitBtn = document.getElementById('da27GateSubmitBtn');

    if (submitBtn) submitBtn.disabled = true;
    if (statusEl) {
      statusEl.style.color = '#475569';
      statusEl.textContent = 'Submitting your details...';
    }

    await sendLeadToCRM({
      name,
      phone,
      email,
      form_name: `Direct Admission 2027 - ${actionType}`,
      source: `Direct Admission 2027 - ${collegeName}`,
      message: `College: ${collegeName} | Action: ${actionType} | Location: ${location}`,
      custom_fields: {
        college: collegeName,
        action: actionType,
        location
      }
    });

    trackEvent('da27_gate_lead_submit', {
      college_name: collegeName,
      action_type: actionType,
      location
    });

    if (submitBtn) submitBtn.disabled = false;
    form.style.display = 'none';
    const successBox = document.getElementById('da27GateSuccessBox');
    const waBtn = document.getElementById('da27GateWhatsappBtn');
    if (waBtn) {
      const waText = encodeURIComponent(
        `Hi, I am ${name} from ${location}. I just submitted my details for ${collegeName} (${actionType}). Please share the application form link and coupon code.`
      );
      waBtn.href = `https://wa.me/919560020771?text=${waText}`;
    }
    if (successBox) successBox.style.display = 'block';
  });

  function handleApplyClick(college) {
    trackEvent('da27_apply_now_click', {
      college_name: college.name,
      college_slug: college.slug,
      city: college.city
    });
    openLeadGate(college, 'Apply Now');
  }

  function prefillCounsellingForm(collegeName) {
    if (els.formCollegeInput) els.formCollegeInput.value = collegeName || '';
    if (els.prefilledBanner) {
      if (collegeName) {
        els.prefilledBanner.style.display = 'block';
        els.prefilledBanner.textContent = `Applying / Counselling for: ${collegeName}`;
      } else {
        els.prefilledBanner.style.display = 'none';
      }
    }
    if (els.counsellingSection) {
      els.counsellingSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function openDrawer(slug, pushHistory = true) {
    const college = DIRECT_ADMISSION_COLLEGES.find((c) => c.slug === slug);
    if (!college || !els.drawerBackdrop || !els.drawerPanel) return;

    state.college = slug;
    if (pushHistory) writeStateToUrl(true);

    const hasCoupon = isCouponValid(college);
    const hasFullPage = existingSlugs.has(college.slug);
    const programsHtml =
      Array.isArray(college.programs) && college.programs.length > 0
        ? `
        <table class="da27-drawer-table">
          <thead><tr><th>Program</th><th>Total Fee</th></tr></thead>
          <tbody>
            ${college.programs
              .map((p) => `<tr><td>${p.name}</td><td><strong>${p.fee_display || formatFee(p.total_fee)}</strong></td></tr>`)
              .join('')}
          </tbody>
        </table>
      `
        : `<p>Contact counsellor for program &amp; fee details.</p>`;

    const uspHtml =
      Array.isArray(college.usp) && college.usp.length > 0
        ? `<ul style="margin:0;padding-left:18px;line-height:1.6;">${college.usp.map((u) => `<li>${u}</li>`).join('')}</ul>`
        : `<p>Contact counsellor for key highlights.</p>`;

    const examsText =
      Array.isArray(college.accepted_exams) && college.accepted_exams.length > 0
        ? college.accepted_exams.join(', ')
        : 'Contact counsellor';

    els.drawerPanel.innerHTML = `
      <div class="da27-drawer-top">
        <div>
          <h2 id="da27DrawerTitle" style="margin:0 0 4px;font-size:1.25rem;font-weight:800;">${college.name}</h2>
          <div style="font-size:0.88rem;color:#475569;font-weight:600;">
            ${college.city}${college.approvals ? ` • ${college.approvals}` : ''}
          </div>
        </div>
        <button type="button" id="da27DrawerCloseBtn" class="da27-drawer-close" aria-label="Close details">&times;</button>
      </div>

      <div class="da27-drawer-section">
        <h4>Programs &amp; Total Fee</h4>
        ${programsHtml}
      </div>

      <div class="da27-drawer-section">
        <h4>Application Cost</h4>
        <p style="margin:0;font-weight:700;">${formatAppFee(college.application_fee)}</p>
      </div>

      <div class="da27-drawer-section">
        <h4>Placements${college.placement_year ? ` (${college.placement_year})` : ''}</h4>
        <div class="da27-card-metrics">
          <div>
            <div class="da27-metric-label">Average Package</div>
            <div class="da27-metric-val">${formatPackage(college.average_package)}</div>
          </div>
          <div>
            <div class="da27-metric-label">Highest Package</div>
            <div class="da27-metric-val">${formatPackage(college.highest_package)}</div>
          </div>
        </div>
      </div>

      <div class="da27-drawer-section">
        <h4>Key Highlights (USPs)</h4>
        ${uspHtml}
      </div>

      ${
        college.why_join
          ? `<div class="da27-drawer-section"><h4>Why Join ${college.name}?</h4><p style="margin:0;line-height:1.55;">${college.why_join}</p></div>`
          : ''
      }

      ${
        college.famous_for
          ? `<div class="da27-drawer-section"><h4>Famous For (Specializations)</h4><p style="margin:0;font-weight:600;color:#5520C9;">${college.famous_for}</p></div>`
          : ''
      }

      <div class="da27-drawer-section">
        <h4>Eligibility &amp; Accepted Exams</h4>
        <p style="margin:0 0 6px;"><strong>Eligibility:</strong> ${college.eligibility || 'Contact counsellor'}</p>
        <p style="margin:0;"><strong>Accepted Exams:</strong> ${examsText}</p>
      </div>

      ${
        college.last_date
          ? `<div class="da27-drawer-section"><h4>Last Date to Apply</h4><p style="margin:0;font-weight:700;color:#B91C1C;">${college.last_date}</p></div>`
          : ''
      }

      ${
        hasCoupon
          ? `
        <div class="da27-coupon-box" id="da27CouponBox">
          <button type="button" id="da27RevealCouponBtn" class="da27-btn-outline" style="width:100%;">Get Coupon Code</button>
          <div id="da27CouponDetails" style="display:none;">
            <div style="font-size:0.84rem;font-weight:700;color:#5520C9;">${college.coupon_benefit || 'Application Fee Discount'}</div>
            <div class="da27-coupon-code-row">
              <span class="da27-coupon-code">${college.coupon_code}</span>
              <button type="button" id="da27CopyCouponBtn" class="da27-btn-primary" style="flex:0 0 auto;padding:6px 12px;font-size:0.82rem;">Copy</button>
            </div>
            ${college.coupon_expiry ? `<div style="font-size:0.78rem;color:#475569;margin-top:6px;">Valid till: ${college.coupon_expiry}</div>` : ''}
          </div>
        </div>
      `
          : ''
      }

      <div style="display:flex;flex-direction:column;gap:10px;margin-top:auto;padding-top:12px;">
        <button type="button" id="da27DrawerApplyBtn" class="da27-btn-primary" style="padding:12px;">Apply Now</button>
        ${
          hasFullPage
            ? `<a href="/colleges/${college.slug}" class="da27-btn-outline" style="text-align:center;text-decoration:none;">View Full College Profile</a>`
            : ''
        }
      </div>
    `;

    els.drawerBackdrop.classList.add('open');
    els.drawerBackdrop.setAttribute('aria-hidden', 'false');

    document.getElementById('da27DrawerCloseBtn')?.addEventListener('click', () => closeDrawer(true));
    document.getElementById('da27DrawerApplyBtn')?.addEventListener('click', () => handleApplyClick(college));

    const revealBtn = document.getElementById('da27RevealCouponBtn');
    if (revealBtn) {
      revealBtn.addEventListener('click', () => {
        trackEvent('da27_get_coupon_click', {
          college_name: college.name,
          coupon_code: college.coupon_code
        });
        openLeadGate(college, 'Get Coupon Code');
      });
    }
  }

  function closeDrawer(updateUrl = true) {
    if (!els.drawerBackdrop) return;
    els.drawerBackdrop.classList.remove('open');
    els.drawerBackdrop.setAttribute('aria-hidden', 'true');
    state.college = '';
    if (updateUrl) writeStateToUrl(false);
  }

  function clearAllFilters() {
    state.location = 'All';
    state.subcity = 'All';
    state.budget = 'all';
    state.program = 'all';
    state.exam = 'all';
    state.sort = 'fee-asc';
    state.q = '';
    writeStateToUrl(false);
    renderLocationTabs();
    syncControlsToState();
    renderListing();
  }

  // Event Listeners
  els.searchInput?.addEventListener('input', (e) => {
    state.q = e.target.value;
    writeStateToUrl(false);
    renderListing();
  });

  els.heroCounsellingBtn?.addEventListener('click', () => {
    prefillCounsellingForm('');
  });

  els.locationTabs?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-location]');
    if (!btn) return;
    state.location = btn.getAttribute('data-location');
    state.subcity = 'All';
    writeStateToUrl(false);
    renderLocationTabs();
    syncControlsToState();
    renderListing();
  });

  els.subcityRow?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-subcity]');
    if (!btn) return;
    state.subcity = btn.getAttribute('data-subcity');
    writeStateToUrl(false);
    renderLocationTabs();
    syncControlsToState();
    renderListing();
  });

  [
    [els.budgetFilter, 'budget'],
    [els.programFilter, 'program'],
    [els.examFilter, 'exam'],
    [els.sortSelect, 'sort']
  ].forEach(([el, key]) => {
    el?.addEventListener('change', (e) => {
      state[key] = e.target.value;
      writeStateToUrl(false);
      syncControlsToState();
      renderListing();
    });
  });

  els.clearBtn?.addEventListener('click', clearAllFilters);

  // Mobile Bottom Sheet
  els.openMobileFiltersBtn?.addEventListener('click', () => {
    els.mobileSheet?.classList.add('open');
    els.mobileSheet?.setAttribute('aria-hidden', 'false');
  });

  const closeMobileSheet = () => {
    els.mobileSheet?.classList.remove('open');
    els.mobileSheet?.setAttribute('aria-hidden', 'true');
  };

  els.closeMobileSheetBtn?.addEventListener('click', closeMobileSheet);
  els.mobileSheet?.addEventListener('click', (e) => {
    if (e.target === els.mobileSheet) closeMobileSheet();
  });

  els.mobileLocation?.addEventListener('change', (e) => {
    if (els.mobileSubcityWrap) {
      els.mobileSubcityWrap.style.display = e.target.value === 'Delhi NCR' ? 'block' : 'none';
    }
  });

  els.mobileClearBtn?.addEventListener('click', () => {
    clearAllFilters();
    closeMobileSheet();
  });

  els.mobileApplyBtn?.addEventListener('click', () => {
    state.location = els.mobileLocation?.value || 'All';
    state.subcity = state.location === 'Delhi NCR' ? els.mobileSubcity?.value || 'All' : 'All';
    state.budget = els.mobileBudget?.value || 'all';
    state.program = els.mobileProgram?.value || 'all';
    state.exam = els.mobileExam?.value || 'all';
    state.sort = els.mobileSort?.value || 'fee-asc';
    writeStateToUrl(false);
    renderLocationTabs();
    syncControlsToState();
    renderListing();
    closeMobileSheet();
  });

  // Card clicks
  els.listingContainer?.addEventListener('click', (e) => {
    const applyBtn = e.target.closest('.da27-apply-btn');
    if (applyBtn) {
      e.stopPropagation();
      const slug = applyBtn.getAttribute('data-slug');
      const college = DIRECT_ADMISSION_COLLEGES.find((c) => c.slug === slug);
      if (college) handleApplyClick(college);
      return;
    }

    const card = e.target.closest('.da27-card');
    if (card) {
      const slug = card.getAttribute('data-slug');
      if (slug) openDrawer(slug, true);
    }
  });

  // Drawer close via backdrop or Esc
  els.drawerBackdrop?.addEventListener('click', (e) => {
    if (e.target === els.drawerBackdrop) closeDrawer(true);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && els.drawerBackdrop?.classList.contains('open')) {
      closeDrawer(true);
    }
  });

  window.addEventListener('popstate', () => {
    readStateFromUrl();
    renderLocationTabs();
    syncControlsToState();
    renderListing();
    if (state.college) {
      openDrawer(state.college, false);
    } else {
      closeDrawer(false);
    }
  });

  // FAQ Accordion
  els.faqList?.addEventListener('click', (e) => {
    const qBtn = e.target.closest('.da27-faq-q');
    if (!qBtn) return;
    const item = qBtn.closest('.da27-faq-item');
    if (!item) return;
    const isOpen = item.classList.toggle('open');
    qBtn.setAttribute('aria-expanded', String(isOpen));
    const icon = qBtn.querySelector('span[aria-hidden="true"]');
    if (icon) icon.textContent = isOpen ? '−' : '+';
  });

  // Counselling Form Submit
  els.counsellingForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('da27LeadName')?.value.trim();
    const phone = document.getElementById('da27LeadPhone')?.value.trim();
    const email = document.getElementById('da27LeadEmail')?.value.trim();
    const city = document.getElementById('da27LeadCity')?.value;
    const budget = document.getElementById('da27LeadBudget')?.value;
    const college = els.formCollegeInput?.value || '';

    if (els.formStatus) {
      els.formStatus.style.color = '#475569';
      els.formStatus.textContent = 'Submitting your request...';
    }

    const res = await sendLeadToCRM({
      name,
      phone,
      email,
      form_name: 'Direct MBA Admission 2027 Counselling',
      source: 'Direct Admission 2027 Page',
      message: `Preferred City: ${city} | Budget: ${budget}${college ? ` | College: ${college}` : ''}`,
      custom_fields: { preferred_city: city, budget, college }
    });

    trackEvent('da27_counselling_form_submit', {
      preferred_city: city,
      budget,
      college: college || 'General'
    });

    if (res && res.success) {
      if (els.formStatus) {
        els.formStatus.style.color = '#15803D';
        els.formStatus.textContent = 'Thank you! Our admission counsellor will contact you shortly.';
      }
      els.counsellingForm.reset();
      if (els.prefilledBanner) els.prefilledBanner.style.display = 'none';
    } else {
      if (els.formStatus) {
        els.formStatus.style.color = '#B91C1C';
        els.formStatus.textContent = 'Could not submit right now. Please try again or call +91 88001 26446.';
      }
    }
  });

  // Initial render
  readStateFromUrl();
  renderLocationTabs();
  syncControlsToState();
  renderListing();
  if (state.college) {
    openDrawer(state.college, false);
  }
}
