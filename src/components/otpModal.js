/**
 * Universal Mobile OTP Verification Modal Component
 * FindMyBSchool Admissions Portal
 * 
 * Enforces verified mobile numbers across:
 * - Admission Inquiry Form
 * - Score Calculator Gate Modal
 * - Mock Test CBT Platform
 * - Brochure & Scholarship applications
 */

// Enable Mobile OTP via VITE_ENABLE_OTP=true once SMS gateway / Firebase Blaze is active
export const OTP_VERIFICATION_ENABLED = import.meta.env.VITE_ENABLE_OTP === 'true';

let otpModulePromise = null;
function loadOtpService() {
  if (!otpModulePromise) {
    otpModulePromise = import('../utils/firebaseOtp.js');
  }
  return otpModulePromise;
}

function formatIndianPhone(phone) {
  if (!phone) return '';
  const digitsOnly = String(phone).replace(/[^\d]/g, '');
  if (digitsOnly.length === 10) return `+91${digitsOnly}`;
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) return `+${digitsOnly}`;
  if (String(phone).trim().startsWith('+')) return `+${digitsOnly}`;
  return `+91${digitsOnly.slice(-10)}`;
}

let activeSuccessCallback = null;
let activeCancelCallback = null;
let currentPhoneNumber = '';
let resendTimerInterval = null;
let resendSecondsRemaining = 30;

/**
 * Returns HTML template for the universal OTP verification dialog
 */
export function renderOtpModal() {
  return `
    <div class="fmc-otp-backdrop" id="fmcOtpModalBackdrop" style="display: none;">
      <div class="fmc-otp-dialog" id="fmcOtpModalDialog" role="dialog" aria-modal="true" aria-labelledby="fmcOtpTitle">
        
        <!-- Header Banner -->
        <div class="fmc-otp-header">
          <div class="fmc-otp-glow"></div>
          <button type="button" class="fmc-otp-close" id="btnCloseFmcOtp" aria-label="Close OTP verification">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          
          <div class="fmc-otp-badge">
            <span class="fmc-otp-shield">🛡️</span>
            <span>Mobile Verification • Zero Spam</span>
          </div>

          <h3 class="fmc-otp-title" id="fmcOtpTitle">
            Verify Your <span class="highlight-gradient">Mobile Number</span>
          </h3>
          <p class="fmc-otp-subtitle" id="fmcOtpSubtitle">
            We have sent a 6-digit verification code to <strong id="fmcOtpTargetPhone">+91 XXXXXXXXXX</strong>
          </p>
        </div>

        <!-- Body -->
        <div class="fmc-otp-body">
          <div class="fmc-otp-error-banner" id="fmcOtpErrorBanner" style="display: none;">
            <span class="fmc-otp-err-icon">⚠️</span>
            <span id="fmcOtpErrorText">Incorrect code. Please try again.</span>
          </div>

          <!-- Loading / Sending State -->
          <div class="fmc-otp-sending-state" id="fmcOtpSendingState" style="display: none;">
            <div class="fmc-otp-spinner"></div>
            <p>Sending verification code via SMS...</p>
          </div>

          <!-- OTP Input Form -->
          <form id="fmcOtpForm" class="fmc-otp-form" novalidate>
            <div class="fmc-otp-inputs-row" id="fmcOtpInputsRow">
              <input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="1" class="otp-digit" data-index="0" autocomplete="one-time-code" autofocus />
              <input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="1" class="otp-digit" data-index="1" />
              <input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="1" class="otp-digit" data-index="2" />
              <input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="1" class="otp-digit" data-index="3" />
              <input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="1" class="otp-digit" data-index="4" />
              <input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="1" class="otp-digit" data-index="5" />
            </div>

            <!-- Resend & Change Number Row -->
            <div class="fmc-otp-helper-row">
              <div class="fmc-otp-resend-wrap">
                <span id="fmcOtpTimerText">Resend OTP in <strong id="fmcOtpCountdown">30s</strong></span>
                <button type="button" class="fmc-otp-resend-btn" id="btnResendFmcOtp" style="display: none;">
                  Resend OTP via SMS
                </button>
              </div>
              <button type="button" class="fmc-otp-change-btn" id="btnChangeFmcPhone">
                Edit Number
              </button>
            </div>

            <!-- Submit Button -->
            <button type="submit" class="fmc-otp-submit-btn" id="btnSubmitFmcOtp">
              <span class="btn-text">Verify & Continue</span>
              <span class="btn-arrow">✓</span>
            </button>
          </form>

          <div class="fmc-otp-footer-trust">
            <span>🔒 Your phone number is strictly confidential & will never be shared.</span>
          </div>
        </div>

      </div>
    </div>
  `;
}

