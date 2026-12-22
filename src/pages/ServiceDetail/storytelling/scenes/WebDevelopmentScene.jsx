import gsap from 'gsap';
import './WebDevelopmentScene.css';

/**
 * GSAP choreography for Web Development — "Losing the Visitor".
 * Directed with deliberate pacing, motivated camera moves, stillness, and
 * compositor-only properties (transform, opacity).
 */
export function buildWebDevelopmentTimeline(tl, root) {
  const q = (sel) => root.querySelector(sel);
  const qa = (sel) => Array.from(root.querySelectorAll(sel));

  const camera = q('.wd-camera');
  const loadbar = q('.wd-loadbar');
  const skeleton = q('.wd-skeleton');
  const shiftBanner = q('.wd-shift-banner');
  const siteBody = q('.wd-site-body');
  const page = q('.wd-page');
  const cursor = q('.wd-cursor');
  const navLinks = qa('.wd-site-link');
  const noteShift = q('.wd-note-tag--shift');
  const noteNav = q('.wd-note-tag--nav');
  const noteForm = q('.wd-note-tag--form');
  const phoneInset = q('.wd-phone-inset');
  const browser = q('.wd-browser');
  const closeBtn = q('.wd-tab__close');

  const getRelCenter = (el) => {
    if (!el || !browser) return { x: 256, y: 21 };
    const bRect = browser.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    // Account for scale reset when reading target positions
    const scaleX = browser.offsetWidth ? bRect.width / browser.offsetWidth : 1;
    const scaleY = browser.offsetHeight ? bRect.height / browser.offsetHeight : 1;
    return {
      x: (eRect.left - bRect.left + eRect.width / 2) / (scaleX || 1) - 6,
      y: (eRect.top - bRect.top + eRect.height / 2) / (scaleY || 1) - 4,
    };
  };

  const closeTarget = getRelCenter(closeBtn);
  const nav0Target = navLinks[0] ? getRelCenter(navLinks[0]) : { x: 350, y: 126 };
  const nav1Target = navLinks[1] ? getRelCenter(navLinks[1]) : { x: 425, y: 126 };

  const tab = q('.wd-tab--active');
  const tabBlank = q('.wd-tab--blank');
  const closeRing = q('.wd-tab__close-ring');
  const blankState = q('.wd-blank-state');
  const urlText = q('.wd-url-text');

  // Establish clean initial frame
  gsap.set(camera, { scale: 1, x: 0, y: 0 });
  gsap.set(loadbar, { scaleX: 0, opacity: 1 });
  gsap.set(skeleton, { opacity: 1 });
  gsap.set(shiftBanner, { y: -44, opacity: 0 });
  gsap.set(siteBody, { y: -32 });
  gsap.set(page, { y: 0 });
  gsap.set(cursor, { opacity: 0, x: 420, y: 240 });
  gsap.set([noteShift, noteNav, noteForm], { opacity: 0, y: 6 });
  gsap.set(phoneInset, { opacity: 0, y: 24, scale: 0.96 });
  gsap.set(tab, { opacity: 1, scaleX: 1, transformOrigin: 'left center' });
  gsap.set(tabBlank, { opacity: 0 });
  gsap.set(closeRing, { opacity: 0, scale: 0.5 });
  gsap.set(blankState, { opacity: 0 });

  // ── ACT 01: ARRIVAL (0.0 → 3.1s) ──────────────────────────────────────
  tl.to(loadbar, { scaleX: 0.42, duration: 1.4, ease: 'power1.out' }, 0.2);
  tl.to(loadbar, { scaleX: 0.68, duration: 1.15, ease: 'none' }, 1.6);
  tl.to(camera, { scale: 1.015, duration: 2.8, ease: 'power1.out' }, 0.2);

  // ── ACT 02: HESITATION & LAYOUT SHIFT (3.1 → 6.6s) ───────────────────
  tl.to(loadbar, { scaleX: 1, duration: 0.35, ease: 'power2.out' }, 3.1);
  tl.to(loadbar, { opacity: 0, duration: 0.25 }, 3.45);
  tl.to(skeleton, { opacity: 0, duration: 0.35, ease: 'power2.out' }, 3.25);

  tl.to(cursor, { opacity: 1, duration: 0.3 }, 3.7);
  tl.to(shiftBanner, { y: 0, opacity: 1, duration: 0.32, ease: 'power3.out' }, 4.2);
  tl.to(siteBody, { y: 0, duration: 0.32, ease: 'power3.out' }, 4.2);
  tl.to(noteShift, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 4.6);
  tl.to(noteShift, { opacity: 0, duration: 0.3 }, 6.2);

  // ── ACT 03: SEARCHING & CONFUSION (6.6 → 10.2s) ──────────────────────
  tl.to(camera, { scale: 1.035, y: 4, duration: 1.2, ease: 'power2.inOut' }, 6.6);
  tl.to(cursor, { x: nav0Target.x, y: nav0Target.y + 34, duration: 0.8, ease: 'power2.inOut' }, 6.7);
  if (navLinks[0]) {
    tl.to(navLinks[0], { backgroundColor: 'rgba(255, 159, 28, 0.22)', color: '#11151C', duration: 0.25 }, 7.45);
    tl.to(navLinks[0], { backgroundColor: 'rgba(255, 159, 28, 0)', color: '#5C6470', duration: 0.25 }, 8.0);
  }
  tl.to(cursor, { x: nav1Target.x, y: nav1Target.y + 34, duration: 0.5, ease: 'power2.inOut' }, 7.95);
  if (navLinks[1]) {
    tl.to(navLinks[1], { backgroundColor: 'rgba(255, 159, 28, 0.22)', color: '#11151C', duration: 0.25 }, 8.4);
  }
  tl.to(noteNav, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 7.6);
  tl.to(noteNav, { opacity: 0, duration: 0.28 }, 9.0);
  tl.to(page, { y: -150, duration: 1.15, ease: 'power2.inOut' }, 9.0);
  tl.to(cursor, { x: 490, y: 245, duration: 0.9, ease: 'power2.inOut' }, 9.1);

  // ── ACT 04: FRICTION — BURIED FORM + MOBILE BREAKAGE (10.2 → 13.6s) ──
  tl.to(page, { y: -255, duration: 0.95, ease: 'power2.inOut' }, 10.2);
  tl.to(camera, { scale: 1.02, y: 0, duration: 0.95, ease: 'power2.inOut' }, 10.2);
  tl.to(noteForm, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 10.95);
  if (phoneInset) {
    tl.to(phoneInset, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'power3.out' }, 10.65);
  }
  tl.to(cursor, { x: 445, y: 315, duration: 0.7, ease: 'power2.out' }, 11.1);
  tl.to(cursor, { x: 428, y: 306, duration: 0.45, ease: 'sine.inOut' }, 12.1);

  // ── ACT 05: EXIT — CLOSE THE TAB (13.6 → 16.0s) ──────────────────────
  tl.to(noteForm, { opacity: 0, duration: 0.25 }, 13.4);
  if (phoneInset) {
    tl.to(phoneInset, { opacity: 0, y: 12, duration: 0.35 }, 13.4);
  }
  tl.to(camera, { scale: 1, y: 0, duration: 0.75, ease: 'power2.out' }, 13.55);
  tl.to(cursor, { x: closeTarget.x, y: closeTarget.y, duration: 0.72, ease: 'power2.inOut' }, 13.65);
  tl.to(closeRing, { opacity: 0.95, scale: 1.6, duration: 0.22, ease: 'power2.out' }, 14.42);
  tl.to(closeRing, { opacity: 0, scale: 2.1, duration: 0.22, ease: 'power2.out' }, 14.62);
  tl.to(tab, { scaleX: 0, opacity: 0, duration: 0.28, ease: 'power2.in' }, 14.55);
  tl.to(tabBlank, { opacity: 1, duration: 0.25, ease: 'power2.out' }, 14.72);
  tl.to(blankState, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 14.68);
  tl.to(cursor, { opacity: 0, duration: 0.3 }, 14.95);
  if (urlText) {
    tl.set(urlText, { innerText: 'New Tab' }, 14.72);
  }
}

