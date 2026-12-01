/**
 * Firebase Phone Authentication & OTP Service
 * FindMyBSchool Admissions Portal
 * 
 * Provides:
 * - Lazy Firebase initialization (doesn't hurt initial page load)
 * - Fresh unique invisible reCAPTCHA container per attempt (prevents "reCAPTCHA has already been rendered in this element")
 * - Sending OTP via SMS to Indian (+91) & International numbers
 * - Verifying 6-digit OTP code with session caching
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithPhoneNumber, 
  RecaptchaVerifier 
} from 'firebase/auth';

// Firebase configuration from environment or direct fallback
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDsHogaHb5Mq29gbCJe3y0ONqQ4x18rYgs',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'findmybschool.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'findmybschool',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'findmybschool.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '211838952662',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:211838952662:web:d4cba83c7a6d6181221577',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-RXMFE8SC4L'
};

const VERIFIED_STORAGE_KEY = 'fmc_verified_phone_session';

let app = null;
let auth = null;
let recaptchaVerifier = null;
let currentRecaptchaContainerId = null;
let confirmationResult = null;
let currentPendingPhone = null;
let isSendingOtp = false;

/**
 * Initializes Firebase App & Auth lazily
 */
export function getFirebaseAuth() {
  if (!auth) {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    // Explicit language for SMS OTP messages
    auth.languageCode = 'en';
  }
  return auth;
}

/**
 * Normalizes phone number to strict E.164 format (+91XXXXXXXXXX)
 */
export function normalizePhoneNumber(phone) {
  if (!phone) return '';
  const digitsOnly = String(phone).replace(/[^\d]/g, '');
  
  if (digitsOnly.length === 10) {
    return `+91${digitsOnly}`;
  } else if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    return `+${digitsOnly}`;
  } else if (String(phone).trim().startsWith('+')) {
    return `+${digitsOnly}`;
  }
  return `+91${digitsOnly.slice(-10)}`;
}

/**
 * Checks if a phone number was already verified in this session
 */
export function isPhoneVerified(phone) {
  if (typeof window === 'undefined') return false;
  try {
    const raw = sessionStorage.getItem(VERIFIED_STORAGE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    const normalized = normalizePhoneNumber(phone);
    return data && data.phone === normalized && data.verified === true;
  } catch (e) {
    return false;
  }
}

/**
 * Stores verified phone in sessionStorage
 */
export function markPhoneAsVerified(phone) {
  if (typeof window === 'undefined') return;
  try {
    const normalized = normalizePhoneNumber(phone);
    sessionStorage.setItem(VERIFIED_STORAGE_KEY, JSON.stringify({
      phone: normalized,
      verified: true,
      verifiedAt: Date.now()
    }));
  } catch (e) {}
}

/**
 * Clears phone verification from sessionStorage
 */
export function clearPhoneVerification() {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(VERIFIED_STORAGE_KEY);
  } catch (e) {}
}

/**
 * Destroys any existing reCAPTCHA widget and removes all stale DOM containers
 */
function resetRecaptchaVerifier() {
  try {
    if (recaptchaVerifier) {
      recaptchaVerifier.clear();
    }
  } catch (e) {
    // Ignore clear errors if widget was already torn down
  }
  recaptchaVerifier = null;

  if (currentRecaptchaContainerId) {
    const prev = document.getElementById(currentRecaptchaContainerId);
    if (prev) prev.remove();
    currentRecaptchaContainerId = null;
  }

  // Clean up any leftover recaptcha container nodes
  document.querySelectorAll('[id^="fmc-firebase-recaptcha"]').forEach((el) => {
    el.remove();
  });
}

/**
 * Creates a brand-new DOM container with a unique ID and initializes RecaptchaVerifier
 * Avoids "reCAPTCHA has already been rendered in this element" on retries/resends.
 */
