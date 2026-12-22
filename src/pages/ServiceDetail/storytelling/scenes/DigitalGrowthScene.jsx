import gsap from 'gsap';
import './DigitalGrowthScene.css';

/**
 * GSAP choreography for Digital Growth — "Missed Opportunities".
 * Pure qualitative funnel story (strictly zero invented metrics or percentages).
 */
export function buildDigitalGrowthTimeline(tl, root) {
  const q = (sel) => root.querySelector(sel);
  const qa = (sel) => Array.from(root.querySelectorAll(sel));

  const serpPanel = q('.dg-panel--serp');
  const landingPanel = q('.dg-panel--landing');
  const emptyPanel = q('.dg-panel--empty');
  const popup = q('.dg-popup');
  const youResult = q('.dg-result--you');
  const traceTag = q('.dg-trace__tag');
  const traceNodes = qa('.dg-trace__node');

  gsap.set(serpPanel, { opacity: 1, y: 0 });
  gsap.set(landingPanel, { opacity: 0, y: 18 });
  gsap.set(emptyPanel, { opacity: 0, y: 12 });
  gsap.set(popup, { opacity: 0 });
  gsap.set(traceTag, { opacity: 0 });

  // ── ACT 01: SEARCH DISCOVERY (0.0 → 3.1s) ────────────────────────────
  if (traceNodes[0]) tl.to(traceNodes[0], { color: '#FFFFFF', duration: 0.25 }, 0.2);
  tl.to(youResult, { scale: 1.015, duration: 0.4, ease: 'power2.out' }, 1.6);

  // ── ACT 02: SLOW ARRIVAL + POPUP OBSTRUCTION (3.1 → 6.6s) ────────────
  tl.to(serpPanel, { opacity: 0, y: -12, duration: 0.45, ease: 'power2.in' }, 3.1);
  tl.to(landingPanel, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 3.35);
  if (traceNodes[1]) tl.to(traceNodes[1], { color: '#FFFFFF', duration: 0.25 }, 3.4);
  tl.to(popup, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 4.2);

  // ── ACT 03: UNCLEAR PATH FORWARD (6.6 → 10.1s) ───────────────────────
  tl.to(popup, { opacity: 0, duration: 0.3 }, 6.6);
  if (traceNodes[2]) tl.to(traceNodes[2], { color: '#FFBF69', duration: 0.25 }, 6.75);

  // ── ACT 04: EXIT & MISSING TRACKING (10.1 → 13.4s) ───────────────────
  tl.to(traceTag, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 10.2);
  if (traceNodes[3]) tl.to(traceNodes[3], { color: '#FF9F1C', duration: 0.25 }, 10.25);

  // ── ACT 05: SILENT LOSS (13.4 → 15.6s) ───────────────────────────────
  tl.to(landingPanel, { opacity: 0, y: -10, duration: 0.45 }, 13.3);
  tl.to(emptyPanel, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 13.55);
}

export function DigitalGrowthScene() {
  return (
    <div className="dg-scene" aria-hidden="true">
      <div className="dg-stage">
        {/* Minimal Qualitative Journey Trace (No Fake Metrics) */}
        <div className="dg-trace">
          <div className="dg-trace__steps">
            <span className="dg-trace__node">Search</span>
            <span>→</span>
            <span className="dg-trace__node">Landing</span>
            <span>→</span>
            <span className="dg-trace__node">Unclear path</span>
            <span>→</span>
            <span className="dg-trace__node">Exited</span>
          </div>
          <span className="dg-trace__tag">Enquiry event not tracked</span>
        </div>

        {/* Dynamic Panels */}
        <div className="dg-canvas">
          {/* Panel 1: Search Results */}
          <div className="dg-panel dg-panel--serp">
            <div className="dg-serp-bar">
              <span>⌕</span>
              <span>commercial electrical maintenance</span>
            </div>
            <div className="dg-serp-list">
              <div className="dg-result">
                <div className="dg-result__url">competitor-one.co</div>
                <div className="dg-result__title">Commercial Electrical Maintenance &amp; Testing</div>
                <div className="dg-result__desc">Clear service scope, coverage area, and direct booking.</div>
              </div>
              <div className="dg-result">
                <div className="dg-result__url">competitor-two.co</div>
                <div className="dg-result__title">Scheduled Facility Maintenance for Offices</div>
                <div className="dg-result__desc">Dedicated inspection plans with clear response details.</div>
              </div>
              <div className="dg-result dg-result--you">
                <div className="dg-result__url">yourbusiness.co/page-2</div>
                <div className="dg-result__title">Home — Welcome to Our Website</div>
                <div className="dg-result__desc">Vague listing title makes buyers hesitate before clicking.</div>
              </div>
            </div>
          </div>

          {/* Panel 2: Landing Page Friction */}
          <div className="dg-panel dg-panel--landing">
            <div className="dg-landing-body">
              <div>
                <h4 className="dg-lp-h">Committed to delivering excellence every day.</h4>
                <p className="dg-lp-p">
                  Generic messaging fails to confirm service fit, location, or how to request a
                  straightforward quote.
                </p>
              </div>
              <div className="dg-lp-deadend">
                <span className="dg-lp-link">Read more</span>
                <span className="dg-lp-link">Archive</span>
              </div>

              <div className="dg-popup">
                <div className="dg-popup__box">
                  <strong>Join our mailing list</strong>
                  <p>Interrupting the visitor before they read what you offer.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Panel 3: Quiet Empty Inbox */}
          <div className="dg-panel dg-panel--empty">
            <div className="dg-empty-title">No new enquiries</div>
            <p className="dg-empty-sub">
              Visitors arrived from search, hit friction, and left—without any tracking event to
              show where they dropped off.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
