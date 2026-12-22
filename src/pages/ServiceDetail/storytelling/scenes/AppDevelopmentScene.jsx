import gsap from 'gsap';
import './AppDevelopmentScene.css';

/**
 * GSAP choreography for Application Development — "Disconnected Work".
 */
export function buildAppDevelopmentTimeline(tl, root) {
  const q = (sel) => root.querySelector(sel);

  const stage = q('.ad-stage');
  const portal = q('.ad-win--portal');
  const mail = q('.ad-win--mail');
  const phone = q('.ad-win--phone');
  const mailSelect = q('.ad-mail-select');
  const clipGhost = q('.ad-clip-ghost');
  const addrInput = q('.ad-js-addr');
  const portalStatus = q('.ad-js-portal-status');
  const phoneAlert = q('.ad-phone-alert');
  const phoneStatus = q('.ad-js-phone-status');
  const frictionBar = q('.ad-friction-bar');

  gsap.set(stage, { scale: 1, x: 0, y: 0 });
  gsap.set(portal, { opacity: 1, x: 0, y: 0, scale: 1 });
  gsap.set(mail, { opacity: 0, x: 40, y: 12 });
  gsap.set(phone, { opacity: 0, y: 36, scale: 0.94 });
  gsap.set(mailSelect, { backgroundColor: 'rgba(255, 159, 28, 0)' });
  gsap.set(clipGhost, { opacity: 0, x: 0, y: 0, scale: 0.95 });
  gsap.set(phoneAlert, { opacity: 0, y: 6 });
  gsap.set(frictionBar, { opacity: 0, y: 8 });
  if (addrInput) {
    tl.set(addrInput, { innerText: 'Awaiting revised access code…' }, 0);
  }
  if (portalStatus) {
    tl.set(portalStatus, { innerText: 'Scheduled · Gate A' }, 0);
  }
  if (phoneStatus) {
    tl.set(phoneStatus, { innerText: 'Gate A — Unconfirmed' }, 0);
  }

  // ── ACT 01: OPEN ONE APP (0.0 → 3.0s) ────────────────────────────────
  tl.fromTo(
    portal,
    { y: 14, opacity: 0.85 },
    { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
    0.1
  );
  tl.to(stage, { scale: 1.015, duration: 2.6, ease: 'power1.out' }, 0.2);

  // ── ACT 02: SWITCH TO EMAIL APP (3.0 → 6.4s) ─────────────────────────
  tl.to(portal, { x: -16, scale: 0.97, opacity: 0.72, duration: 0.65, ease: 'power2.inOut' }, 3.0);
  tl.to(mail, { opacity: 1, x: 0, y: 0, duration: 0.65, ease: 'power3.out' }, 3.2);
  // Highlight revised instruction line inside email
  tl.to(
    mailSelect,
    { backgroundColor: 'rgba(255, 159, 28, 0.28)', duration: 0.4, ease: 'power2.out' },
    4.6
  );

  // ── ACT 03: MANUAL COPY-PASTE HANDOFF (6.4 → 10.0s) ──────────────────
  tl.to(clipGhost, { opacity: 1, y: -12, scale: 1, duration: 0.35, ease: 'power2.out' }, 6.45);
  tl.to(mail, { opacity: 0.6, x: 18, scale: 0.96, duration: 0.6, ease: 'power2.inOut' }, 6.8);
  tl.to(portal, { opacity: 1, x: 0, scale: 1, duration: 0.6, ease: 'power2.inOut' }, 6.8);
  tl.to(clipGhost, { x: -240, y: -22, duration: 0.85, ease: 'power2.inOut' }, 6.95);
  tl.to(clipGhost, { opacity: 0, scale: 0.9, duration: 0.25 }, 7.85);
  if (addrInput) {
    tl.set(addrInput, { innerText: 'Use East Dock — PIN 4418', color: '#161A20', borderColor: '#2EC4B6' }, 7.85);
  }
  if (portalStatus) {
    tl.set(portalStatus, { innerText: 'Updated · East Dock' }, 8.0);
  }
  // Bring in handheld Mobile Field App showing older stale state
  tl.to(phone, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'power3.out' }, 8.5);

  // ── ACT 04: SYNC MISMATCH ON WEAK SIGNAL (10.0 → 13.3s) ──────────────
  tl.to(stage, { scale: 1.03, duration: 0.9, ease: 'power2.inOut' }, 10.0);
  tl.to(phoneAlert, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 10.65);
  if (portalStatus) {
    tl.set(portalStatus, { innerText: 'Office: East Dock', className: 'ad-status-pill is-warn ad-js-portal-status' }, 11.1);
  }
  if (phoneStatus) {
    tl.set(phoneStatus, { innerText: 'Field: Gate A (stale)' }, 11.1);
  }

  // ── ACT 05: OPERATIONAL FRICTION (13.3 → 15.6s) ──────────────────────
  tl.to(stage, { scale: 1, duration: 0.7, ease: 'power2.out' }, 13.3);
  tl.to(mail, { opacity: 0.92, x: 0, scale: 0.98, duration: 0.55 }, 13.35);
  tl.to(frictionBar, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 13.7);
}

