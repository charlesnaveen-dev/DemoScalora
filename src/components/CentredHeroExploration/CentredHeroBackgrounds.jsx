import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../../utils/motion';

/**
 * Treatment 1: Scalar Triad Architecture
 * Derived directly from SCALAROW's 3-step ascending diagonal logo geometry.
 * Forms progressively on mount and shifts subtly by depth layer.
 */
function ScalarTriadBg() {
  const svgRef = useRef(null);

  useEffect(() => {
    const el = svgRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const blocks = el.querySelectorAll('[data-triad-block]');
      const lines = el.querySelectorAll('[data-triad-line]');

      gsap.from(blocks, {
        scale: 0.94,
        opacity: 0.15,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        transformOrigin: 'center',
        clearProps: 'transform,opacity',
      });

      lines.forEach((line, idx) => {
        const len = typeof line.getTotalLength === 'function' ? line.getTotalLength() : 1200;
        gsap.fromTo(
          line,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.25,
            delay: 0.08 * idx,
            ease: 'power2.out',
            clearProps: 'strokeDasharray,strokeDashoffset',
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="bg-triad-svg"
      aria-hidden="true"
    >
      {/* Subtle architectural coordinate guide lines */}
      <g stroke="rgba(21, 23, 26, 0.075)" strokeWidth="1">
        <line data-triad-line x1="120" y1="0" x2="120" y2="720" />
        <line data-triad-line x1="1320" y1="0" x2="1320" y2="720" />
        <line data-triad-line x1="0" y1="540" x2="1440" y2="180" />
        <line data-triad-line x1="0" y1="620" x2="1440" y2="260" />
      </g>

      {/* Step 1 (Lower-Left): Muted Teal Scalar Module */}
      <g className="bg-triad__parallax-far">
        <rect
          data-triad-block
          x="64"
          y="404"
          width="330"
          height="248"
          rx="18"
          fill="#8ADFD0"
          fillOpacity="0.22"
          stroke="#4F8B82"
          strokeOpacity="0.24"
          strokeWidth="1.25"
        />
        <rect
          data-triad-block
          x="132"
          y="464"
          width="176"
          height="128"
          rx="12"
          fill="#2EC4B6"
          fillOpacity="0.1"
        />
      </g>

      {/* Step 2 (Center-Spanning Subtle Framing Module) */}
      <g className="bg-triad__parallax-mid">
        <rect
          data-triad-block
          x="456"
          y="168"
          width="528"
          height="384"
          rx="24"
          fill="none"
          stroke="#15171A"
          strokeOpacity="0.07"
          strokeWidth="1.25"
          strokeDasharray="6 8"
        />
      </g>

      {/* Step 3 (Upper-Right): Warm Stone + Restrained Orange Datum Edge */}
      <g className="bg-triad__parallax-near">
        <rect
          data-triad-block
          x="1046"
          y="68"
          width="330"
          height="248"
          rx="18"
          fill="#EDEAE1"
          fillOpacity="0.72"
          stroke="rgba(21, 23, 26, 0.1)"
          strokeWidth="1.25"
        />
        <rect
          data-triad-block
          x="1010"
          y="122"
          width="124"
          height="92"
          rx="12"
          fill="#FF9F1C"
          fillOpacity="0.18"
          stroke="#FF9F1C"
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        <path
          data-triad-line
          d="M 1010 214 L 1134 214 L 1134 122"
          stroke="#FF9F1C"
          strokeOpacity="0.65"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

/**
 * Treatment 2: Parametric Horizon Field
 * Wide architectural rib curves sweeping edge-to-edge around the centered composition,
 * evolving from Concept A into a full-width spatial backdrop.
 */
function ParametricHorizonBg() {
  const svgRef = useRef(null);
  const gradPrefix = useId().replace(/:/g, '');

  useEffect(() => {
    const el = svgRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const paths = el.querySelectorAll('[data-horizon-curve]');
      paths.forEach((path, i) => {
        const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 1600;
        gsap.fromTo(
          path,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.35,
            delay: i * 0.03,
            ease: 'power2.out',
            clearProps: 'strokeDasharray,strokeDashoffset',
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const charcoalCrispId = `${gradPrefix}-charcoal-crisp`;
  const charcoalSoftId = `${gradPrefix}-charcoal-soft`;
  const tealId = `${gradPrefix}-teal`;
  const orangePrimaryId = `${gradPrefix}-orange-primary`;
  const orangeSoftId = `${gradPrefix}-orange-soft`;
  const charcoalCurrentId = `${gradPrefix}-charcoal-current`;
  const tealCurrentId = `${gradPrefix}-teal-current`;
  const orangeCurrentId = `${gradPrefix}-orange-current`;

  const currentConfigs = {
    2: {
      stroke: `url(#${charcoalCurrentId})`,
      width: 1.6,
      dash: '160 1340',
      start: 160,
      end: -1340,
      duration: '25s',
      delay: '-5s',
    },
    8: {
      stroke: `url(#${tealCurrentId})`,
      width: 1.8,
      dash: '180 1220',
      start: 180,
      end: -1220,
      duration: '20s',
      delay: '-11s',
    },
    10: {
      stroke: `url(#${tealCurrentId})`,
      width: 1.8,
      dash: '150 1250',
      start: 150,
      end: -1250,
      duration: '23s',
      delay: '-2s',
    },
    12: {
      stroke: `url(#${charcoalCurrentId})`,
      width: 1.6,
      dash: '170 1330',
      start: 170,
      end: -1330,
      duration: '27s',
      delay: '-18s',
    },
    14: {
      stroke: `url(#${orangeCurrentId})`,
      width: 2.05,
      dash: '165 1235',
      start: 165,
      end: -1235,
      duration: '22s',
      delay: '-10s',
    },
    15: {
      stroke: `url(#${orangeCurrentId})`,
      width: 3.35,
      dash: '230 1270',
      start: 230,
      end: -1270,
      duration: '18s',
      delay: '-1s',
    },
    18: {
      stroke: `url(#${charcoalCurrentId})`,
      width: 1.55,
      dash: '160 1340',
      start: 160,
      end: -1340,
      duration: '26s',
      delay: '-14s',
    },
  };

  // Shift the horizon ribbon ~88 SVG units upward so it frames the hero headline cleanly
  const yShift = -88;

  const curves = Array.from({ length: 22 }, (_, i) => {
    const t = i / 21;
    // Balanced left-to-right distribution across upper-to-mid hero height and outer edges
    const yStart = 615 + yShift - t * 440;
    const yEnd = 115 + yShift + t * 480;
    const cy1 = 90 + yShift + Math.sin(t * Math.PI * 1.1) * 215;
    const cy2 = 625 + yShift - Math.cos(t * Math.PI * 0.88) * 210;

    let stroke = `url(#${i % 2 === 0 ? charcoalCrispId : charcoalSoftId})`;
    let strokeWidth = i % 2 === 0 ? 1.3 : 1.0;
    let group = i % 2 === 0 ? (i < 10 ? 'crisp-a' : 'crisp-b') : (i % 4 === 1 ? 'soft-a' : 'soft-b');

    if (i === 15) {
      // Primary dominant orange hero curve guiding eye travel across the canvas
      stroke = `url(#${orangePrimaryId})`;
      strokeWidth = 3.1;
      group = 'orange-primary';
    } else if (i === 14) {
      // Secondary brighter supporting orange companion curve
      stroke = `url(#${orangeSoftId})`;
      strokeWidth = 1.95;
      group = 'orange-soft';
    } else if (i === 16) {
      // Delicate secondary orange harmonic companion curve
      stroke = `url(#${orangeSoftId})`;
      strokeWidth = 1.45;
      group = 'orange-soft';
    } else if (i >= 7 && i <= 11) {
      stroke = `url(#${tealId})`;
      strokeWidth = i === 9 ? 1.7 : 1.4;
      group = i % 2 === 1 ? 'teal-a' : 'teal-b';
    }

    return {
      id: i,
      group,
      d: `M -60 ${yStart.toFixed(1)} C 420 ${cy1.toFixed(1)}, 1020 ${cy2.toFixed(1)}, 1500 ${yEnd.toFixed(1)}`,
      stroke,
      strokeWidth,
      current: currentConfigs[i] || null,
    };
  });

  const groupOrder = [
    'soft-a',
    'soft-b',
    'crisp-a',
    'crisp-b',
    'teal-a',
    'teal-b',
    'orange-soft',
    'orange-primary',
  ];

  const groupedCurves = groupOrder.map((groupKey) => ({
    key: groupKey,
    items: curves.filter((c) => c.group === groupKey),
  }));

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="bg-horizon-svg"
      aria-hidden="true"
    >
      <defs>
        {/* Stronger definition on left + outer right, softer breathing clarity in center */}
        <linearGradient
          id={charcoalCrispId}
          x1="-60"
          y1="0"
          x2="1500"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#15171A" stopOpacity="0.28" />
          <stop offset="22%" stopColor="#15171A" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#15171A" stopOpacity="0.13" />
          <stop offset="78%" stopColor="#15171A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#15171A" stopOpacity="0.34" />
        </linearGradient>

        <linearGradient
          id={charcoalSoftId}
          x1="-60"
          y1="0"
          x2="1500"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#15171A" stopOpacity="0.19" />
          <stop offset="24%" stopColor="#15171A" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#15171A" stopOpacity="0.09" />
          <stop offset="76%" stopColor="#15171A" stopOpacity="0.17" />
          <stop offset="100%" stopColor="#15171A" stopOpacity="0.23" />
        </linearGradient>

        <linearGradient
          id={tealId}
          x1="-60"
          y1="0"
          x2="1500"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#26877D" stopOpacity="0.48" />
          <stop offset="24%" stopColor="#2A9D90" stopOpacity="0.40" />
          <stop offset="50%" stopColor="#2A9D90" stopOpacity="0.24" />
          <stop offset="78%" stopColor="#2A9D90" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1D7A70" stopOpacity="0.56" />
        </linearGradient>

        <linearGradient
          id={orangePrimaryId}
          x1="-60"
          y1="0"
          x2="1500"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF9A18" stopOpacity="0.96" />
          <stop offset="22%" stopColor="#F58D14" stopOpacity="0.88" />
          <stop offset="50%" stopColor="#F28E1C" stopOpacity="0.48" />
          <stop offset="78%" stopColor="#F58D14" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#EA7E09" stopOpacity="0.98" />
        </linearGradient>

        <linearGradient
          id={orangeSoftId}
          x1="-60"
          y1="0"
          x2="1500"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF9F1C" stopOpacity="0.62" />
          <stop offset="24%" stopColor="#FF9F1C" stopOpacity="0.52" />
          <stop offset="50%" stopColor="#FF9F1C" stopOpacity="0.24" />
          <stop offset="76%" stopColor="#FF9F1C" stopOpacity="0.56" />
          <stop offset="100%" stopColor="#FF9F1C" stopOpacity="0.68" />
        </linearGradient>

        {/* Whisper-soft flowing digital current gradients (calm across center heading zone) */}
        <linearGradient
          id={charcoalCurrentId}
          x1="-60"
          y1="0"
          x2="1500"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#15171A" stopOpacity="0" />
          <stop offset="15%" stopColor="#15171A" stopOpacity="0.2" />
          <stop offset="36%" stopColor="#15171A" stopOpacity="0.06" />
          <stop offset="50%" stopColor="#15171A" stopOpacity="0.03" />
          <stop offset="64%" stopColor="#15171A" stopOpacity="0.06" />
          <stop offset="85%" stopColor="#15171A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#15171A" stopOpacity="0" />
        </linearGradient>

        <linearGradient
          id={tealCurrentId}
          x1="-60"
          y1="0"
          x2="1500"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2A9D90" stopOpacity="0" />
          <stop offset="15%" stopColor="#2EC4B6" stopOpacity="0.36" />
          <stop offset="36%" stopColor="#2A9D90" stopOpacity="0.12" />
          <stop offset="50%" stopColor="#2A9D90" stopOpacity="0.06" />
          <stop offset="64%" stopColor="#2A9D90" stopOpacity="0.12" />
          <stop offset="85%" stopColor="#2EC4B6" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#2A9D90" stopOpacity="0" />
        </linearGradient>

        <linearGradient
          id={orangeCurrentId}
          x1="-60"
          y1="0"
          x2="1500"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF9F1C" stopOpacity="0" />
          <stop offset="15%" stopColor="#FF9F1C" stopOpacity="0.52" />
          <stop offset="36%" stopColor="#F28E1C" stopOpacity="0.18" />
          <stop offset="50%" stopColor="#F28E1C" stopOpacity="0.08" />
          <stop offset="64%" stopColor="#F28E1C" stopOpacity="0.18" />
          <stop offset="85%" stopColor="#FF9F1C" stopOpacity="0.56" />
          <stop offset="100%" stopColor="#FF9F1C" stopOpacity="0" />
        </linearGradient>
      </defs>

      {groupedCurves.map((group) => (
        <g
          key={group.key}
          className={`bg-horizon__wave-x bg-horizon__wave-x--${group.key}`}
        >
          <g className={`bg-horizon__wave-y bg-horizon__wave-y--${group.key}`}>
            {group.items.map((curve) => (
              <g key={curve.id}>
                <path
                  data-horizon-curve
                  d={curve.d}
                  stroke={curve.stroke}
                  strokeWidth={curve.strokeWidth}
                  strokeLinecap="round"
                />
                {curve.current && (
                  <path
                    d={curve.d}
                    pathLength="1000"
                    stroke={curve.current.stroke}
                    strokeWidth={curve.current.width}
                    strokeLinecap="round"
                    strokeDasharray={curve.current.dash}
                    className="bg-horizon__current"
                    style={{
                      '--current-start': curve.current.start,
                      '--current-end': curve.current.end,
                      '--current-duration': curve.current.duration,
                      '--current-delay': curve.current.delay,
                    }}
                  />
                )}
              </g>
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}

/**
 * Treatment 3: Layered Paper Horizon
 * Architectural folded sheets framing the left and right edges with subtle Z-depth,
 * evolving from Concept B to support a calm central editorial focal zone.
 */
function PaperHorizonBg() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const sheets = el.querySelectorAll('[data-paper-sheet]');
      gsap.from(sheets, {
        y: 22,
        opacity: 0.2,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'y,opacity',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-planes" aria-hidden="true">
      <div data-paper-sheet className="bg-planes__sheet bg-planes__sheet--left-stone" />
      <div data-paper-sheet className="bg-planes__sheet bg-planes__sheet--left-teal" />
      <div data-paper-sheet className="bg-planes__sheet bg-planes__sheet--right-fold" />
      <div data-paper-sheet className="bg-planes__sheet bg-planes__sheet--right-charcoal" />
      <div data-paper-sheet className="bg-planes__sheet bg-planes__sheet--right-orange" />
    </div>
  );
}

export default function CentredHeroBackground({ variant = 'triad' }) {
  switch (variant) {
    case 'horizon':
      return <ParametricHorizonBg />;
    case 'planes':
      return <PaperHorizonBg />;
    case 'triad':
    default:
      return <ScalarTriadBg />;
  }
}
