import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, Pause, Play, RotateCcw } from 'lucide-react';
import { prefersReducedMotion, scrollToTarget } from '../../../utils/motion';
import './CinematicStoryStage.css';

function formatTime(sec) {
  const clamped = Math.max(0, Math.round(sec));
  const mins = String(Math.floor(clamped / 60)).padStart(2, '0');
  const rem = String(clamped % 60).padStart(2, '0');
  return `${mins}:${rem}`;
}

/**
 * Reusable directed cinema stage for Section 02 across all six service pages.
 *
 * - Auto-plays once when scrolled into view (never hijacks scrolling or pins viewport).
 * - Provides explicit Play / Pause / Replay controls (WCAG 2.2.2) and clickable chapters.
 * - Keeps compositor-friendly GSAP timelines scoped per scene with clean unmount revert.
 * - Degrades gracefully to interactive static keyframes under prefers-reduced-motion.
 */
export default function CinematicStoryStage({ scenario, buildTimeline, renderScene }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const timelineRef = useRef(null);
  const progressFillRef = useRef(null);
  const endingRef = useRef(null);
  const hasAutoPlayedRef = useRef(false);
  const isReducedRef = useRef(false);

  const [activeActIdx, setActiveActIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [reducedMode, setReducedMode] = useState(() => prefersReducedMotion());

  const headingId = useId();
  const acts = scenario.acts || [];
  const totalDuration = scenario.durationSec || 18;
  const currentAct = acts[activeActIdx] || acts[0];
  const isEndingVisible = Boolean(currentAct?.isEnding);

  // Listen for OS reduced-motion changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setReducedMode(event.matches);
    setReducedMode(mq.matches);
    isReducedRef.current = mq.matches;
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Helper to update act index cleanly from timeline time
  const syncStateFromTime = useCallback(
    (timeSec) => {
      let nextIdx = 0;
      for (let i = acts.length - 1; i >= 0; i -= 1) {
        if (timeSec >= acts[i].time - 0.08) {
          nextIdx = i;
          break;
        }
      }
      setActiveActIdx((prev) => (prev === nextIdx ? prev : nextIdx));
      setElapsedSec((prev) => (Math.abs(prev - timeSec) >= 0.25 ? timeSec : prev));
      if (progressFillRef.current) {
        const pct = Math.min(1, Math.max(0, timeSec / totalDuration));
        progressFillRef.current.style.transform = `scaleX(${pct})`;
      }
    },
    [acts, totalDuration]
  );

  // Reset per scenario change
  useEffect(() => {
    hasAutoPlayedRef.current = false;
    setActiveActIdx(0);
    setHasEnded(false);
    setIsPlaying(false);
    setElapsedSec(0);
  }, [scenario.id]);

  // Build scene-specific GSAP timeline once stage mounts
  useLayoutEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof window === 'undefined') return undefined;

    isReducedRef.current = reducedMode;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power2.inOut' },
        onUpdate: () => {
          syncStateFromTime(tl.time());
        },
        onComplete: () => {
          setIsPlaying(false);
          setHasEnded(true);
          syncStateFromTime(totalDuration);
        },
      });

      // Delegate custom choreography to the scenario builder
      if (typeof buildTimeline === 'function') {
        buildTimeline(tl, stageEl, scenario);
      }

      // Fade in the shared editorial ending card at the final act timestamp
      const endingAct = acts.find((a) => a.isEnding);
      const endingEl = endingRef.current;
      if (endingEl && endingAct) {
        gsap.set(endingEl, { autoAlpha: 0 });
        tl.to(
          endingEl,
          { autoAlpha: 1, duration: 0.75, ease: 'power2.out' },
          endingAct.time
        );
      }

      // Guarantee timeline spans the exact authored duration
      tl.to({}, { duration: 0.01 }, totalDuration);

      timelineRef.current = tl;

      if (reducedMode) {
        // Under reduced motion, show the first clear static frame (or user-selected chapter)
        const targetTime = acts[activeActIdx]?.time ?? 0;
        tl.pause(Math.min(targetTime + 1.1, totalDuration));
        syncStateFromTime(targetTime);
      } else {
        tl.pause(0);
        syncStateFromTime(0);
      }
    }, stageEl);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
    // Rebuild only when scenario or reduced-motion mode changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenario.id, reducedMode]);

  // Natural scroll trigger: play once when section enters view (no pinning or hijacking)
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || reducedMode || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoPlayedRef.current) {
            hasAutoPlayedRef.current = true;
            const tl = timelineRef.current;
            if (tl) {
              setHasEnded(false);
              setIsPlaying(true);
              tl.play(0);
            }
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, [scenario.id, reducedMode]);

  // Pause automatically if tab goes hidden so timing stays crisp on return
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && timelineRef.current?.isActive()) {
        timelineRef.current.pause();
        setIsPlaying(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const handleTogglePlay = useCallback(() => {
    const tl = timelineRef.current;
    if (!tl) return;
    if (reducedMode) return;

    if (tl.isActive()) {
      tl.pause();
      setIsPlaying(false);
      return;
    }

    if (hasEnded || tl.time() >= totalDuration - 0.1) {
      setHasEnded(false);
      setIsPlaying(true);
      tl.restart();
      return;
    }

    setIsPlaying(true);
    tl.play();
  }, [hasEnded, reducedMode, totalDuration]);

  const handleReplay = useCallback(() => {
    const tl = timelineRef.current;
    if (!tl) return;
    if (reducedMode) {
      setActiveActIdx(0);
      setHasEnded(false);
      tl.pause(Math.min((acts[0]?.time ?? 0) + 1.1, totalDuration));
      syncStateFromTime(0);
      return;
    }
    hasAutoPlayedRef.current = true;
    setHasEnded(false);
    setIsPlaying(true);
    tl.restart();
  }, [acts, reducedMode, syncStateFromTime, totalDuration]);

  const handleSelectAct = useCallback(
    (actIndex) => {
      const tl = timelineRef.current;
      const targetAct = acts[actIndex];
      if (!tl || !targetAct) return;
      hasAutoPlayedRef.current = true;
      setHasEnded(Boolean(targetAct.isEnding));
      setActiveActIdx(actIndex);

      if (reducedMode) {
        const settleOffset = targetAct.isEnding ? 0.8 : 1.15;
        const seekTime = Math.min(targetAct.time + settleOffset, totalDuration);
        tl.pause(seekTime);
        syncStateFromTime(targetAct.time);
        return;
      }

      tl.pause(targetAct.time + 0.05);
      syncStateFromTime(targetAct.time);
      if (!targetAct.isEnding) {
        setIsPlaying(true);
        tl.play();
      } else {
        setIsPlaying(false);
        tl.pause(Math.min(targetAct.time + 0.85, totalDuration));
      }
    },
    [acts, reducedMode, syncStateFromTime, totalDuration]
  );

  const handleBridgeScroll = useCallback((event) => {
    event.preventDefault();
    const target = document.getElementById('service-deliverables');
    if (!target) return;
    const header = document.querySelector('.site-header');
    const headerH = header ? Math.round(header.getBoundingClientRect().height) : 76;
    scrollToTarget(target, { offset: -(headerH + 16), immediate: false });
  }, []);

  const dominoActiveIdx = currentAct?.dominoActive ?? 0;

  return (
    <section
      ref={sectionRef}
      className="cine-section"
      aria-labelledby={headingId}
      data-story-scenario={scenario.id}
    >
      <div className="container cine-container">
        {/* Editorial Header */}
        <header className="cine-header">
          <div className="cine-header__lead">
            <span className="eyebrow eyebrow--on-dark">{scenario.eyebrow}</span>
            <h2 id={headingId} className="cine-title">
              {scenario.headline}
            </h2>
            <p className="cine-desc">{scenario.description}</p>
          </div>

          <div className="cine-controls-wrap">
            <div className="cine-controls" role="group" aria-label="Sequence playback controls">
              {!reducedMode && (
                <button
                  type="button"
                  className="cine-ctrl-btn"
                  onClick={handleTogglePlay}
                  aria-label={
                    isPlaying
                      ? 'Pause sequence'
                      : hasEnded
                        ? 'Replay sequence'
                        : 'Play sequence'
                  }
                >
                  {isPlaying ? (
                    <>
                      <Pause size={14} aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play size={14} aria-hidden="true" />
                      <span>{hasEnded ? 'Replay' : 'Play'}</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                className="cine-ctrl-btn cine-ctrl-btn--icon"
                onClick={handleReplay}
                aria-label="Restart sequence from beginning"
                title="Restart"
              >
                <RotateCcw size={14} aria-hidden="true" />
              </button>
            </div>
            <span className="cine-ctrl-status">
              {reducedMode
                ? 'Static storyboard · select any scene'
                : `Scene ${currentAct?.index || '01'} of ${String(acts.length).padStart(2, '0')}`}
            </span>
          </div>
        </header>

        {/* Main Cinema Stage */}
        <div ref={stageRef} className="cine-stage">
          <div className="cine-stage__topbar" aria-hidden="true">
            <div className="cine-stage__scene-id">
              <span className="cine-stage__scene-num">{currentAct?.index || '01'}</span>
              <span className="cine-stage__divider">/</span>
              <span className="cine-stage__act-label">{currentAct?.label}</span>
            </div>
            <span className="cine-stage__timecode">
              {formatTime(elapsedSec)} — {formatTime(totalDuration)}
            </span>
          </div>

          <div className="cine-viewport">
            <span className="cine-tick cine-tick--tl" aria-hidden="true" />
            <span className="cine-tick cine-tick--tr" aria-hidden="true" />
            <span className="cine-tick cine-tick--bl" aria-hidden="true" />
            <span className="cine-tick cine-tick--br" aria-hidden="true" />

            <div className="cine-viewport__inner">
              {renderScene({ activeActIdx, reducedMode, scenario })}
            </div>

            {/* Shared Directed Ending Title Card */}
            <div
              ref={endingRef}
              className={`cine-ending${isEndingVisible ? ' is-visible' : ''}`}
              aria-hidden={!isEndingVisible}
            >
              <span className="eyebrow eyebrow--on-dark">{scenario.closingLabel}</span>
              <h3 className="cine-ending__headline">{scenario.closingHeadline}</h3>
              <p className="cine-ending__note">{scenario.closingNote}</p>
              <div className="cine-ending__actions">
                <a
                  href="#service-deliverables"
                  className="cine-ending__cta"
                  tabIndex={isEndingVisible ? 0 : -1}
                  onClick={handleBridgeScroll}
                >
                  <span>{scenario.ctaLabel}</span>
                  <ArrowDown size={15} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="cine-ending__replay"
                  tabIndex={isEndingVisible ? 0 : -1}
                  onClick={handleReplay}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Replay scene</span>
                </button>
              </div>
            </div>
          </div>

          {/* Subtitle & Domino Cause-and-Effect Band */}
          <div className="cine-caption-bar">
            <div className="cine-caption-text" aria-live="polite" aria-atomic="true">
              <span className={`cine-caption-num${isEndingVisible ? ' is-ending' : ''}`}>
                {currentAct?.index}
              </span>
              <p className="cine-caption-copy">{currentAct?.caption}</p>
            </div>

            <ol className="cine-domino" aria-label="Cause and effect sequence">
              {scenario.dominoChain.map((label, idx) => {
                const isPassed = idx < dominoActiveIdx;
                const isCurrent = idx === dominoActiveIdx;
                const isLast = idx === scenario.dominoChain.length - 1;
                return (
                  <li
                    key={label}
                    className={[
                      'cine-domino__step',
                      isPassed ? 'is-passed' : '',
                      isCurrent ? 'is-current' : '',
                      isLast ? 'is-last' : '',
                      isEndingVisible ? 'is-ending' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <span>{label}</span>
                    {!isLast && (
                      <span className="cine-domino__arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Scrubber & Chapter Navigation */}
        <div className="cine-rail">
          <div className="cine-progress-track" aria-hidden="true">
            <div ref={progressFillRef} className="cine-progress-fill" />
          </div>

          <div className="cine-chapters" role="tablist" aria-label="Story scenes">
            {acts.map((act, idx) => {
              const isActive = activeActIdx === idx;
              const isPassed = idx < activeActIdx;
              return (
                <button
                  key={act.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={[
                    'cine-chapter-btn',
                    isActive ? 'is-active' : '',
                    isPassed ? 'is-passed' : '',
                    act.isEnding ? 'is-ending' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => handleSelectAct(idx)}
                >
                  <span className="cine-chapter-btn__idx">{act.index}</span>
                  <span className="cine-chapter-btn__label">{act.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
