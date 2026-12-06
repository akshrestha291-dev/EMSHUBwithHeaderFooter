/**
 * INNOVAX SOLUTIONS — FORM HANDLING & VALIDATION
 * Contact / Demo Booking Form + EMS 15-Day Free Trial Registration
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
  initTrialForm();
});

/* --- 1. Contact & Demo Request Form --- */
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  // Allow topic quick-select chips on Contact page to pre-fill subject & industry
  const topicChips = document.querySelectorAll('[data-demo-topic]');
  const messageField = contactForm.querySelector('#contact-message');
  const needField = contactForm.querySelector('#contact-need');

  topicChips.forEach(chip => {
    chip.addEventListener('click', () => {
      topicChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const presetNeed = chip.getAttribute('data-need');
      const presetMsg = chip.getAttribute('data-template');
      if (needField && presetNeed) needField.value = presetNeed;
      if (messageField && presetMsg) {
        messageField.value = presetMsg;
        messageField.focus();
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const feedbackBox = document.getElementById('contact-feedback');

    const name = contactForm.querySelector('#contact-name')?.value.trim();
    const email = contactForm.querySelector('#contact-email')?.value.trim();
    const company = contactForm.querySelector('#contact-company')?.value.trim();
    const phone = contactForm.querySelector('#contact-phone')?.value.trim();
    const message = contactForm.querySelector('#contact-message')?.value.trim();

    if (!name || !email || !company || !phone || !message) {
      showFeedback(feedbackBox, 'Please complete all required fields (*).', 'error');
      return;
    }

    if (!validateEmail(email)) {
      showFeedback(feedbackBox, 'Please enter a valid work email address.', 'error');
      return;
    }

    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="btn-spinner"></span> Processing Demo Request...`;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;

      showFeedback(
        feedbackBox,
        `Thank you, ${name}! Your consultation request for ${company} has been received. Our Thapathali, Kathmandu team will reach out within 24 hours.`,
        'success'
      );
      contactForm.reset();
      topicChips.forEach(c => c.classList.remove('active'));
    }, 1000);
  });
}

/* --- 2. EMS 15-Day Free Trial Registration --- */
function initTrialForm() {
  const trialForm = document.getElementById('ems-trial-form');
  const trialFormWrapper = document.getElementById('trial-form-wrapper');
  const trialSuccessWrapper = document.getElementById('trial-success-wrapper');

  if (!trialForm) return;

  // Interactive organization type quick pills synced to select dropdown
  const orgPills = document.querySelectorAll('[data-org-preset]');
  const orgSelect = trialForm.querySelector('#institution-type');
  orgPills.forEach(pill => {
    pill.addEventListener('click', () => {
      orgPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      if (orgSelect) orgSelect.value = pill.getAttribute('data-org-preset');
    });
  });

  if (orgSelect) {
    orgSelect.addEventListener('change', () => {
      orgPills.forEach(p => {
        p.classList.toggle('active', p.getAttribute('data-org-preset') === orgSelect.value);
      });
    });
  }

  trialForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = trialForm.querySelector('button[type="submit"]');
    const errorBox = document.getElementById('trial-error-box');
    if (errorBox) errorBox.style.display = 'none';

    const institutionName = trialForm.querySelector('#institution-name')?.value.trim();
    const institutionType = trialForm.querySelector('#institution-type')?.value;
    const studentCount = trialForm.querySelector('#student-count')?.value;
    const address = trialForm.querySelector('#address')?.value.trim();
    const contactName = trialForm.querySelector('#contact-name')?.value.trim();
    const designation = trialForm.querySelector('#designation')?.value.trim();
    const officialEmail = trialForm.querySelector('#official-email')?.value.trim();
    const phone = trialForm.querySelector('#phone')?.value.trim();
    const agreedToTerms = trialForm.querySelector('#agree-terms')?.checked;
    const agreedToPrivacy = trialForm.querySelector('#agree-privacy')?.checked;

    if (!institutionName || !institutionType || !studentCount || !address || !contactName || !designation || !officialEmail || !phone) {
      showTrialError(errorBox, 'All fields marked with an asterisk (*) are required.');
      return;
    }

    if (!validateEmail(officialEmail)) {
      showTrialError(errorBox, 'Please provide a valid official institution email address.');
      return;
    }

    if (!agreedToTerms || !agreedToPrivacy) {
      showTrialError(errorBox, 'You must agree to the Terms of Service and Privacy Policy to activate your trial.');
      return;
    }

    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="btn-spinner"></span> Provisioning your 15-day sandbox...`;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;

      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(startDate.getDate() + 15);
      const formattedEndDate = endDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      const slug = institutionName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24) || 'demo';
      const tempPass = 'Innovax#' + Math.floor(1000 + Math.random() * 9000);

      setText('success-user-email', officialEmail);
      setText('success-trial-expiry', formattedEndDate);
      setText('success-institution-name', institutionName);
      setText('success-workspace-url', `https://${slug}.innovax.cloud`);
      setText('success-username', officialEmail);
      setText('success-password', tempPass);

      if (trialFormWrapper) trialFormWrapper.style.display = 'none';
      if (trialSuccessWrapper) {
        trialSuccessWrapper.style.display = 'block';
        trialSuccessWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 1100);
  });
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function showFeedback(el, message, type) {
  if (!el) return;
  el.textContent = message;
  el.className = `form-feedback ${type}`;
  el.style.display = 'block';
}

function showTrialError(el, message) {
  if (!el) return;
  el.textContent = message;
  el.className = 'form-feedback error';
  el.style.display = 'block';
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
