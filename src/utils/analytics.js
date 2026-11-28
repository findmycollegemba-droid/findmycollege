/**
 * Google Analytics 4 (GA4) Integration & Event Tracking Utility
 * FindMyBSchool (findmybschool.com)
 */

// Primary Measurement ID (Configurable via Vite env or fallback)
export const GA_MEASUREMENT_ID = 
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GA_MEASUREMENT_ID) || 
  'G-J7B8H8M9FE';

// Google Ads / Google Tag ID
export const GOOGLE_ADS_ID = 'AW-18599616638';
export const GOOGLE_ADS_ID_OLD = 'AW-630226159';
export const GOOGLE_TAG_ID = 'GTM-WQQ8PTC2';
export const GOOGLE_ADS_PAGE_VIEW_CONVERSION = 'AW-18599616638/aOPACIHugsEdEP7A_qRF';

/**
 * Initialize Google Analytics (gtag.js) script dynamically if not present in HTML.
 */
export function initGA(customId = null) {
  if (typeof window === 'undefined') return;

  const measurementId = customId || GA_MEASUREMENT_ID;

  // Don't initialize if using dummy placeholder during build unless running in browser
  if (!measurementId || measurementId === 'G-XXXXXXXXXX') {
    // Setup stub gtag so track calls don't fail
    if (!window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function() {
        window.dataLayer.push(arguments);
      };
    }
    return;
  }

  // 1. Setup dataLayer and gtag stub
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function() {
      window.dataLayer.push(arguments);
    };
  }

  // 2. Configure gtag with send_page_view disabled (SPA router handles page views)
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false, // SPA handles pageviews to prevent duplicate counts
    cookie_flags: 'SameSite=None;Secure',
  });
  window.gtag('config', GOOGLE_ADS_ID);
  window.gtag('config', GOOGLE_ADS_ID_OLD);
  window.gtag('config', GOOGLE_TAG_ID);

  // 3. Inject Google Tag Manager script non-blockingly on idle or interaction if not already loaded in HTML
  const scriptId = 'google-analytics-script';
  if (!document.getElementById('google-tag-manager') && !document.getElementById(scriptId) && !window.__gaLoaded) {
    const loadGTag = () => {
      if (window.__gaLoaded) return;
      window.__gaLoaded = true;
      const script = document.createElement('script');
      script.id = scriptId;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);
    };

    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(evt => {
      window.addEventListener(evt, loadGTag, { once: true, passive: true });
    });
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(loadGTag, { timeout: 9000 });
    }
  }
}

let isInitialPixelPageView = true;

/**
 * Track virtual page views on SPA route changes.
 * @param {string} pagePath - URL path (e.g. '/colleges/iim-ahmedabad')
 * @param {string} pageTitle - Document Title (e.g. 'IIM Ahmedabad Admission 2027-29...')
 */
export function trackPageView(pagePath, pageTitle) {
  if (typeof window === 'undefined') return;

  const currentPath = pagePath || window.location.pathname + window.location.search;
  const currentTitle = pageTitle || document.title;
  const currentUrl = window.location.href;

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: currentPath,
      page_title: currentTitle,
      page_location: currentUrl,
    });
  }

  // Meta Pixel SPA virtual page view tracking
  if (typeof window.fbq === 'function') {
    if (isInitialPixelPageView) {
      // The base Meta Pixel snippet in index.html already tracks PageView on initial load
      isInitialPixelPageView = false;
    } else {
      window.fbq('track', 'PageView');
    }
  }
}

/**
 * Dispatch a generic custom event to Google Analytics.
 * @param {string} eventName
 * @param {object} eventParams
 */
export function trackEvent(eventName, eventParams = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;

  try {
    window.gtag('event', eventName, {
      ...eventParams,
      timestamp: Date.now(),
    });
  } catch (err) {
    console.debug('[GA4] Event dispatch notice:', err);
  }
}

/**
 * Track Student Lead Generation (Standard GA4 Recommended Event & Meta Pixel Lead)
 */
export function trackLeadSubmission({ formName, source, collegeName = '', leadCategory = 'counseling' }) {
  trackEvent('generate_lead', {
    lead_type: formName || 'Admissions Inquiry',
    lead_source: source || 'Website Modal',
    college_name: collegeName,
    lead_category: leadCategory,
    currency: 'INR',
    value: 100, // Nominal lead conversion value
  });

  if (typeof window.fbq === 'function') {
    try {
      window.fbq('track', 'Lead', {
        content_name: formName || 'Admissions Inquiry',
        content_category: leadCategory,
        college_name: collegeName,
        currency: 'INR',
        value: 100,
      });
    } catch (_) {}
  }
}

/**
 * Track College Brochure Downloads
 */
export function trackBrochureDownload(college) {
  const collegeName = college?.name || college?.shortName || 'MBA College';
  trackEvent('file_download', {
    file_name: `${collegeName} 2027-29 Brochure`,
    file_extension: 'pdf',
    link_text: 'Download Brochure',
    college_id: college?.id || '',
    college_name: collegeName,
  });

  trackEvent('generate_lead', {
    lead_type: 'Brochure Download',
    college_name: collegeName,
    currency: 'INR',
    value: 100,
  });

  if (typeof window.fbq === 'function') {
    try {
      window.fbq('track', 'Lead', {
        content_name: `${collegeName} Brochure Download`,
        content_category: 'Brochure',
        college_name: collegeName,
        currency: 'INR',
        value: 100,
      });
    } catch (_) {}
  }
}

/**
 * Track Calculator & Predictor Engagements
 */
export function trackCalculatorUsage(toolName, details = {}) {
  trackEvent('use_calculator', {
    tool_name: toolName, // 'CAT Predictor' | 'XAT Calculator' | 'CMAT Calculator'
    ...details,
  });
}

/**
 * Track College Search Queries
 */
export function trackSearch(searchQuery, resultsCount = 0) {
  if (!searchQuery) return;
  trackEvent('search', {
    search_term: searchQuery,
    results_count: resultsCount,
  });

  if (typeof window.fbq === 'function') {
    try {
      window.fbq('track', 'Search', {
        search_string: searchQuery,
        content_category: 'Colleges',
      });
    } catch (_) {}
  }
}

/**
 * Track AI Chat & Chatbot Interactions
 */
export function trackChatbotEngagement(action, message = '') {
  trackEvent('chatbot_interaction', {
    chat_action: action, // 'open' | 'send_message' | 'counseling_cta'
    query_snippet: message ? message.slice(0, 50) : '',
  });
}

/**
 * Track Google Ads Conversion Event
 * @param {string} sendTo - e.g. 'AW-18599616638/aOPACIHugsEdEP7A_qRF'
 * @param {object} eventParams - Optional additional parameters (value, currency, transaction_id)
 */
export function trackGoogleAdsConversion(sendTo = GOOGLE_ADS_PAGE_VIEW_CONVERSION, eventParams = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;

  try {
    window.gtag('event', 'conversion', {
      send_to: sendTo,
      ...eventParams,
    });
  } catch (err) {
    console.debug('[Google Ads] Conversion dispatch notice:', err);
  }
}

// Bind to window for easy debugging or global scripts
if (typeof window !== 'undefined') {
  window.initGA = initGA;
  window.trackPageView = trackPageView;
  window.trackEvent = trackEvent;
  window.trackGoogleAdsConversion = trackGoogleAdsConversion;
}