/**
 * Initializes listeners for the OTP modal
 */
export function initOtpModal() {
  const backdrop = document.getElementById('fmcOtpModalBackdrop');
  const dialog = document.getElementById('fmcOtpModalDialog');
  const closeBtn = document.getElementById('btnCloseFmcOtp');
  const form = document.getElementById('fmcOtpForm');
  const resendBtn = document.getElementById('btnResendFmcOtp');
  const changePhoneBtn = document.getElementById('btnChangeFmcPhone');
  const inputs = document.querySelectorAll('.otp-digit');

  if (!backdrop || !dialog) return;

  // Close handlers
  const handleClose = () => {
    closeOtpModal();
    if (activeCancelCallback) {
      activeCancelCallback();
      activeCancelCallback = null;
    }
  };

  closeBtn?.addEventListener('click', handleClose);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) handleClose();
  });

  // Change phone button
  changePhoneBtn?.addEventListener('click', handleClose);

  // Resend OTP button
  resendBtn?.addEventListener('click', async () => {
    if (!currentPhoneNumber) return;
    showOtpError(null);
    startResendCountdown();
    setSendingState(true);

    const { sendPhoneOtp } = await loadOtpService();
    const res = await sendPhoneOtp(currentPhoneNumber);
    setSendingState(false);

    if (!res.success) {
      showOtpError(res.error || 'Failed to resend OTP. Please try again.');
    } else {
      // Focus first digit
      clearOtpDigits();
      inputs[0]?.focus();
    }
  });

  // Digit input handling: auto-advance, backspace, paste
  inputs.forEach((input, idx) => {
    input.addEventListener('input', (e) => {
      const val = e.target.value.replace(/[^\d]/g, '');
      e.target.value = val ? val[val.length - 1] : '';

      showOtpError(null);

      if (e.target.value && idx < inputs.length - 1) {
        inputs[idx + 1].focus();
      }

      // If all 6 filled, auto submit
      if (getEnteredOtp().length === 6) {
        form?.requestSubmit();
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && idx > 0) {
        inputs[idx - 1].focus();
      }
    });

    // Handle paste across all boxes
    input.addEventListener('paste', (e) => {
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData).getData('text');
      const digits = pasted.replace(/[^\d]/g, '').slice(0, 6);
      
      if (!digits) return;

      digits.split('').forEach((d, i) => {
        if (inputs[i]) inputs[i].value = d;
      });

      const nextFocus = Math.min(digits.length, inputs.length - 1);
      inputs[nextFocus]?.focus();

      if (digits.length === 6) {
        form?.requestSubmit();
      }
    });
  });

  // Submit Handler
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const otp = getEnteredOtp();

    if (otp.length !== 6) {
      showOtpError('Please enter all 6 digits of the OTP.');
      return;
    }

    const submitBtn = document.getElementById('btnSubmitFmcOtp');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="btn-spinner"></span> Verifying...`;
    }

    showOtpError(null);
    const { verifyPhoneOtp } = await loadOtpService();
    const result = await verifyPhoneOtp(otp);

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span class="btn-text">Verify & Continue</span><span class="btn-arrow">✓</span>`;
    }

    if (!result.success) {
      showOtpError(result.error || 'Invalid OTP code. Please try again.');
      return;
    }

    // Success!
    closeOtpModal();
    if (activeSuccessCallback) {
      activeSuccessCallback({
        phone: currentPhoneNumber,
        verified: true,
        user: result.user
      });
      activeSuccessCallback = null;
    }
  });
}

function getEnteredOtp() {
  const inputs = document.querySelectorAll('.otp-digit');
  let code = '';
  inputs.forEach(inp => { code += (inp.value || '').trim(); });
  return code;
}

