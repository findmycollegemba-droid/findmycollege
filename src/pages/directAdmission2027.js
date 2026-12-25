import '../directAdmission2027.css';
import {
  DIRECT_ADMISSION_COLLEGES,
  DIRECT_ADMISSION_STEPS,
  DIRECT_ADMISSION_FAQS
} from '../data/directAdmission2027Data.js';

export function renderDirectAdmission2027Page() {
  const cities = Array.from(new Set(DIRECT_ADMISSION_COLLEGES.map((c) => c.city).filter(Boolean)));

  return `
    <div class="da27-page" id="da27Page">
      <!-- 1. Hero -->
      <section class="da27-hero">
        <div class="da27-container">
          <nav class="da27-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Direct MBA / PGDM Admission 2027</span>
          </nav>
          <h1>Direct MBA / PGDM Admission 2027</h1>
          <p class="da27-hero-sub">
            Compare verified MBA &amp; PGDM colleges by city, total course fee, accepted exams, and placement records for the 2027 intake.
          </p>
          <div class="da27-hero-actions">
            <div class="da27-search-wrap">
              <span class="da27-search-icon" aria-hidden="true">🔍</span>
              <input
                type="search"
                id="da27SearchInput"
                class="da27-search-input"
                placeholder="Search college name..."
                aria-label="Search college name"
              />
            </div>
            <button type="button" id="da27HeroCounsellingBtn" class="da27-btn-counselling">
              Free Counselling
            </button>
          </div>
        </div>
      </section>

      <!-- 2. Sticky Filter Bar -->
      <div class="da27-filter-bar" id="da27FilterBar">
        <div class="da27-container">
          <!-- Desktop Filters -->
          <div class="da27-filter-desktop">
            <div class="da27-location-tabs" id="da27LocationTabs" role="tablist" aria-label="Filter by location"></div>
            <div class="da27-subcity-row" id="da27SubcityRow" style="display:none;"></div>
            <div class="da27-controls-row">
              <select id="da27BudgetFilter" class="da27-select" aria-label="Filter by budget">
                <option value="all">Budget: All</option>
                <option value="under-5">Under ₹5 Lakh</option>
                <option value="under-8">Under ₹8 Lakh</option>
                <option value="under-10">Under ₹10 Lakh</option>
                <option value="under-15">Under ₹15 Lakh</option>
                <option value="15-plus">₹15 Lakh and above</option>
              </select>

              <select id="da27ProgramFilter" class="da27-select" aria-label="Filter by program">
                <option value="all">Program: All</option>
                <option value="MBA">MBA</option>
                <option value="PGDM">PGDM</option>
              </select>

              <select id="da27ExamFilter" class="da27-select" aria-label="Filter by accepted exam">
                <option value="all">Accepted Exam: All</option>
                <option value="CAT">CAT</option>
                <option value="XAT">XAT</option>
                <option value="CMAT">CMAT</option>
                <option value="MAT">MAT</option>
                <option value="SNAP">SNAP</option>
                <option value="NMAT">NMAT</option>
                <option value="GMAT">GMAT</option>
              </select>

              <select id="da27SortSelect" class="da27-select" aria-label="Sort colleges">
                <option value="fee-asc">Sort: Fee (Low to High)</option>
                <option value="pkg-desc">Sort: Average Package (High to Low)</option>
                <option value="name-asc">Sort: Name (A–Z)</option>
              </select>

              <button type="button" id="da27ClearFiltersBtn" class="da27-clear-btn">Clear all</button>
              <span class="da27-result-count" id="da27ResultCount" aria-live="polite"></span>
            </div>
          </div>

          <!-- Mobile Filter Trigger -->
          <div class="da27-mobile-filter-trigger">
            <button type="button" id="da27OpenMobileFiltersBtn" class="da27-btn-outline">
              Filters &amp; Sort
            </button>
            <span class="da27-result-count" id="da27MobileResultCount"></span>
          </div>
        </div>
      </div>

      <!-- Mobile Bottom Sheet -->
      <div class="da27-sheet-backdrop" id="da27MobileSheet" aria-hidden="true">
        <div class="da27-sheet-panel" role="dialog" aria-modal="true" aria-label="Filter Colleges">
          <div class="da27-sheet-header">
            <h3>Filter &amp; Sort Colleges</h3>
            <button type="button" id="da27CloseMobileSheetBtn" class="da27-drawer-close" aria-label="Close filters">&times;</button>
          </div>
          <div class="da27-sheet-group">
            <label for="da27MobileLocation">City / Region</label>
            <select id="da27MobileLocation" class="da27-select"></select>
          </div>
          <div class="da27-sheet-group" id="da27MobileSubcityWrap" style="display:none;">
            <label for="da27MobileSubcity">Delhi NCR Sub-city</label>
            <select id="da27MobileSubcity" class="da27-select"></select>
          </div>
          <div class="da27-sheet-group">
            <label for="da27MobileBudget">Budget (Total Course Fee)</label>
            <select id="da27MobileBudget" class="da27-select">
              <option value="all">All</option>
              <option value="under-5">Under ₹5 Lakh</option>
              <option value="under-8">Under ₹8 Lakh</option>
              <option value="under-10">Under ₹10 Lakh</option>
              <option value="under-15">Under ₹15 Lakh</option>
              <option value="15-plus">₹15 Lakh and above</option>
            </select>
          </div>
          <div class="da27-sheet-group">
            <label for="da27MobileProgram">Program</label>
            <select id="da27MobileProgram" class="da27-select">
              <option value="all">All</option>
              <option value="MBA">MBA</option>
              <option value="PGDM">PGDM</option>
            </select>
          </div>
          <div class="da27-sheet-group">
            <label for="da27MobileExam">Accepted Exam</label>
            <select id="da27MobileExam" class="da27-select">
              <option value="all">All</option>
              <option value="CAT">CAT</option>
              <option value="XAT">XAT</option>
              <option value="CMAT">CMAT</option>
              <option value="MAT">MAT</option>
              <option value="SNAP">SNAP</option>
              <option value="NMAT">NMAT</option>
              <option value="GMAT">GMAT</option>
            </select>
          </div>
          <div class="da27-sheet-group">
            <label for="da27MobileSort">Sort By</label>
            <select id="da27MobileSort" class="da27-select">
              <option value="fee-asc">Fee (Low to High)</option>
              <option value="pkg-desc">Average Package (High to Low)</option>
              <option value="name-asc">Name (A–Z)</option>
            </select>
          </div>
          <div style="display:flex;gap:10px;margin-top:18px;">
            <button type="button" id="da27MobileClearBtn" class="da27-clear-btn" style="flex:1;">Clear all</button>
            <button type="button" id="da27MobileApplyBtn" class="da27-btn-primary" style="flex:2;">Show Results</button>
          </div>
        </div>
      </div>

      <!-- 3. College Listing -->
      <section class="da27-listing-section">
        <div class="da27-container" id="da27ListingContainer">
          <!-- Populated by directAdmission2027Interactions.js -->
        </div>
      </section>

      <!-- 4. Direct Admission Process -->
      <section class="da27-section">
        <div class="da27-container">
          <h2 class="da27-section-title">Direct Admission Process (4 Simple Steps)</h2>
          <p class="da27-section-sub">Follow these steps to apply for MBA / PGDM Admission 2027.</p>
          <div class="da27-steps-grid">
            ${DIRECT_ADMISSION_STEPS.map((s) => `
              <div class="da27-step-card">
                <div class="da27-step-num">${s.step}</div>
                <h3>${s.title}</h3>
                <p>${s.description}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 5. FAQ Accordion -->
      <section class="da27-section">
        <div class="da27-container">
          <h2 class="da27-section-title">Frequently Asked Questions</h2>
          <p class="da27-section-sub">Common questions about Direct MBA / PGDM Admission 2027.</p>
          <div class="da27-faq-list" id="da27FaqList">
            ${DIRECT_ADMISSION_FAQS.map((faq, idx) => `
              <div class="da27-faq-item" data-faq-index="${idx}">
                <button type="button" class="da27-faq-q" aria-expanded="false">
                  <span>${faq.question}</span>
                  <span aria-hidden="true">+</span>
                </button>
                <div class="da27-faq-a">${faq.answer}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 6. Counselling Form -->
      <section class="da27-section" id="da27CounsellingSection">
        <div class="da27-container">
          <h2 class="da27-section-title">Free Admission Counselling</h2>
          <p class="da27-section-sub">Share your preferences and our counsellors will help you shortlist the right colleges.</p>
          <form class="da27-form-card" id="da27CounsellingForm">
            <input type="hidden" id="da27FormCollege" name="college" value="" />
            <div id="da27PrefilledCollegeBanner" style="display:none;margin-bottom:14px;padding:10px 12px;background:#EDE7FE;border-radius:8px;font-size:0.88rem;font-weight:700;color:#5520C9;"></div>
            <div class="da27-form-grid">
              <div class="da27-field">
                <label for="da27LeadName">Full Name *</label>
                <input type="text" id="da27LeadName" name="name" required placeholder="Enter your full name" />
              </div>
              <div class="da27-field">
                <label for="da27LeadPhone">Phone Number *</label>
                <input type="tel" id="da27LeadPhone" name="phone" required placeholder="10-digit mobile number" pattern="[0-9]{10}" />
              </div>
              <div class="da27-field">
                <label for="da27LeadEmail">Email Address *</label>
                <input type="email" id="da27LeadEmail" name="email" required placeholder="you@example.com" />
              </div>
              <div class="da27-field">
                <label for="da27LeadCity">Preferred City *</label>
                <select id="da27LeadCity" name="city" required>
                  <option value="">Select preferred city</option>
                  <option value="Delhi NCR">Delhi NCR</option>
                  ${cities.map((c) => `<option value="${c}">${c}</option>`).join('')}
                  <option value="Other">Other</option>
                </select>
              </div>
              <div class="da27-field">
                <label for="da27LeadBudget">Budget (Total Course Fee) *</label>
                <select id="da27LeadBudget" name="budget" required>
                  <option value="">Select budget</option>
                  <option value="Under ₹5 Lakh">Under ₹5 Lakh</option>
                  <option value="Under ₹8 Lakh">Under ₹8 Lakh</option>
                  <option value="Under ₹10 Lakh">Under ₹10 Lakh</option>
                  <option value="Under ₹15 Lakh">Under ₹15 Lakh</option>
                  <option value="₹15 Lakh and above">₹15 Lakh and above</option>
                </select>
              </div>
            </div>
            <label class="da27-consent">
              <input type="checkbox" id="da27LeadConsent" required />
              <span>I agree to the <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a> and consent to receive admission counselling updates.</span>
            </label>
            <button type="submit" class="da27-btn-primary" style="padding:12px 24px;">Submit Counselling Request</button>
            <div class="da27-form-status" id="da27FormStatus" aria-live="polite"></div>
          </form>

          <div class="da27-disclaimer">
            Admission is subject to each college's eligibility criteria and seat availability. Verify fees and placement figures with the college before applying.
          </div>
        </div>
      </section>

      <!-- College Details Drawer -->
      <div class="da27-drawer-backdrop" id="da27DrawerBackdrop" aria-hidden="true">
        <div class="da27-drawer-panel" id="da27DrawerPanel" role="dialog" aria-modal="true" aria-labelledby="da27DrawerTitle">
          <!-- Populated dynamically -->
        </div>
      </div>

      <!-- Lead Gate Modal (Apply Now / Get Coupon Code) -->
      <div class="da27-sheet-backdrop" id="da27GateModalBackdrop" aria-hidden="true" style="align-items:center;justify-content:center;padding:16px;z-index:1200;">
        <div class="da27-form-card" role="dialog" aria-modal="true" aria-labelledby="da27GateModalTitle" style="width:100%;max-width:460px;background:#FFFFFF;position:relative;box-shadow:0 20px 40px rgba(15,23,42,0.25);">
          <button type="button" id="da27GateCloseBtn" class="da27-drawer-close" aria-label="Close modal" style="position:absolute;top:14px;right:14px;">&times;</button>
          <h3 id="da27GateModalTitle" style="margin:0 0 6px;font-size:1.15rem;font-weight:800;padding-right:36px;">Get Application Link &amp; Coupon Code</h3>
          <p id="da27GateModalSub" style="margin:0 0 16px;font-size:0.88rem;color:#475569;"></p>

          <form id="da27GateForm">
            <div class="da27-field" style="margin-bottom:12px;">
              <label for="da27GateName">Full Name *</label>
              <input type="text" id="da27GateName" required placeholder="Enter your full name" />
            </div>
            <div class="da27-field" style="margin-bottom:12px;">
              <label for="da27GatePhone">Phone Number *</label>
              <input type="tel" id="da27GatePhone" required placeholder="10-digit mobile number" pattern="[0-9]{10}" />
            </div>
            <div class="da27-field" style="margin-bottom:12px;">
              <label for="da27GateEmail">Email Address *</label>
              <input type="email" id="da27GateEmail" required placeholder="you@example.com" />
            </div>
            <div class="da27-field" style="margin-bottom:16px;">
              <label for="da27GateLocation">Your Location / City *</label>
              <input type="text" id="da27GateLocation" required placeholder="e.g. Delhi, Noida, Jaipur" />
            </div>
            <button type="submit" id="da27GateSubmitBtn" class="da27-btn-primary" style="width:100%;padding:12px;">Submit &amp; Connect on WhatsApp</button>
            <div id="da27GateStatus" class="da27-form-status" aria-live="polite"></div>
          </form>

          <div id="da27GateSuccessBox" style="display:none;text-align:center;padding:8px 0;">
            <div style="font-size:1rem;font-weight:800;color:#15803D;margin-bottom:8px;">Details Submitted Successfully!</div>
            <p style="font-size:0.9rem;color:#475569;margin:0 0 16px;">
              Connect with our Admission Mentor on WhatsApp for the official application form link and coupon code.
            </p>
            <a id="da27GateWhatsappBtn" href="https://wa.me/919560020771" target="_blank" rel="noopener noreferrer" class="da27-btn-primary" style="display:inline-block;width:100%;box-sizing:border-box;padding:12px 16px;background:#16A34A;">
              Connect on WhatsApp (9560020771)
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}
