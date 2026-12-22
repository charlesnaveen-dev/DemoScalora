import gsap from 'gsap';
import './SoftwareDevelopmentScene.css';

/**
 * GSAP choreography for Software Development — "Scattered Operations".
 */
export function buildSoftwareDevelopmentTimeline(tl, root) {
  const q = (sel) => root.querySelector(sel);
  const qa = (sel) => Array.from(root.querySelectorAll(sel));

  const stage = q('.sw-stage');
  const sheets = qa('.sw-sheet');
  const paths = qa('.sw-path');
  const rowTargets = qa('.sw-row--target');
  const conflictCells = qa('.sw-cell-conflict');
  const dupes = qa('.sw-dupe-file');
  const chatPop = q('.sw-chat-pop');
  const salesQty = q('.sw-js-sales-qty');

  gsap.set(stage, { scale: 1 });
  gsap.set(sheets, { opacity: 0, y: 18 });
  gsap.set(paths, { opacity: 0 });
  gsap.set(rowTargets, { backgroundColor: 'rgba(255, 159, 28, 0)' });
  gsap.set(conflictCells, { backgroundColor: 'transparent', color: '#161A20' });
  gsap.set(dupes, { opacity: 0, y: 10 });
  gsap.set(chatPop, { opacity: 0, y: 10 });
  if (salesQty) {
    tl.set(salesQty, { innerText: '10 units' }, 0);
  }

  // ── ACT 01: SEPARATE FILES (0.0 → 3.1s) ──────────────────────────────
  tl.to(sheets, { opacity: 1, y: 0, duration: 0.55, stagger: 0.25, ease: 'power3.out' }, 0.2);

  // ── ACT 02: MANUAL DUPLICATION (3.1 → 6.6s) ──────────────────────────
  tl.to(rowTargets[0], { backgroundColor: 'rgba(46, 196, 182, 0.18)', duration: 0.35 }, 3.15);
  tl.to(paths, { opacity: 0.9, duration: 0.45 }, 3.55);
  tl.to(rowTargets[1], { backgroundColor: 'rgba(46, 196, 182, 0.18)', duration: 0.35 }, 4.25);
  tl.to(rowTargets[2], { backgroundColor: 'rgba(46, 196, 182, 0.18)', duration: 0.35 }, 5.05);

  // ── ACT 03: CONFLICTING NUMBERS (6.6 → 10.1s) ────────────────────────
  tl.to(stage, { scale: 1.03, duration: 0.9, ease: 'power2.inOut' }, 6.6);
  if (salesQty) {
    tl.set(salesQty, { innerText: '14 units' }, 6.85);
  }
  tl.to(
    conflictCells,
    {
      backgroundColor: 'rgba(255, 159, 28, 0.26)',
      color: '#8A4A00',
      duration: 0.35,
      stagger: 0.22,
    },
    7.0
  );

  // ── ACT 04: DUPLICATE COPIES SPAWN (10.1 → 13.4s) ────────────────────
  tl.to(stage, { scale: 1, duration: 0.8, ease: 'power2.out' }, 10.1);
  tl.to(dupes, { opacity: 1, y: 0, duration: 0.4, stagger: 0.24, ease: 'power2.out' }, 10.35);

  // ── ACT 05: UNMANAGEABLE OVERSIGHT (13.4 → 15.6s) ────────────────────
  tl.to(chatPop, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 13.45);
  tl.to(paths, { opacity: 0.35, duration: 0.4 }, 13.6);
}

export function SoftwareDevelopmentScene() {
  return (
    <div className="sw-scene" aria-hidden="true">
      <div className="sw-stage">
        <svg className="sw-connectors" viewBox="0 0 940 430" preserveAspectRatio="none">
          <path className="sw-path" d="M 290 190 C 330 190, 315 190, 355 190" />
          <path className="sw-path" d="M 595 190 C 630 190, 620 190, 650 190" />
        </svg>

        <div className="sw-grid">
          {/* Sheet 1: Sales */}
          <div className="sw-sheet">
            <div className="sw-sheet__head">
              <span className="sw-sheet__file">Quote_FINAL_v3.xlsx</span>
              <span className="sw-sheet__dept">Sales</span>
            </div>
            <table className="sw-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Qty</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="sw-row--target">
                  <td>Kestrel #418</td>
                  <td className="sw-cell-conflict sw-js-sales-qty">10 units</td>
                  <td>Confirmed</td>
                </tr>
                <tr>
                  <td>Bexley #419</td>
                  <td>6 units</td>
                  <td>Draft</td>
                </tr>
                <tr>
                  <td>Alder #420</td>
                  <td>22 units</td>
                  <td>Sent</td>
                </tr>
              </tbody>
            </table>
            <div className="sw-sheet__foot">Edited 10:12 by Sales</div>
          </div>

          {/* Sheet 2: Operations */}
          <div className="sw-sheet">
            <div className="sw-sheet__head">
              <span className="sw-sheet__file">Schedule_May.csv</span>
              <span className="sw-sheet__dept">Ops</span>
            </div>
            <table className="sw-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Qty</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="sw-row--target">
                  <td>Kestrel #418</td>
                  <td className="sw-cell-conflict">10 units</td>
                  <td>On hold</td>
                </tr>
                <tr>
                  <td>Bexley #419</td>
                  <td>6 units</td>
                  <td>Unassigned</td>
                </tr>
                <tr>
                  <td>Alder #420</td>
                  <td>22 units</td>
                  <td>Booked</td>
                </tr>
              </tbody>
            </table>
            <div className="sw-sheet__foot">Exported manually yesterday</div>
          </div>

          {/* Sheet 3: Accounts */}
          <div className="sw-sheet">
            <div className="sw-sheet__head">
              <span className="sw-sheet__file">Billing_Tracker.xlsx</span>
              <span className="sw-sheet__dept">Finance</span>
            </div>
            <table className="sw-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Qty</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="sw-row--target">
                  <td>Kestrel #418</td>
                  <td className="sw-cell-conflict">Pending</td>
                  <td>Not billed</td>
                </tr>
                <tr>
                  <td>Bexley #419</td>
                  <td>6 units</td>
                  <td>Draft</td>
                </tr>
                <tr>
                  <td>Alder #420</td>
                  <td>22 units</td>
                  <td>Invoiced</td>
                </tr>
              </tbody>
            </table>
            <div className="sw-sheet__foot">Waiting email confirmation</div>
          </div>
        </div>

        {/* Spawned duplicate file copies */}
        <div className="sw-dupes">
          <span className="sw-dupe-file">Quote_FINAL_v4_rev2.xlsx</span>
          <span className="sw-dupe-file">Copy of Billing_Updated.xlsx</span>
          <span className="sw-dupe-file">Schedule_NEW_UseThis.csv</span>
        </div>

        {/* Reconciliation stall message */}
        <div className="sw-chat-pop">
          &ldquo;Which spreadsheet has the real Kestrel #418 quantity?&rdquo;
        </div>
      </div>
    </div>
  );
}
