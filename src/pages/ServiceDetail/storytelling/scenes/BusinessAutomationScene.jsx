import gsap from 'gsap';
import './BusinessAutomationScene.css';

/**
 * GSAP choreography for Business Automation — "Repetitive Work".
 */
export function buildBusinessAutomationTimeline(tl, root) {
  const q = (sel) => root.querySelector(sel);
  const qa = (sel) => Array.from(root.querySelectorAll(sel));

  const request = q('.ba-request');
  const cyclePill = q('.ba-cycle-pill');
  const steps = qa('.ba-step');
  const states = qa('.ba-step__state');
  const fields = qa('.ba-step__field');
  const rewind = q('.ba-rewind-track');
  const queueItems = qa('.ba-queue__item');

  gsap.set(request, { opacity: 0, y: 10 });
  gsap.set(steps, { opacity: 0.45, borderColor: 'rgba(255, 255, 255, 0.14)', backgroundColor: '#191E26' });
  gsap.set(rewind, { opacity: 0, y: 6 });
  gsap.set(queueItems, { opacity: 0, x: -8 });
  if (cyclePill) tl.set(cyclePill, { innerText: 'Cycle 01' }, 0);
  states.forEach((s) => tl.set(s, { innerText: 'Waiting manual copy', color: 'rgba(255, 255, 255, 0.44)' }, 0));
  fields.forEach((f) => tl.set(f, { innerText: '—' }, 0));

  // ── ACT 01: REQUEST ARRIVES (0.0 → 3.1s) ─────────────────────────────
  tl.to(request, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 0.25);

  // ── ACT 02: MANUAL RE-ENTRY ACROSS FOUR APPS (3.1 → 6.6s) ────────────
  steps.forEach((step, idx) => {
    const t = 3.1 + idx * 0.72;
    tl.to(step, { opacity: 1, borderColor: 'rgba(46, 196, 182, 0.65)', duration: 0.3 }, t);
    if (fields[idx]) {
      const text =
        idx === 0
          ? 'Northgate Catering'
          : idx === 1
            ? 'hello@northgate.co'
            : idx === 2
              ? '/2026/Northgate'
              : 'Draft #INV-882';
      tl.set(fields[idx], { innerText: text }, t + 0.12);
    }
    if (states[idx]) {
      tl.set(states[idx], { innerText: 'Typed manually', color: '#CBF3F0' }, t + 0.15);
    }
  });

  // ── ACT 03: STALLED APPROVAL TRAY (6.6 → 10.1s) ──────────────────────
  if (steps[3]) {
    tl.to(
      steps[3],
      { borderColor: '#FF9F1C', backgroundColor: 'rgba(255, 159, 28, 0.1)', duration: 0.4 },
      6.8
    );
  }
  if (states[3]) {
    tl.set(states[3], { innerText: 'Awaiting approval…', color: '#FFBF69' }, 6.85);
  }
  tl.to(queueItems, { opacity: 1, x: 0, duration: 0.38, stagger: 0.42, ease: 'power2.out' }, 7.1);

  // ── ACT 04: SMALL TYPO CASCADES & REWINDS (10.1 → 13.4s) ─────────────
  if (fields[1]) {
    tl.set(fields[1], { innerText: 'helo@nortgate.co', color: '#FFBF69' }, 10.15);
  }
  if (steps[1]) {
    tl.to(steps[1], { borderColor: '#FF9F1C', backgroundColor: 'rgba(255, 159, 28, 0.12)', duration: 0.3 }, 10.2);
  }
  if (states[1]) {
    tl.set(states[1], { innerText: 'Typo bounced email', color: '#FFBF69' }, 10.25);
  }
  if (states[3]) {
    tl.set(states[3], { innerText: 'Blocked — wrong contact', color: '#FF9F1C' }, 10.6);
  }
  tl.to(rewind, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 10.95);

  // ── ACT 05: THE CYCLE REPEATS (13.4 → 15.6s) ─────────────────────────
  if (cyclePill) {
    tl.set(cyclePill, { innerText: 'Cycle 02' }, 13.45);
    tl.set(cyclePill, { innerText: 'Cycle 03' }, 14.55);
  }
  tl.to(request, { y: -4, duration: 0.25, yoyo: true, repeat: 1 }, 13.5);
  tl.to(steps, { borderColor: 'rgba(255, 159, 28, 0.55)', duration: 0.35, stagger: 0.12 }, 13.6);
}

export function BusinessAutomationScene() {
  return (
    <div className="ba-scene" aria-hidden="true">
      <div className="ba-stage">
        {/* Incoming enquiry */}
        <div className="ba-intake-row">
          <div className="ba-request">
            <span className="ba-request__tag">New Enquiry</span>
            <div>
              <div className="ba-request__title">Northgate Catering</div>
              <div className="ba-request__email">hello@northgate.co · Quote request</div>
            </div>
          </div>
          <span className="ba-cycle-pill">Cycle 01</span>
        </div>

        {/* Manual re-entry pipeline */}
        <div className="ba-pipeline">
          <div className="ba-step">
            <span className="ba-step__num">01</span>
            <span className="ba-step__name">Spreadsheet</span>
            <div className="ba-step__field">—</div>
            <span className="ba-step__state">Waiting manual copy</span>
          </div>
          <div className="ba-step">
            <span className="ba-step__num">02</span>
            <span className="ba-step__name">CRM Contact</span>
            <div className="ba-step__field">—</div>
            <span className="ba-step__state">Waiting manual copy</span>
          </div>
          <div className="ba-step">
            <span className="ba-step__num">03</span>
            <span className="ba-step__name">Project Folder</span>
            <div className="ba-step__field">—</div>
            <span className="ba-step__state">Waiting manual copy</span>
          </div>
          <div className="ba-step">
            <span className="ba-step__num">04</span>
            <span className="ba-step__name">Invoice Draft</span>
            <div className="ba-step__field">—</div>
            <span className="ba-step__state">Waiting manual copy</span>
          </div>
        </div>

        {/* Rework loop bar */}
        <div className="ba-rewind-track">
          <span className="ba-rewind-label">Small typo detected — restart manual entry from Step 01</span>
          <span className="ba-rewind-arrow">↺ Rework</span>
        </div>

        {/* Stacking backlog */}
        <div className="ba-queue">
          <span className="ba-queue__label">Queued behind this task:</span>
          <span className="ba-queue__item">Bexley Supply</span>
          <span className="ba-queue__item">Harbourview Clinic</span>
          <span className="ba-queue__item">Kestrel Facilities</span>
        </div>
      </div>
    </div>
  );
}