export function WebDevelopmentScene() {
  return (
    <div className="wd-scene" aria-hidden="true">
      <div className="wd-camera">
        <div className="wd-browser">
          {/* Browser Chrome */}
          <div className="wd-chrome">
            <div className="wd-tabstrip">
              <div className="wd-window-dots">
                <span />
                <span />
                <span />
              </div>

              <div className="wd-tab wd-tab--active">
                <span className="wd-tab__left">
                  <span className="wd-tab__favicon" />
                  <span className="wd-tab__title">Alder &amp; Finch Advisory</span>
                </span>
                <span className="wd-tab__close">
                  ×
                  <span className="wd-tab__close-ring" />
                </span>
              </div>

              <div className="wd-tab wd-tab--blank">
                <span className="wd-tab__title">New Tab</span>
              </div>
            </div>

            <div className="wd-addressbar">
              <span className="wd-nav-icons">‹ › ↻</span>
              <div className="wd-url-field">
                <span className="wd-url-lock" />
                <span className="wd-url-text">alderfinch.co</span>
              </div>
            </div>

            <div className="wd-loadbar" />
          </div>

          {/* Browser Viewport */}
          <div className="wd-viewport">
            {/* Act 01: Slow loading skeleton */}
            <div className="wd-skeleton">
              <div className="wd-skel-row">
                <div className="wd-skel-bar" style={{ inlineSize: '120px' }} />
                <div className="wd-skel-row" style={{ gap: '0.6rem' }}>
                  <div className="wd-skel-bar" style={{ inlineSize: '46px' }} />
                  <div className="wd-skel-bar" style={{ inlineSize: '54px' }} />
                  <div className="wd-skel-bar" style={{ inlineSize: '44px' }} />
                </div>
              </div>
              <div className="wd-skel-hero">
                <div className="wd-skel-text">
                  <div className="wd-skel-bar" style={{ inlineSize: '40%', blockSize: '8px' }} />
                  <div className="wd-skel-bar" style={{ inlineSize: '88%', blockSize: '18px' }} />
                  <div className="wd-skel-bar" style={{ inlineSize: '68%', blockSize: '18px' }} />
                  <div className="wd-skel-bar" style={{ inlineSize: '78%', blockSize: '9px' }} />
                </div>
                <div className="wd-skel-block">Waiting for media…</div>
              </div>
              <span className="wd-skel-status">Loading resources…</span>
            </div>

            {/* Scrolling website content */}
            <div className="wd-page">
              <div className="wd-shift-banner">
                <span>Quarterly briefing PDF available — subscribe for enterprise updates.</span>
                <span className="wd-shift-banner__btn">Accept</span>
              </div>

              <div className="wd-site-body">
                <nav className="wd-site-nav">
                  <span className="wd-site-brand">Alder &amp; Finch</span>
                  <div className="wd-site-links">
                    <span className="wd-site-link">Solutions</span>
                    <span className="wd-site-link">Approach</span>
                    <span className="wd-site-link">Capabilities</span>
                    <span className="wd-site-link">Framework</span>
                    <span className="wd-site-link">Insights</span>
                    <span className="wd-site-link">More</span>
                  </div>
                </nav>

                <div className="wd-site-hero">
                  <div>
                    <span className="wd-site-kicker">Strategic Partner</span>
                    <h4 className="wd-site-h1">
                      Integrated outcomes for evolving enterprises.
                    </h4>
                    <p className="wd-site-sub">
                      Leveraging multidisciplinary methodologies to align organisational
                      potential across dynamic market contexts.
                    </p>
                    <div className="wd-site-btn-row">
                      <span className="wd-site-btn-ghost">Learn more</span>
                      <span className="wd-site-btn-ghost">Our philosophy</span>
                    </div>
                  </div>
                  <div className="wd-site-hero-box">
                    <span>[ stock_banner_final.jpg ]</span>
                  </div>
                </div>

                <div className="wd-site-mid">
                  <div className="wd-mid-card">
                    <strong>Transformation</strong>
                    <span>Alignment strategies tailored for multi-tiered stakeholders.</span>
                  </div>
                  <div className="wd-mid-card">
                    <strong>Enablement</strong>
                    <span>Cohesive pathways supporting operational continuity.</span>
                  </div>
                  <div className="wd-mid-card">
                    <strong>Perspective</strong>
                    <span>Research-informed advisory without clear service scope.</span>
                  </div>
                </div>

                <div className="wd-site-contact">
                  <div>
                    <div className="wd-contact-title">Submit an enquiry</div>
                    <p className="wd-contact-note">
                      Complete every required field below before our team can review your request.
                    </p>
                  </div>
                  <div>
                    <div className="wd-form-grid">
                      <div className="wd-field">Full name *</div>
                      <div className="wd-field">Work email *</div>
                      <div className="wd-field">Company size *</div>
                      <div className="wd-field">Budget band *</div>
                      <div className="wd-field wd-field--wide">Project summary &amp; department *</div>
                    </div>
                    <div className="wd-form-submit">Submit request</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quiet directed annotation callouts */}
            <div className="wd-note-tag wd-note-tag--shift">
              <span className="wd-note-tag__dot" />
              <span>Late banner shifted layout</span>
            </div>
            <div className="wd-note-tag wd-note-tag--nav">
              <span className="wd-note-tag__dot" />
              <span>Unclear service labels</span>
            </div>
            <div className="wd-note-tag wd-note-tag--form">
              <span className="wd-note-tag__dot" />
              <span>Buried enquiry path</span>
            </div>

            {/* Empty Tab state after close */}
            <div className="wd-blank-state">
              <div className="wd-blank-state__bar">Search or enter website name</div>
              <span className="wd-blank-state__caption">Tab closed — visitor gone</span>
            </div>
          </div>

          {/* Realistic pointer cursor */}
          <svg
            className="wd-cursor"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 3L19 12.2L12.1 13.5L9.2 20L5 3Z"
              fill="#11151B"
              stroke="#FFFFFF"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Mobile Breakage Inset (Act 04) */}
        <div className="wd-phone-inset">
          <div className="wd-phone-screen">
            <div className="wd-phone-notch" />
            <div className="wd-phone-broken-title">Integrated outcomes for</div>
            <div className="wd-phone-broken-row">
              <span className="wd-phone-chip">Solutions</span>
              <span className="wd-phone-chip">Approach</span>
              <span className="wd-phone-chip">Framework</span>
            </div>
            <div className="wd-phone-broken-btn">Submit enquiry →</div>
          </div>
          <div className="wd-phone-label">Clipped on mobile</div>
        </div>
      </div>
    </div>
  );
}
