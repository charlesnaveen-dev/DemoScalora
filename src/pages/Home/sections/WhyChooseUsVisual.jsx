import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../../../utils/motion';

/**
 * Architectural central visual stage for "02 / WHY SCALAROW".
 * Renders three coherent, Scalarow-branded geometric system states that
 * crossfade and animate smoothly via GSAP when activeIndex changes.
 */
export default function WhyChooseUsVisual({ activeIndex, stageCode, stageTitle }) {
  const uid = useId().replace(/:/g, '');
  const visualRef = useRef(null);

  useEffect(() => {
    const root = visualRef.current;
    if (!root) return undefined;

    const layers = root.querySelectorAll('[data-state-layer]');
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      layers.forEach((layer, idx) => {
        const isActive = idx === activeIndex;

        gsap.killTweensOf(layer);
        gsap.killTweensOf(layer.querySelectorAll('[data-anim]'));

        if (reduced) {
          gsap.set(layer, {
            autoAlpha: isActive ? 1 : 0,
            scale: 1,
            y: 0,
          });
          return;
        }

        if (isActive) {
          gsap.fromTo(
            layer,
            { autoAlpha: 0, scale: 0.985, y: 8 },
            {
              autoAlpha: 1,
              scale: 1,
              y: 0,
              duration: 0.55,
              ease: 'power3.out',
              clearProps: 'transform',
            }
          );

          // State 01: Alignment guides draw and wireframe modules settle into grid
          if (idx === 0) {
            const guides = layer.querySelectorAll('[data-s1-guide]');
            const blocks = layer.querySelectorAll('[data-s1-block]');
            const pins = layer.querySelectorAll('[data-s1-pin]');

            gsap.fromTo(
              guides,
              { strokeDashoffset: 100, opacity: 0.25 },
              {
                strokeDashoffset: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.06,
                ease: 'power2.out',
              }
            );
            gsap.fromTo(
              blocks,
              { y: 14, scale: 0.96, opacity: 0 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.55,
                stagger: 0.08,
                delay: 0.1,
                ease: 'power3.out',
              }
            );
            gsap.fromTo(
              pins,
              { scale: 0, opacity: 0, transformOrigin: 'center center' },
              {
                scale: 1,
                opacity: 1,
                duration: 0.4,
                stagger: 0.07,
                delay: 0.28,
                ease: 'back.out(1.6)',
              }
            );
          }

          // State 02: System conduits draw in and carry continuous gentle data pulses
          if (idx === 1) {
            const nodes = layer.querySelectorAll('[data-s2-node]');
            const paths = layer.querySelectorAll('[data-s2-path]');
            const pulses = layer.querySelectorAll('[data-s2-pulse]');
            const core = layer.querySelector('[data-s2-core]');

            gsap.fromTo(
              core,
              { scale: 0.9, opacity: 0, transformOrigin: 'center center' },
              { scale: 1, opacity: 1, duration: 0.5, ease: 'power3.out' }
            );
            gsap.fromTo(
              paths,
              { strokeDashoffset: 100, opacity: 0.3 },
              {
                strokeDashoffset: 0,
                opacity: 1,
                duration: 0.72,
                stagger: 0.07,
                delay: 0.08,
                ease: 'power2.out',
              }
            );
            gsap.fromTo(
              nodes,
              { y: 10, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.48,
                stagger: 0.06,
                delay: 0.14,
                ease: 'power3.out',
              }
            );

            pulses.forEach((pulse, pIdx) => {
              gsap.fromTo(
                pulse,
                { strokeDashoffset: 100, opacity: 0 },
                {
                  strokeDashoffset: -100,
                  opacity: 0.95,
                  duration: 2.8 + pIdx * 0.35,
                  repeat: -1,
                  delay: 0.45 + pIdx * 0.2,
                  ease: 'none',
                }
              );
            });
          }

          // State 03: Foundation locks and expanding modular tiers unfold outward
          if (idx === 2) {
            const origin = layer.querySelector('[data-s3-origin]');
            const rays = layer.querySelectorAll('[data-s3-ray]');
            const tier2 = layer.querySelectorAll('[data-s3-tier2]');
            const tier3 = layer.querySelectorAll('[data-s3-tier3]');

            gsap.fromTo(
              origin,
              { scale: 0.92, opacity: 0, transformOrigin: 'center center' },
              { scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' }
            );
            gsap.fromTo(
              rays,
              { strokeDashoffset: 100, opacity: 0.25 },
              {
                strokeDashoffset: 0,
                opacity: 1,
                duration: 0.75,
                stagger: 0.07,
                delay: 0.08,
                ease: 'power2.out',
              }
            );
            gsap.fromTo(
              tier2,
              { x: -12, y: 10, scale: 0.92, opacity: 0 },
              {
                x: 0,
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.52,
                stagger: 0.08,
                delay: 0.18,
                ease: 'power3.out',
              }
            );
            gsap.fromTo(
              tier3,
              { x: -16, y: 12, scale: 0.88, opacity: 0 },
              {
                x: 0,
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.56,
                stagger: 0.09,
                delay: 0.34,
                ease: 'power3.out',
              }
            );
          }
        } else {
          gsap.to(layer, {
            autoAlpha: 0,
            scale: 0.985,
            duration: 0.3,
            ease: 'power2.inOut',
          });
        }
      });
    }, root);

    return () => ctx.revert();
  }, [activeIndex]);

  return (
    <div ref={visualRef} className="why-visual" aria-hidden="true">
      {/* Subtle architectural coordinate bar inside canvas */}
      <div className="why-visual__chrome">
        <div className="why-visual__status">
          <span className="why-visual__status-dot" />
          <span className="why-visual__status-code tabular-num">{stageCode}</span>
        </div>
        <span className="why-visual__mode-name">{stageTitle}</span>
      </div>

      {/* Subtle ambient glow shifted subtly per active state via CSS */}
      <div className={`why-visual__aura why-visual__aura--s${activeIndex + 1}`} />

      <div className="why-visual__canvas-wrap">
        <svg
          className="why-visual__svg"
          viewBox="0 0 640 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id={`${uid}-grid`} width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="0.9" fill="rgba(255, 255, 255, 0.12)" />
            </pattern>
            <radialGradient id={`${uid}-maskGrad`} cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="85%" stopColor="white" stopOpacity="0.45" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id={`${uid}-dotMask`}>
              <rect width="640" height="360" fill={`url(#${uid}-maskGrad)`} />
            </mask>
          </defs>

          {/* Shared structural backdrop grid */}
          <rect
            width="640"
            height="360"
            fill={`url(#${uid}-grid)`}
            mask={`url(#${uid}-dotMask)`}
          />

          {/* Subtle corner registration marks */}
          <path d="M 24 40 L 24 24 L 40 24" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <path d="M 600 24 L 616 24 L 616 40" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <path d="M 24 320 L 24 336 L 40 336" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <path d="M 600 336 L 616 336 L 616 320" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />

          {/* Center axis reference ticks */}
          <line x1="320" y1="20" x2="320" y2="30" stroke="rgba(255,159,28,0.45)" strokeWidth="1.2" />
          <line x1="320" y1="330" x2="320" y2="340" stroke="rgba(255,159,28,0.45)" strokeWidth="1.2" />

          {/* ==============================================================
              STATE 01: THOUGHTFUL BY DESIGN
              Structured arrangement of layouts, grids, and aligned elements
          ============================================================== */}
          <g data-state-layer="0" className="why-visual__layer">
            {/* Architectural guide lines */}
            <line
              data-anim
              data-s1-guide
              x1="96"
              y1="52"
              x2="96"
              y2="312"
              stroke="rgba(255, 255, 255, 0.14)"
              strokeWidth="1"
              strokeDasharray="100"
              pathLength="100"
            />
            <line
              data-anim
              data-s1-guide
              x1="344"
              y1="52"
              x2="344"
              y2="312"
              stroke="rgba(255, 159, 28, 0.34)"
              strokeWidth="1"
              strokeDasharray="100"
              pathLength="100"
            />
            <line
              data-anim
              data-s1-guide
              x1="544"
              y1="52"
              x2="544"
              y2="312"
              stroke="rgba(255, 255, 255, 0.14)"
              strokeWidth="1"
              strokeDasharray="100"
              pathLength="100"
            />
            <line
              data-anim
              data-s1-guide
              x1="76"
              y1="112"
              x2="564"
              y2="112"
              stroke="rgba(255, 255, 255, 0.14)"
              strokeWidth="1"
              strokeDasharray="100"
              pathLength="100"
            />
            <line
              data-anim
              data-s1-guide
              x1="76"
              y1="214"
              x2="564"
              y2="214"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="1"
              strokeDasharray="100"
              pathLength="100"
            />

            {/* Top structural header module */}
            <g data-anim data-s1-block>
              <rect
                x="96"
                y="62"
                width="448"
                height="42"
                rx="8"
                fill="rgba(255, 255, 255, 0.04)"
                stroke="rgba(255, 255, 255, 0.18)"
                strokeWidth="1.2"
              />
              <rect x="114" y="79" width="74" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.72" />
              <rect x="406" y="79" width="38" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
              <rect x="454" y="79" width="38" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
              <rect x="502" y="76" width="26" height="14" rx="7" fill="#FF9F1C" />
            </g>

            {/* Primary hierarchy layout panel (Left) */}
            <g data-anim data-s1-block>
              <rect
                x="96"
                y="122"
                width="238"
                height="178"
                rx="10"
                fill="#171B24"
                stroke="rgba(255, 159, 28, 0.55)"
                strokeWidth="1.4"
              />
              {/* Wireframe proportions */}
              <rect x="118" y="144" width="66" height="10" rx="3" fill="#FF9F1C" fillOpacity="0.9" />
              <rect x="118" y="166" width="174" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
              <rect x="118" y="188" width="140" height="12" rx="4" fill="#FFFFFF" fillOpacity="0.34" />
              <line
                x1="118"
                y1="218"
                x2="312"
                y2="218"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
              />
              <rect x="118" y="236" width="88" height="44" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
              <rect x="218" y="236" width="94" height="44" rx="6" fill="rgba(46,196,182,0.08)" stroke="rgba(46,196,182,0.35)" />
            </g>

            {/* Top-right component study */}
            <g data-anim data-s1-block>
              <rect
                x="354"
                y="122"
                width="190"
                height="82"
                rx="10"
                fill="rgba(255, 255, 255, 0.035)"
                stroke="rgba(255, 255, 255, 0.16)"
                strokeWidth="1.2"
              />
              <circle cx="378" cy="147" r="7" fill="rgba(46, 196, 182, 0.25)" stroke="#2EC4B6" strokeWidth="1.4" />
              <rect x="396" y="142" width="112" height="9" rx="3" fill="rgba(255,255,255,0.68)" />
              <rect x="372" y="168" width="148" height="7" rx="3.5" fill="rgba(255,255,255,0.22)" />
              <rect x="372" y="182" width="108" height="7" rx="3.5" fill="rgba(255,255,255,0.15)" />
            </g>

            {/* Bottom-right layout balance block */}
            <g data-anim data-s1-block>
              <rect
                x="354"
                y="218"
                width="190"
                height="82"
                rx="10"
                fill="rgba(255, 255, 255, 0.035)"
                stroke="rgba(255, 255, 255, 0.16)"
                strokeWidth="1.2"
              />
              <rect x="372" y="238" width="46" height="42" rx="6" fill="rgba(255, 159, 28, 0.14)" stroke="rgba(255,159,28,0.45)" />
              <rect x="430" y="242" width="94" height="9" rx="3" fill="rgba(255,255,255,0.68)" />
              <rect x="430" y="259" width="76" height="7" rx="3.5" fill="rgba(255,255,255,0.22)" />
              <rect x="430" y="272" width="54" height="7" rx="3.5" fill="rgba(46,196,182,0.55)" />
            </g>

            {/* Alignment intersection nodes */}
            <circle data-anim data-s1-pin cx="96" cy="112" r="4.5" fill="#FF9F1C" />
            <circle data-anim data-s1-pin cx="344" cy="112" r="4.5" fill="#FF9F1C" />
            <circle data-anim data-s1-pin cx="344" cy="214" r="4" fill="#2EC4B6" />
            <circle data-anim data-s1-pin cx="544" cy="112" r="4" fill="#FFFFFF" />
          </g>

          {/* ==============================================================
              STATE 02: BUILT WITH PURPOSE
              Connected operational nodes + animated directional pathways
          ============================================================== */}
          <g data-state-layer="1" className="why-visual__layer" style={{ opacity: 0, visibility: 'hidden' }}>
            {/* Structural conduit tracks */}
            <path
              data-anim
              data-s2-path
              d="M 192 108 C 254 108, 258 176, 300 180"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="1.5"
              pathLength="100"
              strokeDasharray="100"
            />
            <path
              data-anim
              data-s2-path
              d="M 192 252 C 254 252, 258 188, 300 184"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="1.5"
              pathLength="100"
              strokeDasharray="100"
            />
            <path
              data-anim
              data-s2-path
              d="M 340 180 C 384 176, 388 108, 448 108"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="1.5"
              pathLength="100"
              strokeDasharray="100"
            />
            <path
              data-anim
              data-s2-path
              d="M 340 184 C 384 188, 388 252, 448 252"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="1.5"
              pathLength="100"
              strokeDasharray="100"
            />
            <line
              data-anim
              data-s2-path
              x1="138"
              y1="136"
              x2="138"
              y2="224"
              stroke="rgba(255, 255, 255, 0.14)"
              strokeWidth="1.2"
              strokeDasharray="100"
              pathLength="100"
            />
            <line
              data-anim
              data-s2-path
              x1="502"
              y1="136"
              x2="502"
              y2="224"
              stroke="rgba(255, 255, 255, 0.14)"
              strokeWidth="1.2"
              strokeDasharray="100"
              pathLength="100"
            />

            {/* Animated traveling signal pulses along conduits */}
            <path
              data-anim
              data-s2-pulse
              d="M 192 108 C 254 108, 258 176, 300 180"
              stroke="#FF9F1C"
              strokeWidth="2.4"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="18 82"
            />
            <path
              data-anim
              data-s2-pulse
              d="M 192 252 C 254 252, 258 188, 300 184"
              stroke="#2EC4B6"
              strokeWidth="2.4"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="18 82"
            />
            <path
              data-anim
              data-s2-pulse
              d="M 340 180 C 384 176, 388 108, 448 108"
              stroke="#FF9F1C"
              strokeWidth="2.4"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="18 82"
            />
            <path
              data-anim
              data-s2-pulse
              d="M 340 184 C 384 188, 388 252, 448 252"
              stroke="#2EC4B6"
              strokeWidth="2.4"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="18 82"
            />

            {/* Central Core Engine */}
            <g data-anim data-s2-core>
              <circle cx="320" cy="182" r="56" stroke="rgba(255, 159, 28, 0.22)" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="320" cy="182" r="38" fill="#171B24" stroke="#FF9F1C" strokeWidth="1.8" />
              <polygon
                points="320,162 337,172 337,192 320,202 303,192 303,172"
                fill="rgba(255, 159, 28, 0.16)"
                stroke="#FF9F1C"
                strokeWidth="1.4"
              />
              <circle cx="320" cy="182" r="5.5" fill="#FF9F1C" />
            </g>

            {/* Module 1: Top-Left */}
            <g data-anim data-s2-node>
              <rect x="78" y="80" width="114" height="56" rx="10" fill="#171B24" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
              <rect x="92" y="96" width="52" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.85" />
              <rect x="92" y="110" width="76" height="6" rx="3" fill="rgba(255,255,255,0.25)" />
              <circle cx="192" cy="108" r="4" fill="#FF9F1C" />
            </g>

            {/* Module 2: Bottom-Left */}
            <g data-anim data-s2-node>
              <rect x="78" y="224" width="114" height="56" rx="10" fill="#171B24" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
              <rect x="92" y="240" width="60" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.85" />
              <rect x="92" y="254" width="68" height="6" rx="3" fill="rgba(46,196,182,0.5)" />
              <circle cx="192" cy="252" r="4" fill="#2EC4B6" />
            </g>

            {/* Module 3: Top-Right */}
            <g data-anim data-s2-node>
              <rect x="448" y="80" width="114" height="56" rx="10" fill="#171B24" stroke="rgba(255, 159, 28, 0.42)" strokeWidth="1.2" />
              <rect x="466" y="96" width="62" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.85" />
              <rect x="466" y="110" width="74" height="6" rx="3" fill="rgba(255,159,28,0.52)" />
              <circle cx="448" cy="108" r="4" fill="#FF9F1C" />
            </g>

            {/* Module 4: Bottom-Right */}
            <g data-anim data-s2-node>
              <rect x="448" y="224" width="114" height="56" rx="10" fill="#171B24" stroke="rgba(46, 196, 182, 0.42)" strokeWidth="1.2" />
              <rect x="466" y="240" width="54" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.85" />
              <rect x="466" y="254" width="78" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
              <circle cx="448" cy="252" r="4" fill="#2EC4B6" />
            </g>
          </g>

          {/* ==============================================================
              STATE 03: READY FOR WHAT'S NEXT
              Expanding modular lattice showing flexibility & future scale
          ============================================================== */}
          <g data-state-layer="2" className="why-visual__layer" style={{ opacity: 0, visibility: 'hidden' }}>
            {/* Adaptive radial/branching structural rails */}
            <path
              data-anim
              data-s3-ray
              d="M 192 224 L 260 156 L 368 156"
              stroke="rgba(255, 255, 255, 0.24)"
              strokeWidth="1.4"
              pathLength="100"
              strokeDasharray="100"
            />
            <path
              data-anim
              data-s3-ray
              d="M 192 254 L 368 254"
              stroke="rgba(255, 255, 255, 0.24)"
              strokeWidth="1.4"
              pathLength="100"
              strokeDasharray="100"
            />
            <path
              data-anim
              data-s3-ray
              d="M 368 156 L 444 96 L 522 96"
              stroke="#FF9F1C"
              strokeOpacity="0.65"
              strokeWidth="1.4"
              pathLength="100"
              strokeDasharray="100"
            />
            <path
              data-anim
              data-s3-ray
              d="M 368 176 L 456 176"
              stroke="#2EC4B6"
              strokeOpacity="0.7"
              strokeWidth="1.4"
              pathLength="100"
              strokeDasharray="100"
            />
            <path
              data-anim
              data-s3-ray
              d="M 368 254 L 444 268 L 468 268"
              stroke="#FF9F1C"
              strokeOpacity="0.55"
              strokeWidth="1.4"
              pathLength="100"
              strokeDasharray="100"
            />

            {/* Foundation Anchor (Tier 1) */}
            <g data-anim data-s3-origin>
              <rect
                x="78"
                y="192"
                width="114"
                height="96"
                rx="10"
                fill="#171B24"
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <rect x="94" y="210" width="38" height="8" rx="4" fill="#FF9F1C" />
              <rect x="94" y="230" width="78" height="10" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
              <rect x="94" y="248" width="60" height="7" rx="3.5" fill="rgba(255,255,255,0.28)" />
              <rect x="94" y="262" width="44" height="7" rx="3.5" fill="rgba(255,255,255,0.18)" />
            </g>

            {/* Tier 2 Expanding Core Modules */}
            <g data-anim data-s3-tier2>
              <rect
                x="248"
                y="124"
                width="120"
                height="66"
                rx="10"
                fill="#171B24"
                stroke="rgba(46, 196, 182, 0.55)"
                strokeWidth="1.4"
              />
              <circle cx="268" cy="144" r="5" fill="#2EC4B6" />
              <rect x="282" y="140" width="66" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.82" />
              <rect x="262" y="160" width="88" height="7" rx="3.5" fill="rgba(255,255,255,0.26)" />
            </g>

            <g data-anim data-s3-tier2>
              <rect
                x="248"
                y="220"
                width="120"
                height="68"
                rx="10"
                fill="#171B24"
                stroke="rgba(255, 255, 255, 0.25)"
                strokeWidth="1.3"
              />
              <circle cx="268" cy="240" r="5" fill="#FF9F1C" />
              <rect x="282" y="236" width="64" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.82" />
              <rect x="262" y="256" width="82" height="7" rx="3.5" fill="rgba(255,255,255,0.26)" />
            </g>

            {/* Tier 3 Adaptive Future Extension Modules */}
            <g data-anim data-s3-tier3>
              <rect
                x="456"
                y="66"
                width="106"
                height="60"
                rx="10"
                fill="rgba(255, 159, 28, 0.08)"
                stroke="#FF9F1C"
                strokeWidth="1.4"
                strokeDasharray="5 3"
              />
              <rect x="472" y="84" width="52" height="7" rx="3.5" fill="#FFBF69" />
              <rect x="472" y="99" width="70" height="6" rx="3" fill="rgba(255,255,255,0.34)" />
              <circle cx="456" cy="96" r="4" fill="#FF9F1C" />
            </g>

            <g data-anim data-s3-tier3>
              <rect
                x="456"
                y="148"
                width="106"
                height="60"
                rx="10"
                fill="rgba(46, 196, 182, 0.09)"
                stroke="#2EC4B6"
                strokeWidth="1.4"
              />
              <rect x="472" y="166" width="58" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.86" />
              <rect x="472" y="181" width="68" height="6" rx="3" fill="rgba(46,196,182,0.55)" />
              <circle cx="456" cy="176" r="4" fill="#2EC4B6" />
            </g>

            <g data-anim data-s3-tier3>
              <rect
                x="456"
                y="234"
                width="106"
                height="60"
                rx="10"
                fill="rgba(255, 255, 255, 0.04)"
                stroke="rgba(255, 255, 255, 0.34)"
                strokeWidth="1.3"
                strokeDasharray="5 3"
              />
              <path d="M 503 264 H 515 M 509 258 V 270" stroke="#FF9F1C" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="456" cy="268" r="4" fill="#FF9F1C" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
