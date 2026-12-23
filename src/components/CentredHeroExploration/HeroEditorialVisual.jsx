/**
 * Inline hero illustration representing connected digital systems:
 * browser window (top left) → phone (center, tallest) → automation card (bottom right),
 * joined by a single right-angle orange flow line with a traveling dot and tick pop.
 */
export default function HeroEditorialVisual() {
  return (
    <svg
      className="hero-editorial-svg"
      viewBox="0 0 560 320"
      width="560"
      height="320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {/* Connected right-angle orange flow line (browser → phone → card) */}
      <g className="hero-flow-connectors">
        <path
          d="M160 93 H188 V160 H216"
          stroke="var(--brand-orange)"
          strokeWidth="2"
          strokeLinejoin="miter"
          fill="none"
        />
        <path
          d="M344 160 H372 V248 H400"
          stroke="var(--brand-orange)"
          strokeWidth="2"
          strokeLinejoin="miter"
          fill="none"
        />
      </g>

      {/* Traveling orange signal dot (animated via CSS transform) */}
      <circle
        className="hero-flow-dot"
        cx="0"
        cy="0"
        r="4.5"
        fill="var(--brand-orange)"
      />

      {/* 1. Browser window (top left) */}
      <g>
        <rect
          x="12"
          y="38"
          width="148"
          height="110"
          rx="8"
          fill="var(--bg-canvas)"
          stroke="var(--ink-primary)"
          strokeWidth="1.5"
        />
        {/* Top bar divider */}
        <line
          x1="12"
          y1="64"
          x2="160"
          y2="64"
          stroke="var(--ink-primary)"
          strokeWidth="1.5"
        />
        {/* Three grey dots */}
        <circle cx="26" cy="51" r="3.5" fill="var(--ink-on-dark-muted)" />
        <circle cx="38" cy="51" r="3.5" fill="var(--ink-on-dark-muted)" />
        <circle cx="50" cy="51" r="3.5" fill="var(--ink-on-dark-muted)" />
        {/* Grey placeholder blocks */}
        <rect
          x="26"
          y="78"
          width="52"
          height="56"
          rx="4"
          fill="var(--rule-light)"
        />
        <rect
          x="88"
          y="78"
          width="58"
          height="10"
          rx="3"
          fill="var(--ink-on-dark-muted)"
        />
        <rect
          x="88"
          y="95"
          width="50"
          height="7"
          rx="2.5"
          fill="var(--rule-light)"
        />
        <rect
          x="88"
          y="107"
          width="38"
          height="7"
          rx="2.5"
          fill="var(--rule-light)"
        />
        {/* Small orange button */}
        <rect
          x="88"
          y="119"
          width="36"
          height="15"
          rx="4"
          fill="var(--brand-orange)"
        />
      </g>

      {/* 2. Phone (center, tallest) */}
      <g>
        <rect
          x="216"
          y="28"
          width="128"
          height="264"
          rx="20"
          fill="var(--bg-canvas)"
          stroke="var(--ink-primary)"
          strokeWidth="1.5"
        />
        {/* Top speaker bar */}
        <rect
          x="264"
          y="42"
          width="32"
          height="4"
          rx="2"
          fill="var(--ink-on-dark-muted)"
        />
        {/* Four rounded tiles: orange, grey, grey, dark teal */}
        <rect
          x="230"
          y="64"
          width="45"
          height="45"
          rx="8"
          fill="var(--brand-orange)"
        />
        <rect
          x="285"
          y="64"
          width="45"
          height="45"
          rx="8"
          fill="var(--rule-light)"
        />
        <rect
          x="230"
          y="119"
          width="45"
          height="45"
          rx="8"
          fill="var(--rule-light)"
        />
        <rect
          x="285"
          y="119"
          width="45"
          height="45"
          rx="8"
          fill="var(--accent-teal-text)"
        />
        {/* Simple teal line chart */}
        <line
          x1="230"
          y1="258"
          x2="330"
          y2="258"
          stroke="var(--rule-strong)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <polyline
          points="232,246 254,232 276,238 302,208 328,194"
          stroke="var(--brand-teal)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="328" cy="194" r="3.5" fill="var(--brand-teal)" />
        {/* Bottom home indicator */}
        <rect
          x="256"
          y="275"
          width="48"
          height="4"
          rx="2"
          fill="var(--ink-on-dark-muted)"
        />
      </g>

      {/* 3. Automation card (bottom right) */}
      <g>
        <rect
          x="400"
          y="214"
          width="148"
          height="68"
          rx="8"
          fill="var(--bg-canvas)"
          stroke="var(--ink-primary)"
          strokeWidth="1.5"
        />
        {/* Connecting lines between circle edges */}
        <line
          x1="443"
          y1="248"
          x2="461"
          y2="248"
          stroke="var(--ink-primary)"
          strokeWidth="1.5"
        />
        <line
          x1="487"
          y1="248"
          x2="505"
          y2="248"
          stroke="var(--ink-primary)"
          strokeWidth="1.5"
        />
        {/* Three connected circles */}
        <circle
          cx="430"
          cy="248"
          r="13"
          fill="var(--bg-canvas)"
          stroke="var(--ink-primary)"
          strokeWidth="1.5"
        />
        <circle
          cx="474"
          cy="248"
          r="13"
          fill="var(--bg-canvas)"
          stroke="var(--ink-primary)"
          strokeWidth="1.5"
        />
        <circle
          cx="518"
          cy="248"
          r="13"
          fill="var(--brand-teal)"
          stroke="var(--ink-primary)"
          strokeWidth="1.5"
        />
        {/* White tick centered at (518, 248) so CSS scale pops from its exact center */}
        <g transform="translate(518 248)">
          <path
            className="hero-flow-tick"
            d="M-5.5 0.5 L-1.7 4.3 L5.5 -4"
            stroke="var(--bg-canvas)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      </g>
    </svg>
  );
}