export function AppDevelopmentScene() {
  return (
    <div className="ad-scene" aria-hidden="true">
      <div className="ad-stage">
        {/* Window 1: Operations Portal */}
        <div className="ad-win ad-win--portal">
          <div className="ad-win__bar">
            <span>Harbourview Refit — Job #204</span>
            <span className="ad-win__app-tag">Web Portal</span>
          </div>
          <div className="ad-win__body">
            <div className="ad-field-row">
              <span className="ad-field-label">Client</span>
              <span className="ad-field-val">Harbourview Clinic</span>
            </div>
            <div className="ad-field-row">
              <span className="ad-field-label">Current status</span>
              <span className="ad-status-pill ad-js-portal-status">Scheduled · Gate A</span>
            </div>
            <div className="ad-field-row">
              <span className="ad-field-label">Access note</span>
              <span className="ad-field-input ad-js-addr">Awaiting revised access code…</span>
            </div>
            <div className="ad-portal-footer">
              <span>Last synced: 08:42</span>
              <span>Manual entry required</span>
            </div>
          </div>
        </div>

        {/* Window 2: Email Inbox */}
        <div className="ad-win ad-win--mail">
          <div className="ad-win__bar">
            <span>Inbox — Revised site access</span>
            <span className="ad-win__app-tag">Email App</span>
          </div>
          <div className="ad-win__body">
            <div className="ad-mail-meta">
              <span className="ad-mail-subject">Re: Tomorrow&apos;s delivery — Job #204</span>
              <span className="ad-mail-from">From: operations@harbourview.example · 09:14</span>
            </div>
            <p className="ad-mail-body">
              Quick change before your team heads out — please{' '}
              <span className="ad-mail-select">use East Dock — PIN 4418</span> instead of Gate A.
              The main loading bay is closed until noon.
            </p>
          </div>
        </div>

        {/* Flying copied snippet */}
        <div className="ad-clip-ghost">Copied: East Dock — PIN 4418</div>

        {/* Window 3: Mobile Field App */}
        <div className="ad-win ad-win--phone">
          <div className="ad-phone-inner">
            <div className="ad-phone-notch" />
            <div className="ad-phone-title">Field Job #204</div>
            <div className="ad-phone-row">
              <span>Arrival instruction</span>
              <strong className="ad-js-phone-status">Gate A — Unconfirmed</strong>
            </div>
            <div className="ad-phone-row">
              <span>Checklist progress</span>
              <strong>3 of 6 items saved</strong>
            </div>
            <div className="ad-phone-alert">Sync failed — offline draft</div>
          </div>
        </div>

        {/* Quiet consequence marker */}
        <div className="ad-friction-bar">
          <span className="ad-friction-dot" />
          <span>Desktop &amp; mobile disagree — job delayed</span>
        </div>
      </div>
    </div>
  );
}
