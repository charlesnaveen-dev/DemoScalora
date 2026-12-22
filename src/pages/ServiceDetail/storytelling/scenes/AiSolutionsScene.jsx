import gsap from 'gsap';
import './AiSolutionsScene.css';

/**
 * GSAP choreography for AI Solutions — "Information Overload".
 * Grounded document & search interface — zero sci-fi neon or robot imagery.
 */
export function buildAiSolutionsTimeline(tl, root) {
  const q = (sel) => root.querySelector(sel);
  const qa = (sel) => Array.from(root.querySelectorAll(sel));

  const queryEl = q('.ai-search-query');
  const sources = qa('.ai-source-row');
  const docPreview = q('.ai-doc-preview');
  const tickets = qa('.ai-ticket');
  const decision = q('.ai-decision-card');

  gsap.set(sources, { opacity: 0, y: 10 });
  gsap.set(docPreview, { opacity: 0, y: 8 });
  gsap.set(tickets, { opacity: 0, x: 10 });
  gsap.set(decision, { opacity: 0, y: 8 });
  if (queryEl) tl.set(queryEl, { innerText: 'Search company records…', color: '#7D8592' }, 0);

  // ── ACT 01: MIXED SOURCES ARRIVE (0.0 → 3.1s) ────────────────────────
  tl.to(sources.slice(0, 2), { opacity: 1, y: 0, duration: 0.5, stagger: 0.3, ease: 'power2.out' }, 0.35);

  // ── ACT 02: SEARCHING COMPETING VERSIONS (3.1 → 6.6s) ────────────────
  if (queryEl) {
    tl.set(queryEl, { innerText: 'cancellation', color: '#161A20' }, 3.15);
    tl.set(queryEl, { innerText: 'cancellation terms', color: '#161A20' }, 3.55);
  }
  tl.to(sources.slice(2), { opacity: 1, y: 0, duration: 0.45, stagger: 0.25, ease: 'power2.out' }, 3.85);
  tl.to(
    sources[1],
    { borderColor: '#FF9F1C', backgroundColor: 'rgba(255, 159, 28, 0.1)', duration: 0.35 },
    5.1
  );
  tl.to(
    sources[2],
    { borderColor: '#FF9F1C', backgroundColor: 'rgba(255, 159, 28, 0.1)', duration: 0.35 },
    5.45
  );

  // ── ACT 03: BURIED CLAUSE SKIM (6.6 → 10.1s) ─────────────────────────
  tl.to(docPreview, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 6.7);

  // ── ACT 04: MANUAL SUPPORT QUEUE BUILDS (10.1 → 13.4s) ───────────────
  tl.to(tickets, { opacity: 1, x: 0, duration: 0.38, stagger: 0.35, ease: 'power2.out' }, 10.15);

  // ── ACT 05: DECISION STALLED (13.4 → 15.6s) ──────────────────────────
  tl.to(decision, { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out' }, 13.5);
}

export function AiSolutionsScene() {
  return (
    <div className="ai-scene" aria-hidden="true">
      <div className="ai-stage">
        {/* Left: Realistic Document Search Workspace */}
        <div className="ai-workspace">
          <div className="ai-searchbar">
            <span className="ai-search-icon">⌕</span>
            <span className="ai-search-query">Search company records…</span>
            <span className="ai-search-caret" />
          </div>

          <div className="ai-results">
            <div className="ai-source-row">
              <div>
                <div className="ai-source-title">Client_Policy_Handbook.pdf</div>
                <div className="ai-source-meta">Shared Drive · 18 pages · Modified 2024</div>
              </div>
              <span className="ai-source-badge">PDF</span>
            </div>

            <div className="ai-source-row">
              <div>
                <div className="ai-source-title">Service_Terms_v2_DRAFT.docx</div>
                <div className="ai-source-meta">Operations Folder · Clause 4.2 · 14 days notice</div>
              </div>
              <span className="ai-source-badge">Conflict</span>
            </div>

            <div className="ai-source-row">
              <div>
                <div className="ai-source-title">Re: Updated notice period</div>
                <div className="ai-source-meta">Email thread · 8 months ago · 30 days notice</div>
              </div>
              <span className="ai-source-badge">Email</span>
            </div>

            <div className="ai-source-row">
              <div>
                <div className="ai-source-title">Vendor_Schedule_Notes.txt</div>
                <div className="ai-source-meta">Team Chat Export · Unverified copy</div>
              </div>
              <span className="ai-source-badge">Notes</span>
            </div>

            <div className="ai-doc-preview">
              ...section 4.2(b) applies to commercial renewals unless superseded by the regional
              amendment issued in Q3. <span className="ai-doc-clause">Notice period must be
              verified against signed addendum</span> prior to confirming refund eligibility with
              the customer...
            </div>
          </div>
        </div>

        {/* Right: Waiting Support Queue & Delayed Decision */}
        <div className="ai-side">
          <div className="ai-queue-panel">
            <span className="ai-panel-title">Waiting replies</span>
            <div className="ai-ticket">&ldquo;What is your current lead time?&rdquo;</div>
            <div className="ai-ticket">&ldquo;Can we amend order #412?&rdquo;</div>
            <div className="ai-ticket">&ldquo;Which policy applies after renewal?&rdquo;</div>
          </div>

          <div className="ai-decision-card">
            <span className="ai-decision-title">Decision stalled</span>
            <span className="ai-decision-copy">
              Pending manual check across 4 conflicting files.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
