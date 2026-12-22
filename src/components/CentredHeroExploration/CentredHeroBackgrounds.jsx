import { useEffect, useRef } from 'react';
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
    case 'none':
    case 'horizon':
      return null;
    case 'planes':
      return <PaperHorizonBg />;
    case 'triad':
    default:
      return <ScalarTriadBg />;
  }
}