function createFreshRecaptchaVerifier() {
  const firebaseAuth = getFirebaseAuth();
  resetRecaptchaVerifier();

  const uniqueId = `fmc-firebase-recaptcha-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const container = document.createElement('div');
  container.id = uniqueId;
  container.style.position = 'fixed';
  container.style.bottom = '0';
  container.style.right = '0';
  container.style.zIndex = '999998';
  document.body.appendChild(container);
  currentRecaptchaContainerId = uniqueId;

  recaptchaVerifier = new RecaptchaVerifier(firebaseAuth, uniqueId, {
    size: 'invisible',
    callback: () => {
      // reCAPTCHA solved - signInWithPhoneNumber will proceed
    },
    'expired-callback': () => {
      resetRecaptchaVerifier();
    }
  });

  return recaptchaVerifier;
}

/**
 * Sends OTP to student's mobile number
 * @param {string} phone - 10-digit mobile number or full E.164 string
 * @returns {Promise<{success: boolean, formattedPhone?: string, error?: string, alreadyVerified?: boolean}>}
 */
export async function sendPhoneOtp(phone) {
  const formattedPhone = normalizePhoneNumber(phone);
  const cleanDigits = formattedPhone.replace(/[^\d]/g, '').slice(-10);

  // Basic sanity validation
  if (cleanDigits.length !== 10 || !/^[6-9]\d{9}$/.test(cleanDigits)) {
    return {
      success: false,
      error: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.'
    };
  }

  // Known dummy / test sequence prevention
  const dummyNumbers = ['9999999999', '8888888888', '7777777777', '6666666666', '9876543210'];
  const isLocal = typeof window !== 'undefined' && 
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  
  if (!isLocal && dummyNumbers.slice(0, 4).includes(cleanDigits)) {
    return {
      success: false,
      error: 'Invalid mobile number. Please enter your active 10-digit phone number.'
    };
  }

  // If already verified in this session, skip sending another SMS
  if (isPhoneVerified(formattedPhone)) {
    return {
      success: true,
      formattedPhone,
      alreadyVerified: true
    };
  }

  if (isSendingOtp) {
    return {
      success: false,
      error: 'OTP request is already in progress. Please wait a moment.'
    };
  }

  isSendingOtp = true;
  try {
    const firebaseAuth = getFirebaseAuth();
    const verifier = createFreshRecaptchaVerifier();

    currentPendingPhone = formattedPhone;
    confirmationResult = await signInWithPhoneNumber(firebaseAuth, formattedPhone, verifier);

    return {
      success: true,
      formattedPhone,
      alreadyVerified: false
    };
  } catch (err) {
    console.error('[Firebase Phone Auth Error]', err);
    resetRecaptchaVerifier();

    let userMessage = 'Failed to send OTP. Please try again.';
    const code = err?.code || '';

    if (code === 'auth/configuration-not-found') {
      userMessage = 'Phone sign-in is not enabled in Firebase Console. Go to Authentication > Sign-in method and enable "Phone".';
    } else if (code === 'auth/billing-not-enabled') {
      userMessage = 'SMS OTP requires Firebase Blaze plan (first 10,000 SMS/month are free). Please enable billing in Firebase Console.';
    } else if (code === 'auth/operation-not-allowed') {
      userMessage = 'SMS for this region (+91 India) is not enabled in Firebase Console > Authentication > Settings > SMS region policy.';
    } else if (code === 'auth/unauthorized-domain') {
      userMessage = 'Domain not authorized in Firebase. Add findmybschool.com under Authentication > Settings > Authorized domains.';
    } else if (code === 'auth/invalid-phone-number') {
      userMessage = 'The mobile number format is invalid. Please check and try again.';
    } else if (code === 'auth/too-many-requests') {
      userMessage = 'Too many OTP requests from this device. Please wait a few minutes before trying again.';
    } else if (code === 'auth/quota-exceeded') {
      userMessage = 'SMS verification limit reached for today. Please contact support.';
    } else if (code === 'auth/captcha-check-failed') {
      userMessage = 'Security verification failed. Please refresh the page and try again.';
    } else if (code === 'auth/network-request-failed') {
      userMessage = 'Network error. Please check your internet connection.';
    } else if (err?.message) {
      userMessage = err.message;
    }

    return {
      success: false,
      error: userMessage,
      code
    };
  } finally {
    isSendingOtp = false;
  }
}

/**
 * Verifies the 6-digit OTP code entered by the student
 * @param {string} otpCode - 6-digit string
 * @returns {Promise<{success: boolean, user?: any, error?: string}>}
 */
export async function verifyPhoneOtp(otpCode) {
  const cleanCode = String(otpCode || '').trim();

  if (!cleanCode || cleanCode.length !== 6 || !/^\d{6}$/.test(cleanCode)) {
    return {
      success: false,
      error: 'Please enter a valid 6-digit OTP code.'
    };
  }

  if (!confirmationResult) {
    return {
      success: false,
      error: 'OTP session expired. Please request a new OTP.'
    };
  }

  try {
    const result = await confirmationResult.confirm(cleanCode);
    const user = result.user;

    // Successfully verified! Save in session
    if (currentPendingPhone) {
      markPhoneAsVerified(currentPendingPhone);
    }

    resetRecaptchaVerifier();

    return {
      success: true,
      user
    };
  } catch (err) {
    console.error('[Firebase OTP Verify Error]', err);
    let userMessage = 'Incorrect OTP code. Please enter the correct code.';
    const code = err?.code || '';

    if (code === 'auth/invalid-verification-code') {
      userMessage = 'The OTP code entered is incorrect. Please check SMS and try again.';
    } else if (code === 'auth/code-expired') {
      userMessage = 'This OTP has expired. Please click "Resend OTP".';
    } else if (code === 'auth/too-many-requests') {
      userMessage = 'Too many failed attempts. Please wait a moment and try again.';
    }

    return {
      success: false,
      error: userMessage,
      code
    };
  }
}
