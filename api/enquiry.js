import { Resend } from 'resend';

const DEFAULT_FROM_EMAIL = 'SCALAROW Website <noreply@scalarow.com>';
const DEFAULT_TO_EMAIL = 'hello@scalarow.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_PATTERN = /^[6-9]\d{9}$/;
const INTL_PHONE_PATTERN = /^\+[1-9]\d{6,14}$/;

function isValidPhoneNumber(value) {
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

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 60 * 1000;
const MIN_SUBMIT_ELAPSED_MS = 800;

const rateLimitStore = new Map();
const recentSubmissions = new Map();

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripControlChars(value) {
  return String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim();
}

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers?.['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
}

function pruneMap(map, now, maxAgeMs) {
  if (map.size < 200) return;
  for (const [key, entry] of map.entries()) {
    const ts = typeof entry === 'number' ? entry : entry.resetAt;
    if (now - ts > maxAgeMs) {
      map.delete(key);
    }
  }
}

function isRateLimited(ip, now) {
  pruneMap(rateLimitStore, now, RATE_LIMIT_WINDOW_MS);
  const existing = rateLimitStore.get(ip);

  if (!existing || now > existing.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

function isDuplicateSubmission(signature, now) {
  pruneMap(recentSubmissions, now, DUPLICATE_WINDOW_MS);
  const prev = recentSubmissions.get(signature);
  return typeof prev === 'number' && now - prev < DUPLICATE_WINDOW_MS;
}

function formatSubmissionTimestamp(date) {
  try {
    const ist = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date);
    return `${ist} IST`;
  } catch {
    return date.toISOString();
  }
}

function buildEmailText({ fullName, email, phone, submittedAt }) {
  const lines = [
    'New Enquiry — Scalarow Website',
    '--------------------------------',
    `Customer Name: ${fullName}`,
    email ? `Email Address: ${email}` : null,
    phone ? `Phone Number: ${phone}` : null,
    `Submission Date & Time: ${submittedAt}`,
    '',
    'Submitted via https://www.scalarow.com',
  ].filter((line) => line !== null);

  return lines.join('\n');
}

function buildEmailHtml({ fullName, email, phone, submittedAt }) {
  const safeName = escapeHtml(fullName);
  const safeEmail = email ? escapeHtml(email) : '';
  const safePhone = phone ? escapeHtml(phone) : '';
  const safeDate = escapeHtml(submittedAt);

  const emailRow = safeEmail
    ? `
      <tr>
        <td style="padding:12px 0;border-bottom:1px solid #E6ECEB;color:#555E6D;font-size:13px;font-weight:600;width:150px;vertical-align:top;">Email Address</td>
        <td style="padding:12px 0;border-bottom:1px solid #E6ECEB;color:#0E1116;font-size:15px;font-weight:500;word-break:break-word;">
          <a href="mailto:${safeEmail}" style="color:#0B6E65;text-decoration:none;">${safeEmail}</a>
        </td>
      </tr>`
    : '';

  const phoneRow = safePhone
    ? `
      <tr>
        <td style="padding:12px 0;border-bottom:1px solid #E6ECEB;color:#555E6D;font-size:13px;font-weight:600;width:150px;vertical-align:top;">Phone Number</td>
        <td style="padding:12px 0;border-bottom:1px solid #E6ECEB;color:#0E1116;font-size:15px;font-weight:500;word-break:break-word;">
          <a href="tel:${safePhone.replace(/\s+/g, '')}" style="color:#0E1116;text-decoration:none;">${safePhone}</a>
        </td>
      </tr>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>New Enquiry — Scalarow Website</title>
  </head>
  <body style="margin:0;padding:24px 16px;background-color:#F7FAFA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0E1116;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:560px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E2E8E7;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="background-color:#0E1116;padding:22px 28px;border-bottom:3px solid #FF9F1C;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#FF9F1C;">SCALAROW</p>
          <h1 style="margin:0;font-size:20px;font-weight:700;letter-spacing:-0.02em;color:#FFFFFF;">New Website Enquiry</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px 18px;">
          <p style="margin:0 0 18px;font-size:14px;line-height:1.55;color:#3A414E;">
            You received a new enquiry from <strong>scalarow.com</strong>.
          </p>
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
            <tr>
              <td style="padding:12px 0;border-bottom:1px solid #E6ECEB;color:#555E6D;font-size:13px;font-weight:600;width:150px;vertical-align:top;">Customer Name</td>
              <td style="padding:12px 0;border-bottom:1px solid #E6ECEB;color:#0E1116;font-size:15px;font-weight:600;word-break:break-word;">${safeName}</td>
            </tr>
            ${emailRow}
            ${phoneRow}
            <tr>
              <td style="padding:12px 0;color:#555E6D;font-size:13px;font-weight:600;width:150px;vertical-align:top;">Submitted</td>
              <td style="padding:12px 0;color:#3A414E;font-size:14px;font-weight:400;">${safeDate}</td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 28px;background-color:#FAFAF8;border-top:1px solid #E6ECEB;font-size:12px;color:#555E6D;">
          Sent automatically from <a href="https://www.scalarow.com" style="color:#0B6E65;text-decoration:none;">www.scalarow.com</a>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  return typeof req.body === 'object' ? req.body : {};
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body = parseBody(req);
  if (body === null) {
    return res.status(400).json({ error: 'Invalid request payload.' });
  }

  // Honeypot trap: silently accept bot submissions without sending mail
  const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
  if (honeypot) {
    return res.status(200).json({ ok: true });
  }

  const now = Date.now();

  // Basic timing check against instant automated posts
  if (typeof body.startedAt === 'number' && Number.isFinite(body.startedAt)) {
    const elapsed = now - body.startedAt;
    if (elapsed >= 0 && elapsed < MIN_SUBMIT_ELAPSED_MS) {
      return res.status(200).json({ ok: true });
    }
  }

  const fullName = stripControlChars(body.fullName).slice(0, 120);
  const email = stripControlChars(body.email).slice(0, 254);
  const phone = stripControlChars(body.phone).slice(0, 40);

  if (!fullName) {
    return res.status(400).json({ error: 'Please enter your full name.' });
  }

  if (!email) {
    return res.status(400).json({ error: 'Please enter your email address.' });
  }

  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  if (!phone) {
    return res.status(400).json({ error: 'Please enter your phone number.' });
  }

  if (!isValidPhoneNumber(phone)) {
    return res.status(400).json({
      error: 'Please enter a valid phone number (e.g. +91 98765 43210 or 9876543210).',
    });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip, now)) {
    return res.status(429).json({
      error: 'Too many enquiries sent recently. Please wait a few minutes and try again.',
    });
  }

  const signature = `${fullName.toLowerCase()}|${email.toLowerCase()}|${phone.replace(/\s+/g, '')}`;
  if (isDuplicateSubmission(signature, now)) {
    return res.status(409).json({
      error: 'This enquiry was already submitted. Please wait a moment before sending again.',
    });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error('[api/enquiry] Server configuration error: RESEND_API_KEY is not set.');
    return res.status(500).json({
      error: 'Enquiry delivery is not configured yet. Please email hello@scalarow.com directly.',
    });
  }

  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const submittedAt = formatSubmissionTimestamp(new Date(now));

  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: 'New Enquiry — Scalarow Website',
      text: buildEmailText({ fullName, email, phone, submittedAt }),
      html: buildEmailHtml({ fullName, email, phone, submittedAt }),
    });

    if (error || !data?.id) {
      console.error(
        '[api/enquiry] Resend rejected send:',
        error?.name || 'UnknownError',
        error?.message || 'No email ID returned'
      );
      return res.status(502).json({
        error: 'We could not send your enquiry right now. Please try again or email hello@scalarow.com.',
      });
    }

    recentSubmissions.set(signature, now);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(
      '[api/enquiry] Network error sending enquiry:',
      err?.name || 'Error'
    );
    return res.status(502).json({
      error: 'We could not send your enquiry right now. Please try again or email hello@scalarow.com.',
    });
  }
}
