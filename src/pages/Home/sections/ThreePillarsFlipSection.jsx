import { useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  Code2,
  Gauge,
  Globe,
  RotateCcw,
  Search,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Workflow,
  Zap,
} from 'lucide-react';
import { prefersReducedMotion } from '../../../utils/motion';
import './ThreePillarsFlipSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PILLARS_DATA = [
  {
    id: 'build',
    number: '01',
    name: 'BUILD',
    frontDescription: 'Bring your ideas to life.',
    accent: 'orange',
    density: 'triple',
    backHeading: 'Everything starts with a good idea.',
    backDescription:
      'We design and build digital experiences that help your business connect with customers and bring your ideas to life.',
    services: [
      {
        num: '01.',
        name: 'Website Development',
        description:
          'Professional websites that help customers discover your business and understand what you offer.',
        Icon: Globe,
      },
      {
        num: '02.',
        name: 'Application Development',
        description:
          'Mobile and web applications designed around your customers and business needs.',
        Icon: Smartphone,
      },
      {
        num: '03.',
        name: 'Software Development',
        description:
          'Custom software built to simplify your processes and solve specific business challenges.',
        Icon: Code2,
      },
    ],
  },
  {
    id: 'automate',
    number: '02',
    name: 'AUTOMATE',
    frontDescription: 'Make everyday work easier.',
    accent: 'teal',
    density: 'paired',
    backHeading: 'Less manual work. More time for what matters.',
    backDescription:
      'We connect your tools and simplify repetitive tasks to help your business run more smoothly.',
    services: [
      {
        num: '04.',
        name: 'Business Automation',
        description:
          'Connect your business tools and automate repetitive everyday tasks.',
        Icon: Workflow,
      },
      {
        num: '05.',
        name: 'AI Solutions',
        description:
          'Use practical AI-powered solutions to handle information, assist customers and simplify work.',
        Icon: Bot,
      },
    ],
  },
  {
    id: 'grow',
    number: '03',
    name: 'GROW',
    frontDescription: 'Move your business forward.',
    accent: 'dark',
    density: 'spotlight',
    backHeading: 'Make your online presence work harder.',
    backDescription:
      "We improve your website's visibility, performance and user experience to help your business move forward.",
    services: [
      {
        num: '06.',
        name: 'Digital Growth & Optimisation',
        description:
          'Improve search visibility, website speed, user experience and conversion opportunities.',
        Icon: TrendingUp,
      },
    ],
    supportingCapabilities: [
      { label: 'SEO', Icon: Search },
      { label: 'Website Optimisation', Icon: Gauge },
      { label: 'Performance', Icon: Zap },
      { label: 'Maintenance & Support', Icon: ShieldCheck },
    ],
  },
];