function clearOtpDigits() {
  const inputs = document.querySelectorAll('.otp-digit');
  inputs.forEach(inp => { inp.value = ''; });
}

function showOtpError(msg) {
  const banner = document.getElementById('fmcOtpErrorBanner');
  const text = document.getElementById('fmcOtpErrorText');
  if (!banner || !text) return;

  if (msg) {
    text.textContent = msg;
    banner.style.display = 'flex';
  } else {
    banner.style.display = 'none';
  }
}

function setSendingState(isSending) {
  const sendingEl = document.getElementById('fmcOtpSendingState');
  const formEl = document.getElementById('fmcOtpForm');
  if (sendingEl && formEl) {
    sendingEl.style.display = isSending ? 'flex' : 'none';
    formEl.style.display = isSending ? 'none' : 'block';
  }
}

function startResendCountdown() {
  clearInterval(resendTimerInterval);
  resendSecondsRemaining = 30;

  const timerText = document.getElementById('fmcOtpTimerText');
  const countdownSpan = document.getElementById('fmcOtpCountdown');
  const resendBtn = document.getElementById('btnResendFmcOtp');

  if (timerText) timerText.style.display = 'inline';
  if (resendBtn) resendBtn.style.display = 'none';

  resendTimerInterval = setInterval(() => {
    resendSecondsRemaining--;
    if (countdownSpan) countdownSpan.textContent = `${resendSecondsRemaining}s`;

    if (resendSecondsRemaining <= 0) {
      clearInterval(resendTimerInterval);
      if (timerText) timerText.style.display = 'none';
      if (resendBtn) resendBtn.style.display = 'inline-block';
    }
  }, 1000);
}

export function closeOtpModal() {
  const backdrop = document.getElementById('fmcOtpModalBackdrop');
  if (backdrop) backdrop.style.display = 'none';
  clearInterval(resendTimerInterval);
  showOtpError(null);
  clearOtpDigits();
}

/**
 * Universal Entry Point: Prompt student for OTP verification
 * 
 * If the phone is already verified in this session, executes onSuccess immediately
 * without popping up any dialog!
 */
export async function promptOtpVerification({
  phone,
  title = 'Verify Your Mobile Number',
  subtitle,
  onSuccess,
  onCancel
}) {
  const formatted = formatIndianPhone(phone);
  currentPhoneNumber = formatted;

  // If SMS OTP is paused (Turnstile + strict lead quality mode), continue immediately
  if (!OTP_VERIFICATION_ENABLED) {
    if (onSuccess) onSuccess({ phone: formatted, verified: false, skipped: true });
    return;
  }

  const { isPhoneVerified, sendPhoneOtp } = await loadOtpService();

  // 1. Session check: If already verified, bypass popup completely!
  if (isPhoneVerified(formatted)) {
    if (onSuccess) onSuccess({ phone: formatted, verified: true, cached: true });
    return;
  }

  activeSuccessCallback = onSuccess;
  activeCancelCallback = onCancel;

  const backdrop = document.getElementById('fmcOtpModalBackdrop');
  const titleEl = document.getElementById('fmcOtpTitle');
  const subtitleEl = document.getElementById('fmcOtpSubtitle');
  const targetPhoneEl = document.getElementById('fmcOtpTargetPhone');

  if (titleEl && title) titleEl.innerHTML = title;
  if (targetPhoneEl) targetPhoneEl.textContent = formatted;
  if (subtitleEl && subtitle) subtitleEl.innerHTML = subtitle;

  clearOtpDigits();
  showOtpError(null);
  setSendingState(true);

  if (backdrop) {
    backdrop.style.display = 'flex';
  }

  // Trigger SMS sending
  const sendRes = await sendPhoneOtp(formatted);
  setSendingState(false);

  if (sendRes.alreadyVerified) {
    closeOtpModal();
    if (onSuccess) onSuccess({ phone: formatted, verified: true, cached: true });
    return;
  }

  if (!sendRes.success) {
    showOtpError(sendRes.error || 'Failed to send OTP. Please check your number.');
    return;
  }

  // Start 30s resend timer
  startResendCountdown();

  // Focus first digit
  setTimeout(() => {
    const firstDigit = document.querySelector('.otp-digit[data-index="0"]');
    firstDigit?.focus();
  }, 100);
}
