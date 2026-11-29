import { useId } from 'react';

/**
 * Shared SVG canvas, hand-drawn ink displacement filters, hatch patterns,
 * ambient Tropical Sunrise washes, and sketchy floating note/card helpers
 * used across all six Section 03 service illustrations.
 */
export function EditorialIllustrationCanvas({ label, children, mood = 'amber' }) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  const primaryGlow = mood === 'teal' ? '#2EC4B6' : '#FF9F1C';
  const secondaryGlow = mood === 'teal' ? '#FF9F1C' : '#2EC4B6';

  return (
    <svg
      viewBox="0 0 560 410"
      className="sd-illustration__svg"
      role="img"
      aria-label={label}
      data-illustration-uid={uid}
    >
      <title>{label}</title>
      <defs>
        {/* Subtle nib tremor for organic hand-drawn contours (never applied to text) */}
        <filter id={`${uid}-ink`} x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.024"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="1.55"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Lighter hand-drawn wobble for delicate facial & detail ink lines */}
        <filter id={`${uid}-soft-ink`} x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.032"
            numOctaves="2"
            seed="13"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="0.85"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Soft Tropical Sunrise atmospheric radial washes (no box border) */}
        <radialGradient id={`${uid}-glow-a`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={primaryGlow} stopOpacity="0.16" />
          <stop offset="55%" stopColor={primaryGlow} stopOpacity="0.05" />
          <stop offset="100%" stopColor={primaryGlow} stopOpacity="0" />
        </radialGradient>

        <radialGradient id={`${uid}-glow-b`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={secondaryGlow} stopOpacity="0.14" />
          <stop offset="60%" stopColor={secondaryGlow} stopOpacity="0.03" />
          <stop offset="100%" stopColor={secondaryGlow} stopOpacity="0" />
        </radialGradient>

        {/* Hand-drawn diagonal crosshatch shading patterns */}
        <pattern
          id={`${uid}-hatch-cream`}
          width="8"
          height="8"
          patternTransform="rotate(38)"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="8"
            stroke="rgba(244, 239, 230, 0.16)"
            strokeWidth="1.2"
          />
        </pattern>

        <pattern
          id={`${uid}-hatch-amber`}
          width="7"
          height="7"
          patternTransform="rotate(-32)"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="7"
            stroke="rgba(255, 159, 28, 0.28)"
            strokeWidth="1.3"
          />
        </pattern>

        <pattern
          id={`${uid}-hatch-teal`}
          width="7"
          height="7"
          patternTransform="rotate(42)"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="7"
            stroke="rgba(46, 196, 182, 0.25)"
            strokeWidth="1.2"
          />
        </pattern>

        <pattern
          id={`${uid}-hatch-dark`}
          width="6"
          height="6"
          patternTransform="rotate(35)"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="6"
            stroke="rgba(14, 17, 22, 0.22)"
            strokeWidth="1.1"
          />
        </pattern>
      </defs>

      {/* Open ambient glows that dissolve cleanly into #0E1116 without any edge */}
      <ellipse cx="305" cy="215" rx="220" ry="155" fill={`url(#${uid}-glow-a)`} />
      <ellipse cx="185" cy="245" rx="170" ry="130" fill={`url(#${uid}-glow-b)`} />

      {typeof children === 'function' ? children(uid) : children}
    </svg>
  );
}

/**
 * Tilted hand-drawn sticky note with curled fold corner, tape strip, and crisp ink copy.
 */
export function SketchStickyNote({
  uid,
  x,
  y,
  w = 104,
  h = 68,
  rotate = -4,
  tone = 'gold',
  line1,
  line2,
  tape = true,
  className = '',
}) {
  const palette = {
    gold: {
      paper: '#FFBF69',
      fold: '#F2A33C',
      ink: '#14171D',
      subInk: '#3A2C14',
      tape: 'rgba(203, 243, 240, 0.72)',
      rule: '#FF9F1C',
    },
    aqua: {
      paper: '#CBF3F0',
      fold: '#8CE0D7',
      ink: '#0F181D',
      subInk: '#174E4A',
      tape: 'rgba(255, 191, 105, 0.78)',
      rule: '#2EC4B6',
    },
    cream: {
      paper: '#F4EFE6',
      fold: '#DED5C6',
      ink: '#14171D',
      subInk: '#4A4E57',
      tape: 'rgba(255, 159, 28, 0.65)',
      rule: '#FF9F1C',
    },
  }[tone];

  const fold = 13;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <g className={`sd-sketch-float ${className}`}>
        {/* Loose crosshatch drop shadow */}
      <path
        d={`M 5 6 L ${w + 4} 6 L ${w + 4} ${h - fold + 4} L ${w - fold + 4} ${h + 4} L 5 ${h + 4} Z`}
        fill={`url(#${uid}-hatch-cream)`}
      />

      {/* Sticky paper polygon with curled bottom-right corner */}
      <g filter={`url(#${uid}-soft-ink)`}>
        <path
          d={`M 0 0 L ${w} 0 L ${w} ${h - fold} L ${w - fold} ${h} L 0 ${h} Z`}
          fill={palette.paper}
          stroke="#151921"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Curled corner flap */}
        <path
          d={`M ${w - fold} ${h} L ${w - fold} ${h - fold} L ${w} ${h - fold} Z`}
          fill={palette.fold}
          stroke="#151921"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        {/* Masking tape strip */}
        {tape && (
          <path
            d={`M ${w * 0.34} -6 L ${w * 0.68} -4.5 L ${w * 0.66} 6.5 L ${w * 0.32} 5 Z`}
            fill={palette.tape}
            stroke="rgba(14, 17, 22, 0.45)"
            strokeWidth="1"
          />
        )}
        {/* Hand-drawn squiggle divider under line 1 */}
        <path
          d={`M 11 ${h * 0.56} Q ${w * 0.35} ${h * 0.53} ${w - 14} ${h * 0.57}`}
          fill="none"
          stroke={palette.rule}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>

      <text
        x="11"
        y={line2 ? h * 0.42 : h * 0.55}
        fill={palette.ink}
        fontSize="11"
        fontWeight="700"
        className="sd-diagram__label"
      >
        {line1}
      </text>
      {line2 && (
        <text
          x="11"
          y={h * 0.78}
          fill={palette.subInk}
          fontSize="9.8"
          fontWeight="600"
          className="sd-diagram__sub"
        >
          {line2}
        </text>
      )}
      </g>
    </g>
  );
}