function PillarSymbol({ id }) {
  if (id === 'build') {
    return (
      <svg viewBox="0 0 56 56" className="tp-symbol__svg" aria-hidden="true">
        {/* Stacked browser & modular layer outline with uniform 1.75px stroke */}
        <rect
          x="8"
          y="16"
          width="32"
          height="24"
          rx="4"
          fill="none"
          stroke="#15171A"
          strokeWidth="1.75"
        />
        <line
          x1="8"
          y1="23"
          x2="40"
          y2="23"
          stroke="#15171A"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <rect
          x="22"
          y="29"
          width="26"
          height="16"
          rx="3.5"
          fill="#FFFFFF"
          stroke="#FF9F1C"
          strokeWidth="1.75"
        />
        <circle cx="14" cy="19.5" r="1.3" fill="#FF9F1C" />
        <line
          x1="28"
          y1="37"
          x2="41"
          y2="37"
          stroke="#15171A"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === 'automate') {
    return (
      <svg viewBox="0 0 56 56" className="tp-symbol__svg" aria-hidden="true">
        {/* Connected workflow nodes with uniform 1.75px stroke */}
        <path
          d="M 18 16 H 26 C 30 16, 30 28, 34 28 H 38"
          fill="none"
          stroke="#15171A"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M 18 40 H 26 C 30 40, 30 28, 34 28"
          fill="none"
          stroke="#2EC4B6"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle
          cx="13"
          cy="16"
          r="5"
          fill="#FFFFFF"
          stroke="#15171A"
          strokeWidth="1.75"
        />
        <circle
          cx="13"
          cy="40"
          r="5"
          fill="#FFFFFF"
          stroke="#2EC4B6"
          strokeWidth="1.75"
        />
        <rect
          x="37"
          y="22"
          width="12"
          height="12"
          rx="3.5"
          fill="#FFFFFF"
          stroke="#15171A"
          strokeWidth="1.75"
        />
        <circle cx="43" cy="28" r="2" fill="#2EC4B6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 56 56" className="tp-symbol__svg" aria-hidden="true">
      {/* Rising steps paired with clean directional growth line */}
      <rect
        x="9"
        y="34"
        width="8"
        height="13"
        rx="2"
        fill="none"
        stroke="#15171A"
        strokeWidth="1.75"
      />
      <rect
        x="23"
        y="26"
        width="8"
        height="21"
        rx="2"
        fill="none"
        stroke="#15171A"
        strokeWidth="1.75"
      />
      <rect
        x="37"
        y="17"
        width="8"
        height="30"
        rx="2"
        fill="rgba(46, 196, 182, 0.22)"
        stroke="#0B6E65"
        strokeWidth="1.75"
      />
      <path
        d="M 11 26 L 26 17 L 43 9"
        fill="none"
        stroke="#FF9F1C"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 37.5 9 H 43 V 14.5"
        fill="none"
        stroke="#FF9F1C"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FlipPillarCard({
  pillar,
  isFlipped,
  onFlipOpen,
  onFlipClose,
  canHover,
}) {
  const headingId = useId();
  const frontTriggerRef = useRef(null);
  const backCloseRef = useRef(null);
  const suppressHoverRef = useRef(false);
  const focusReturnPendingRef = useRef(false);

  useEffect(() => {
    if (!focusReturnPendingRef.current) return undefined;
    const timer = window.setTimeout(() => {
      if (isFlipped) {
        backCloseRef.current?.focus({ preventScroll: true });
      } else {
        frontTriggerRef.current?.focus({ preventScroll: true });
      }
      focusReturnPendingRef.current = false;
    }, 100);
    return () => window.clearTimeout(timer);
  }, [isFlipped]);

  const handlePointerEnter = (event) => {
    if (!canHover || event.pointerType !== 'mouse' || suppressHoverRef.current) {
      return;
    }
    onFlipOpen(pillar.id);
  };

  const handlePointerLeave = (event) => {
    suppressHoverRef.current = false;
    if (!canHover || event.pointerType !== 'mouse') return;
    onFlipClose(pillar.id);
  };

  const handleFrontActivate = (event) => {
    // Allow explicit click or keyboard activation at any time cleanly
    if (event.detail === 0) {
      focusReturnPendingRef.current = true;
    }
    suppressHoverRef.current = false;
    onFlipOpen(pillar.id);
  };

  const handleBackControlClose = (event) => {
    event.stopPropagation();
    if (event.detail === 0) {
      focusReturnPendingRef.current = true;
    }
    if (canHover) {
      suppressHoverRef.current = true;
    }
    onFlipClose(pillar.id);
  };

  const handleBackSurfaceClick = (event) => {
    if (event.target.closest('button, a')) return;
    if (canHover) {
      suppressHoverRef.current = true;
    }
    onFlipClose(pillar.id);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && isFlipped) {
      event.stopPropagation();
      focusReturnPendingRef.current = true;
      suppressHoverRef.current = true;
      onFlipClose(pillar.id);
    }
  };

  return (
    <article
      className={`tp-card tp-card--accent-${pillar.accent}${
        isFlipped ? ' is-flipped' : ''
      }`}
      data-tp-card
      aria-labelledby={headingId}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
    >
      <div className="tp-card__inner">
        {/* FRONT FACE */}
        <div className="tp-card__face tp-card__face--front" aria-hidden={isFlipped}>
          <button
            ref={frontTriggerRef}
            type="button"
            className="tp-card__front-btn"
            aria-expanded={isFlipped}
            aria-label={`Explore ${pillar.name}: ${pillar.frontDescription}`}
            tabIndex={isFlipped ? -1 : 0}
            onClick={handleFrontActivate}
          >
            <div className="tp-card__front-top">
              <span className="tabular-num tp-card__index">{pillar.number}</span>
              <span className="tp-card__explore">
                <span>Explore</span>
                <ArrowUpRight size={14} aria-hidden="true" className="tp-card__explore-arrow" />
              </span>
            </div>

            <div className="tp-card__symbol-wrap">
              <PillarSymbol id={pillar.id} />
            </div>

            <div className="tp-card__front-copy">
              <h3 id={headingId} className="tp-card__name">
                {pillar.name}
              </h3>
              <p className="tp-card__front-desc">{pillar.frontDescription}</p>
            </div>
          </button>
        </div>

        {/* BACK FACE */}
        <div
          className={`tp-card__face tp-card__face--back tp-card__face--${pillar.density}`}
          aria-hidden={!isFlipped}
          onClick={handleBackSurfaceClick}
        >
          <header className="tp-back__header">
            <div className="tp-back__meta">
              <span className="tp-back__dot" aria-hidden="true" />
              <span className="tabular-num">
                {pillar.number} — {pillar.name}
              </span>
            </div>
            <h4 className="tp-back__heading">{pillar.backHeading}</h4>
            <p className="tp-back__lead">{pillar.backDescription}</p>
          </header>

          <div className="tp-back__showcase">
            <ul className="tp-back__services" aria-label={`${pillar.name} capabilities`}>
              {pillar.services.map((service) => {
                const IconComponent = service.Icon;
                return (
                  <li key={service.num} className="tp-service-line">
                    <span className="tabular-num tp-service-line__num">
                      {service.num}
                    </span>
                    <div className="tp-service-line__content">
                      <div className="tp-service-line__head">
                        <IconComponent
                          size={14}
                          aria-hidden="true"
                          className="tp-service-line__icon"
                        />
                        <span className="tp-service-line__title">{service.name}</span>
                      </div>
                      <p className="tp-service-line__desc">{service.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            {pillar.supportingCapabilities && (
              <div className="tp-supporting">
                <span className="tp-supporting__label">
                  Supporting Capabilities
                </span>
                <ul
                  className="tp-supporting__list"
                  aria-label="Additional growth and maintenance capabilities"
                >
                  {pillar.supportingCapabilities.map((item) => {
                    const CapIcon = item.Icon;
                    return (
                      <li key={item.label} className="tp-supporting__item">
                        <CapIcon size={13} aria-hidden="true" />
                        <span>{item.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          <footer className="tp-back__footer">
            <button
              ref={backCloseRef}
              type="button"
              className="tp-back__return-btn"
              aria-label={`Return ${pillar.name} card back to overview`}
              tabIndex={isFlipped ? 0 : -1}
              onClick={handleBackControlClose}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to overview</span>
              <RotateCcw size={12} aria-hidden="true" className="tp-back__rotate-icon" />
            </button>
          </footer>
        </div>
      </div>
    </article>
  );
}

export default function ThreePillarsFlipSection({ id = 'what-we-do' }) {
  const sectionRef = useRef(null);
  const headingId = useId();
  const [flippedId, setFlippedId] = useState(null);
  const [canHover, setCanHover] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncHover = () => setCanHover(mq.matches);
    syncHover();
    mq.addEventListener?.('change', syncHover);
    return () => mq.removeEventListener?.('change', syncHover);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-tp-card]', {
        y: 18,
        opacity: 0.18,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-tp-grid]',
          start: 'top 86%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleFlipOpen = (pillarId) => {
    setFlippedId(pillarId);
  };

  const handleFlipClose = (pillarId) => {
    setFlippedId((current) => (current === pillarId ? null : current));
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className="tp-section"
      aria-labelledby={headingId}
    >
      <div className="container">
        <header className="tp-header" data-reveal>
          <div className="tp-header__meta">
            <span className="tp-header__eyebrow">
              <span className="tp-header__dot" aria-hidden="true" />
              <span>WHAT WE DO</span>
            </span>
            <span className="tp-header__cue">
              {canHover ? 'Hover a pillar to explore' : 'Tap a pillar to explore'}
            </span>
          </div>

          <div className="tp-header__grid">
            <h2 id={headingId} className="tp-header__heading">
              Create better. Work smarter. Grow stronger.
            </h2>
            <p className="tp-header__description">
              We build digital experiences, simplify everyday business operations
              and help businesses improve their online presence.
            </p>
          </div>
        </header>

        <div className="tp-grid" data-tp-grid>
          {PILLARS_DATA.map((pillar) => (
            <FlipPillarCard
              key={pillar.id}
              pillar={pillar}
              isFlipped={flippedId === pillar.id}
              onFlipOpen={handleFlipOpen}
              onFlipClose={handleFlipClose}
              canHover={canHover}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
