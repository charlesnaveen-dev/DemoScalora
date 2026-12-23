import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, RotateCcw } from 'lucide-react';
import { SERVICE_DETAIL_CONTENT } from '../pages/ServiceDetail/serviceDetailContent';
import { prefersReducedMotion } from '../utils/motion';
import './Section2To3Preview.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CONCEPTS = [
  {
    id: 'aperture',
    label: 'A · Dark Aperture Horizon',
    badge: 'Recommended',
    summary:
      'A crisp teal/orange-tipped threshold rule expands from centre as the full dark Section 3 (#0E1116) opens from a subtle inset top radius (28px → 0px) into an edge-to-edge dark environment.',
  },
  {
    id: 'rail',
    label: 'B · Drafting Rail',
    badge: 'Minimal',
    summary:
      'Smooth light-to-dark seam transition from #FAFAF8 into full #0E1116 anchored by a vertical teal-to-orange index rail drawing straight into the 02 / what you get eyebrow.',
  },
  {
    id: 'recede',
    label: 'C · Receding Light Sheet',
    badge: 'Layered',
    summary:
      'Section 2 (#FAFAF8) softly scales back (1 → 0.968, rounded corners) against the deep #0E1116 canvas behind it, naturally unveiling the full dark Section 3 beneath.',
  },
];

const SERVICE_OPTIONS = [
  { slug: 'web-development', name: 'Web Development' },
  { slug: 'application-development', name: 'Application Development' },
  { slug: 'software-development', name: 'Software Development' },
  { slug: 'business-automation', name: 'Business Automation' },
  { slug: 'ai-solutions', name: 'AI Solutions' },
  { slug: 'digital-growth', name: 'Digital Growth' },
];