/**
 * Floating sketch-bordered interface fragment (no boxy chrome — organic dark glass ink).
 */
export function SketchUiCard({
  uid,
  x,
  y,
  w,
  h,
  rotate = 0,
  accent = 'amber',
  tag,
  children,
  className = '',
}) {
  const strokeColor =
    accent === 'teal'
      ? '#2EC4B6'
      : accent === 'cream'
      ? '#EDE6D8'
      : '#FF9F1C';
  const tagFill =
    accent === 'teal'
      ? '#CBF3F0'
      : accent === 'cream'
      ? '#EDE6D8'
      : '#FFBF69';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <g className={`sd-sketch-float ${className}`}>
      {/* Offset pencil shadow */}
      <rect
        x="5"
        y="6"
        width={w}
        height={h}
        rx="10"
        fill="#07090D"
        opacity="0.72"
      />
      {/* Card body + wobbly hand-inked border */}
      <g filter={`url(#${uid}-soft-ink)`}>
        <rect
          x="0"
          y="0"
          width={w}
          height={h}
          rx="10"
          fill="#151A23"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="23"
          x2={w - 10}
          y2="23"
          stroke="rgba(237, 230, 216, 0.16)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
      </g>
      {/* Three sketchy dots */}
      <circle cx="14" cy="12" r="2.2" fill={strokeColor} />
      <circle cx="22" cy="12" r="2.2" fill="rgba(237, 230, 216, 0.35)" />
      {tag && (
        <text
          x={w - 11}
          y="15.5"
          textAnchor="end"
          fill={tagFill}
          fontSize="8.8"
          fontWeight="700"
          letterSpacing="0.06em"
          className="sd-diagram__label"
        >
          {tag}
        </text>
      )}
      {children}
      </g>
    </g>
  );
}

/**
 * Hand-drawn curved connector arrow with ink wobble.
 */
export function SketchArrow({
  uid,
  d,
  tipPoints,
  color = '#FFBF69',
  dashed = false,
  width = 1.8,
}) {
  return (
    <g filter={`url(#${uid}-ink)`}>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? '5 4' : undefined}
      />
      {tipPoints && (
        <polyline
          points={tipPoints}
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

/**
 * Hand-drawn notification pill badge (small floating alert chip).
 */
export function SketchAlertPill({
  uid,
  x,
  y,
  w = 114,
  rotate = 0,
  tone = 'amber',
  text,
  icon = '!',
}) {
  const styles =
    tone === 'teal'
      ? { bg: '#132729', stroke: '#2EC4B6', dotBg: '#2EC4B6', dotInk: '#0E1116', txt: '#CBF3F0' }
      : { bg: '#251C13', stroke: '#FF9F1C', dotBg: '#FF9F1C', dotInk: '#0E1116', txt: '#FFBF69' };

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <g className="sd-sketch-float">
        <g filter={`url(#${uid}-soft-ink)`}>
          <rect
            x="0"
            y="0"
            width={w}
            height="26"
            rx="13"
            fill={styles.bg}
            stroke={styles.stroke}
            strokeWidth="1.5"
          />
        </g>
        <circle cx="14" cy="13" r="7.5" fill={styles.dotBg} />
        <text
          x="14"
          y="16.5"
          textAnchor="middle"
          fill={styles.dotInk}
          fontSize="10"
          fontWeight="800"
          className="sd-diagram__label"
        >
          {icon}
        </text>
        <text
          x="27"
          y="16.5"
          fill={styles.txt}
          fontSize="9.8"
          fontWeight="700"
          className="sd-diagram__label"
        >
          {text}
        </text>
      </g>
    </g>
  );
}
