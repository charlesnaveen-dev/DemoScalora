const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_PATTERN = /^[6-9]\d{9}$/;
const INTL_PHONE_PATTERN = /^\+[1-9]\d{6,14}$/;
const DUPLICATE_COOLDOWN_MS = 30 * 1000;

let lastSuccessfulSubmission = { signature: '', timestamp: 0 };

/**
 * Validates phone numbers including Indian mobile numbers
 * (e.g. 9876543210, 09876543210, +91 98765 43210) and E.164 international numbers.
 */
export function isValidPhoneNumber(value) {
  const compact = String(value ?? '').replace(/[\s\-().]/g, '');
  if (!compact || !/^\+?\d+$/.test(compact)) return false;

  if (compact.startsWith('+91') && compact.length === 13) {
    return INDIAN_MOBILE_PATTERN.test(compact.slice(3));
  }
  if (compact.startsWith('91') && compact.length === 12) {
    return INDIAN_MOBILE_PATTERN.test(compact.slice(2));
  }
  if (compact.startsWith('0') && compact.length === 11) {
    return INDIAN_MOBILE_PATTERN.test(compact.slice(1));
  }
  if (!compact.startsWith('+') && compact.length === 10) {
    return INDIAN_MOBILE_PATTERN.test(compact);
  }
  return INTL_PHONE_PATTERN.test(compact);
}

/**
 * Validates all three mandatory enquiry fields:
 * - Full Name: required
 * - Email Address: required (format-validated)
 * - Phone Number: required (Indian mobile & international format-validated)
 */
export function validateEnquiry(values) {
  const errors = {};
  const fullName = String(values.fullName ?? '').trim();
  const email = String(values.email ?? '').trim();
  const phone = String(values.phone ?? '').trim();

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!phone) {
    errors.phone = 'Please enter your phone number.';
  } else if (!isValidPhoneNumber(phone)) {
    errors.phone =
      'Please enter a valid phone number (e.g. +91 98765 43210 or 9876543210).';
  }

  return errors;
}

function buildSignature(fullName, email, phone) {
  return `${fullName.toLowerCase()}|${email.toLowerCase()}|${phone.replace(/\s+/g, '')}`;
}

/**
 * Sends a validated enquiry to the server-side Vercel Resend endpoint (/api/enquiry).
 */
export async function submitEnquiry({ fullName, email, phone, website, startedAt }) {
  const cleanName = String(fullName ?? '').trim();
  const cleanEmail = String(email ?? '').trim();
  const cleanPhone = String(phone ?? '').trim();

  const signature = buildSignature(cleanName, cleanEmail, cleanPhone);
  const now = Date.now();
  if (
    signature &&
    signature === lastSuccessfulSubmission.signature &&
    now - lastSuccessfulSubmission.timestamp < DUPLICATE_COOLDOWN_MS
  ) {
    throw new Error(
      'This enquiry was already submitted. Please wait a moment before sending again.'
    );
  }

  let response;
  try {
    response = await fetch('/api/enquiry', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        website: String(website ?? ''),
        startedAt,
      }),
    });
  } catch {
    throw new Error(
      'Unable to reach the server right now. Please check your connection or email hello@scalarow.com.'
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || !data?.ok) {
    throw new Error(
      data?.error ||
        'We could not send your enquiry right now. Please try again or email hello@scalarow.com.'
    );
  }

  lastSuccessfulSubmission = { signature, timestamp: Date.now() };
  return data;
}
