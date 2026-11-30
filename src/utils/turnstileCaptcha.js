/**
 * Cloudflare Turnstile CAPTCHA & Lead Integrity Filter
 * FindMyBSchool Admissions Portal
 * 
 * Provides:
 * 1. 100% Free Cloudflare Turnstile human verification (no credit card or SMS billing required)
 * 2. Strict anti-spam, disposable email, and dummy phone number filters
 */

const TURNSTILE_SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

// Sitekey from environment or Cloudflare's standard managed sitekey
export const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '1x00000000000000000000AA';

let isScriptLoading = false;
let isScriptLoaded = false;
let scriptLoadPromise = null;

/**
 * Loads the Cloudflare Turnstile script dynamically
 */
export function loadTurnstileScript() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.turnstile) return Promise.resolve(window.turnstile);

  if (scriptLoadPromise) return scriptLoadPromise;

  scriptLoadPromise = new Promise((resolve, reject) => {
    // Check if script tag is already in document
    const existing = document.querySelector(`script[src*="turnstile"]`);
    if (existing) {
      const checkInterval = setInterval(() => {
        if (window.turnstile) {
          clearInterval(checkInterval);
          isScriptLoaded = true;
          resolve(window.turnstile);
        }
      }, 50);
      setTimeout(() => {
        clearInterval(checkInterval);
        resolve(window.turnstile || null);
      }, 5000);
      return;
    }

    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      isScriptLoaded = true;
      resolve(window.turnstile);
    };
    script.onerror = (err) => {
      console.warn('[Cloudflare Turnstile] Script load warning:', err);
      resolve(null); // Non-blocking failover
    };
    document.head.appendChild(script);
  });

  return scriptLoadPromise;
}

/**
 * Renders a Turnstile CAPTCHA widget inside target container
 * @param {HTMLElement|string} container - Element or selector
 * @param {Object} options - Callbacks: onSuccess, onError, onExpired
 * @returns {Promise<string|null>} Widget ID
 */
export async function renderTurnstile(container, options = {}) {
  const el = typeof container === 'string' ? document.querySelector(container) : container;
  if (!el) return null;

  try {
    const turnstile = await loadTurnstileScript();
    if (!turnstile) return null;

    // Clear any previous widget inside this container
    el.innerHTML = '';

    const widgetId = turnstile.render(el, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: 'light',
      size: options.size || 'flexible',
      callback: (token) => {
        el.setAttribute('data-turnstile-token', token);
        if (options.onSuccess) options.onSuccess(token);
      },
      'error-callback': () => {
        el.removeAttribute('data-turnstile-token');
        if (options.onError) options.onError();
      },
      'expired-callback': () => {
        el.removeAttribute('data-turnstile-token');
        if (options.onExpired) options.onExpired();
      }
    });

    el.setAttribute('data-widget-id', widgetId);
    return widgetId;
  } catch (err) {
    console.warn('[Cloudflare Turnstile Render Error]', err);
    return null;
  }
}

/**
 * Retrieves the solved Turnstile token from a container element
 */
export function getTurnstileToken(container) {
  const el = typeof container === 'string' ? document.querySelector(container) : container;
  if (!el) return null;
  return el.getAttribute('data-turnstile-token') || null;
}

/**
 * Resets a Turnstile widget
 */
export function resetTurnstile(container) {
  const el = typeof container === 'string' ? document.querySelector(container) : container;
  if (!el || !window.turnstile) return;
  const widgetId = el.getAttribute('data-widget-id');
  if (widgetId) {
    try {
      window.turnstile.reset(widgetId);
    } catch (e) {}
  }
  el.removeAttribute('data-turnstile-token');
}

/**
 * Strict Lead Quality & Anti-Dummy Validation
 * Ensures only genuine student details are accepted.
 * 
 * @param {Object} params - { name, phone, email, location }
 * @returns {{ isValid: boolean, error?: string, field?: string }}
 */
export function validateLeadQuality({ name, phone, email, location }) {
  const cleanName = String(name || '').trim();
  const cleanPhone = String(phone || '').replace(/[^\d]/g, '');
  const cleanEmail = String(email || '').trim().toLowerCase();

  // 1. Full Name Validation
  if (!cleanName || cleanName.length < 3) {
    return {
      isValid: false,
      field: 'name',
      error: 'Please enter your full official name (minimum 3 characters).'
    };
  }

  // Disallow numbers or special characters in name
  if (/\d/.test(cleanName) || /[<>%$#@!*]/.test(cleanName)) {
    return {
      isValid: false,
      field: 'name',
      error: 'Name cannot contain numbers or special characters.'
    };
  }

  // Disallow obvious dummy names
  const dummyNames = ['test', 'testing', 'demo', 'dummy', 'asdf', 'qwerty', 'fake', 'admin', 'user', 'sample', 'none', 'na'];
  if (dummyNames.includes(cleanName.toLowerCase())) {
    return {
      isValid: false,
      field: 'name',
      error: 'Please enter your real full name.'
    };
  }

  // 2. Mobile Number Validation
  if (cleanPhone.length !== 10) {
    return {
      isValid: false,
      field: 'phone',
      error: 'Please enter a valid 10-digit Indian mobile number.'
    };
  }

  // Must start with 6, 7, 8, or 9 (TRAI specification)
  if (!/^[6-9]/.test(cleanPhone)) {
    return {
      isValid: false,
      field: 'phone',
      error: 'Indian mobile numbers must start with 6, 7, 8, or 9.'
    };
  }

  // Disallow all identical digits (e.g. 9999999999, 8888888888, 7777777777)
  if (/^(\d)\1{9}$/.test(cleanPhone)) {
    return {
      isValid: false,
      field: 'phone',
      error: 'Please enter a valid, active personal mobile number (dummy repeated digits detected).'
    };
  }

  // Disallow common sequential / fake phone numbers
  const dummyNumbers = [
    '9876543210', '1234567890', '9898989898', '9123456789', 
    '9000000000', '9811111111', '9822222222', '9988776655'
  ];
  if (dummyNumbers.includes(cleanPhone)) {
    return {
      isValid: false,
      field: 'phone',
      error: 'Please enter your active personal mobile number for verified admission counseling.'
    };
  }

  // 3. Email Address Validation
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!cleanEmail || !emailRegex.test(cleanEmail)) {
    return {
      isValid: false,
      field: 'email',
      error: 'Please enter a valid email address (e.g. student@gmail.com).'
    };
  }

  // Disallow common fake / temporary email providers
  const disposableDomains = [
    'mailinator.com', 'tempmail.com', '10minutemail.com', 'guerrillamail.com',
    'yopmail.com', 'trashmail.com', 'sharklasers.com', 'dispostable.com',
    'getnada.com', 'temp-mail.org', 'test.com', 'example.com'
  ];
  const emailDomain = cleanEmail.split('@')[1];
  if (disposableDomains.includes(emailDomain)) {
    return {
      isValid: false,
      field: 'email',
      error: 'Temporary/disposable email addresses are not permitted. Please use your personal email.'
    };
  }

  const dummyEmailPrefixes = ['test', 'asdf', 'fake', 'admin', 'dummy', 'testing', 'sample'];
  const emailPrefix = cleanEmail.split('@')[0];
  if (dummyEmailPrefixes.includes(emailPrefix) && emailDomain === 'gmail.com') {
    return {
      isValid: false,
      field: 'email',
      error: 'Please provide your genuine personal email address.'
    };
  }

  return { isValid: true };
}