export default function Section2To3Preview() {
  const [concept, setConcept] = useState('aperture');
  const [serviceSlug, setServiceSlug] = useState('web-development');
  const [runKey, setRunKey] = useState(0);

  const stageRef = useRef(null);
  const offerRef = useRef(null);
  const offerInnerRef = useRef(null);
  const seamRef = useRef(null);
  const ruleLineRef = useRef(null);
  const railLineRef = useRef(null);
  const wygRef = useRef(null);
  const wygGridRef = useRef(null);

  const content = SERVICE_DETAIL_CONTENT[serviceSlug] || SERVICE_DETAIL_CONTENT['web-development'];
  const offerings = content.whatWeOffer;
  const whatYouGet = content.whatYouGet;
  const activeConcept = CONCEPTS.find((c) => c.id === concept) || CONCEPTS[0];

  const replay = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setRunKey((k) => k + 1);
  };

  useEffect(() => {
    const stageEl = stageRef.current;
    const offerEl = offerRef.current;
    const offerInnerEl = offerInnerRef.current;
    const seamEl = seamRef.current;
    const ruleLineEl = ruleLineRef.current;
    const railLineEl = railLineRef.current;
    const wygEl = wygRef.current;
    const wygGridEl = wygGridRef.current;

    if (!stageEl || !offerEl || !wygEl || !wygGridEl) return undefined;

    const cards = gsap.utils.toArray('.sd-wyg-card', wygGridEl);
    const reduced = prefersReducedMotion();

    if (reduced) {
      gsap.set(cards, { clearProps: 'transform,opacity', opacity: 1 });
      if (offerInnerEl) gsap.set(offerInnerEl, { clearProps: 'all' });
      if (wygEl) gsap.set(wygEl, { clearProps: 'clipPath,transform,borderRadius' });
      if (ruleLineEl) gsap.set(ruleLineEl, { scaleX: 1, opacity: 1 });
      if (railLineEl) gsap.set(railLineEl, { scaleY: 1, opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        if (concept === 'aperture') {
          if (ruleLineEl) {
            gsap.fromTo(
              ruleLineEl,
              { scaleX: 0.08, opacity: 0.35 },
              {
                scaleX: 1,
                opacity: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: seamEl || wygEl,
                  start: 'top 92%',
                  end: 'top 42%',
                  scrub: 0.4,
                },
              }
            );
          }

          if (offerInnerEl) {
            gsap.fromTo(
              offerInnerEl,
              { y: 0, opacity: 1 },
              {
                y: -22,
                opacity: 0.58,
                ease: 'none',
                scrollTrigger: {
                  trigger: wygEl,
                  start: 'top 94%',
                  end: 'top 28%',
                  scrub: 0.4,
                },
              }
            );
          }

          gsap.fromTo(
            wygEl,
            { clipPath: 'inset(0px 28px 0px 28px round 22px 22px 0px 0px)' },
            {
              clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)',
              ease: 'none',
              scrollTrigger: {
                trigger: wygEl,
                start: 'top 94%',
                end: 'top 42%',
                scrub: 0.4,
              },
            }
          );
        }

        if (concept === 'rail') {
          if (offerInnerEl) {
            gsap.fromTo(
              offerInnerEl,
              { y: 0, opacity: 1 },
              {
                y: -14,
                opacity: 0.65,
                ease: 'none',
                scrollTrigger: {
                  trigger: wygEl,
                  start: 'top 92%',
                  end: 'top 38%',
                  scrub: 0.35,
                },
              }
            );
          }

          if (railLineEl) {
            gsap.fromTo(
              railLineEl,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: seamEl || wygEl,
                  start: 'top 90%',
                  end: 'top 38%',
                  scrub: 0.35,
                },
              }
            );
          }
        }

        if (concept === 'recede') {
          gsap.fromTo(
            offerEl,
            { scale: 1, borderRadius: '0px', opacity: 1 },
            {
              scale: 0.968,
              borderRadius: '20px',
              opacity: 0.72,
              transformOrigin: 'center bottom',
              ease: 'none',
              scrollTrigger: {
                trigger: wygEl,
                start: 'top 96%',
                end: 'top 30%',
                scrub: 0.45,
              },
            }
          );

          gsap.fromTo(
            wygEl,
            { y: 26 },
            {
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: wygEl,
                start: 'top 96%',
                end: 'top 40%',
                scrub: 0.45,
              },
            }
          );
        }
      });

      mm.add('(max-width: 767px)', () => {
        if (ruleLineEl && concept === 'aperture') {
          gsap.fromTo(
            ruleLineEl,
            { scaleX: 0.2 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: wygEl,
                start: 'top 94%',
                end: 'top 58%',
                scrub: 0.3,
              },
            }
          );
        }
      });

      // Shared approved dark card entrance animation
      gsap.from(cards, {
        opacity: 0,
        y: 34,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: wygGridEl,
          start: 'top 86%',
          once: true,
        },
      });
    }, stageEl);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [concept, serviceSlug, runKey]);

  return (
    <div className="s23-preview">
      <header className="s23-bar">
        <div className="s23-bar__top">
          <div className="s23-bar__title">
            <span className="s23-bar__tag">Preview Only · Not Yet In Production</span>
            <strong>Section 2 (What We Offer) → Section 3 (What You Get)</strong>
          </div>

          <div className="s23-bar__actions">
            <select
              className="s23-select"
              aria-label="Service content"
              value={serviceSlug}
              onChange={(e) => setServiceSlug(e.target.value)}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.slug} value={opt.slug}>
                  {opt.name}
                </option>
              ))}
            </select>

            <button type="button" className="s23-replay" onClick={replay}>
              <RotateCcw size={14} aria-hidden="true" />
              <span>Replay Scroll</span>
            </button>
          </div>
        </div>

        <div className="s23-tabs" role="tablist" aria-label="Transition concepts">
          {CONCEPTS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={concept === item.id}
              className={`s23-tab${concept === item.id ? ' is-active' : ''}`}
              onClick={() => {
                setConcept(item.id);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
            >
              <span>{item.label}</span>
              <span className="s23-tab__badge">{item.badge}</span>
            </button>
          ))}
        </div>

        <p className="s23-summary">{activeConcept.summary}</p>
      </header>

      <div ref={stageRef} className={`s23-stage s23-stage--${concept}`}>
        {/* Scroll lead-in hint */}
        <div className="s23-lead">
          <span>Scroll down to inspect the seam between Section 2 and Section 3</span>
          <ArrowDown size={15} aria-hidden="true" />
        </div>

        {/* SECTION 2 — What We Offer */}
        <section ref={offerRef} id="what-we-offer" className="sd-offer s23-offer">
          <div ref={offerInnerRef} className="container">
            <header className="sd-offer__header">
              <div className="sd-offer__head-lead">
                <span className="eyebrow">01 / what we offer</span>
                <h2 className="sd-offer__heading">What We Offer</h2>
              </div>
              <p className="sd-offer__intro">{offerings?.introduction}</p>
            </header>

            <div className="sd-offer__grid">
              {(offerings?.items || []).map((item) => (
                <article key={item.id} className="sd-offer__item">
                  <h3 className="sd-offer__item-title">{item.title}</h3>
                  <p className="sd-offer__item-desc">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONCEPT SEAM BRIDGE */}
        <div ref={seamRef} className="s23-seam" aria-hidden="true">
          {concept === 'aperture' && (
            <div className="container s23-seam__rule-wrap">
              <div ref={ruleLineRef} className="s23-seam__rule">
                <span className="s23-seam__tip s23-seam__tip--teal" />
                <span className="s23-seam__tip s23-seam__tip--orange" />
              </div>
            </div>
          )}

          {concept === 'rail' && (
            <div className="container s23-seam__rail-wrap">
              <div className="s23-seam__rail-track">
                <div ref={railLineRef} className="s23-seam__rail-fill" />
              </div>
            </div>
          )}
        </div>

        {/* SECTION 3 — What You Get (Dark Premium Cards) */}
        <section ref={wygRef} id="service-deliverables" className="sd-wyg s23-wyg">
          <div className="container">
            <div className="sd-section-head">
              <span className="eyebrow eyebrow--on-dark">02 / what you get</span>
              <h2 className="display-h2 sd-section-head__title">
                {whatYouGet?.heading || 'What you get'}
              </h2>
              {whatYouGet?.intro && (
                <p className="sd-section-head__sub">{whatYouGet.intro}</p>
              )}
            </div>

            <ul ref={wygGridRef} className="sd-wyg__grid">
              {(whatYouGet?.items || []).map((item, index) => {
                const num = String(index + 1).padStart(2, '0');
                return (
                  <li key={item.title} className="sd-wyg-card">
                    <span className="sd-wyg-card__accent-line" aria-hidden="true" />
                    <div className="sd-wyg-card__top">
                      <div className="sd-wyg-card__index">
                        <span className="sd-wyg-card__dot" aria-hidden="true" />
                        <span className="tabular-num sd-wyg-card__num">{num}</span>
                      </div>
                      <span className="sd-wyg-card__arrow" aria-hidden="true">
                        <ArrowRight
                          size={14}
                          strokeWidth={2}
                          className="sd-wyg-card__arrow-icon"
                        />
                      </span>
                    </div>
                    <h3 className="display-h3 sd-wyg-card__title">{item.title}</h3>
                    <p className="sd-wyg-card__desc">{item.description}</p>
                    <div className="sd-wyg-card__footer" aria-hidden="true">
                      <span className="sd-wyg-card__bar" />
                      <span className="sd-wyg-card__spark" />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <footer className="s23-foot">
          <p>End of Section 3 preview · Scroll back up to compare concepts.</p>
        </footer>
      </div>
    </div>
  );
}
