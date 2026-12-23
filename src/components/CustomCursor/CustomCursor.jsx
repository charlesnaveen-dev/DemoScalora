import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import './CustomCursor.css';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input[type="submit"], input[type="button"], input[type="reset"], summary, select, label[for], [data-cursor="interactive"]';

const CARD_SELECTOR =
  '.wwd-card, .tp-card, .wc-grid-card, .wc-featured, [data-cursor="card"]';

const SMOOTH_SPEED = 26;

function resolveCursorState(target) {
  if (!(target instanceof Element)) return 'default';
  if (target.closest(INTERACTIVE_SELECTOR)) return 'interactive';
  if (target.closest(CARD_SELECTOR)) return 'card';
  return 'default';
}

function isCustomCursorSupported() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return finePointer && !reducedMotion;
}

/**
 * Minimal global orange dot cursor for desktop fine-pointer devices.
 * Uses a single rAF interpolation loop and direct DOM transforms without
 * triggering React state updates on mouse movement.
 */
export default function CustomCursor() {
  const { pathname } = useLocation();
  const [enabled, setEnabled] = useState(() => isCustomCursorSupported());

  const wrapperRef = useRef(null);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);
  const targetPosRef = useRef({ x: -100, y: -100 });
  const currentPosRef = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);
  const stateRef = useRef('default');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    syncCapability();
    pointerQuery.addEventListener('change', syncCapability);
    motionQuery.addEventListener('change', syncCapability);

    return () => {
      pointerQuery.removeEventListener('change', syncCapability);
      motionQuery.removeEventListener('change', syncCapability);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (!enabled) {
      root.classList.remove('has-custom-cursor');
      visibleRef.current = false;
      stateRef.current = 'default';
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return undefined;
    }

    const setHoverState = (nextState) => {
      if (stateRef.current === nextState) return;
      stateRef.current = nextState;
      if (wrapperRef.current) {
        wrapperRef.current.dataset.state = nextState;
      }
    };

    const setVisible = (visible) => {
      if (visibleRef.current === visible) return;
      visibleRef.current = visible;
      if (wrapperRef.current) {
        wrapperRef.current.dataset.visible = visible ? 'true' : 'false';
      }
      root.classList.toggle('has-custom-cursor', visible);
    };

    const stopLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const applyTransform = (x, y) => {
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      }
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      const factor = 1 - Math.exp(-SMOOTH_SPEED * dt);
      const target = targetPosRef.current;
      const current = currentPosRef.current;

      const dx = target.x - current.x;
      const dy = target.y - current.y;

      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        current.x = target.x;
        current.y = target.y;
        applyTransform(current.x, current.y);
        rafRef.current = null;
        return;
      }

      current.x += dx * factor;
      current.y += dy * factor;
      applyTransform(current.x, current.y);
      rafRef.current = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafRef.current !== null) return;
      lastTimeRef.current = performance.now();
      rafRef.current = requestAnimationFrame(tick);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') {
        setVisible(false);
        stopLoop();
        return;
      }

      targetPosRef.current.x = event.clientX;
      targetPosRef.current.y = event.clientY;

      if (!visibleRef.current) {
        currentPosRef.current.x = event.clientX;
        currentPosRef.current.y = event.clientY;
        applyTransform(event.clientX, event.clientY);
        setVisible(true);
      } else {
        startLoop();
      }

      setHoverState(resolveCursorState(event.target));
    };

    const handlePointerOver = (event) => {
      if (event.pointerType === 'touch') return;
      setHoverState(resolveCursorState(event.target));
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === 'touch') {
        setVisible(false);
        stopLoop();
      }
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setHoverState('default');
      stopLoop();
    };

    const handleWindowBlur = () => {
      setVisible(false);
      setHoverState('default');
      stopLoop();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      stopLoop();
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !visibleRef.current || !wrapperRef.current) return;

    const frame = requestAnimationFrame(() => {
      const { x, y } = targetPosRef.current;
      const elUnderPointer = document.elementFromPoint(x, y);
      const nextState = resolveCursorState(elUnderPointer);
      stateRef.current = nextState;
      if (wrapperRef.current) {
        wrapperRef.current.dataset.state = nextState;
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname, enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={wrapperRef}
      className="custom-cursor"
      data-visible="false"
      data-state="default"
      aria-hidden="true"
    >
      <span className="custom-cursor__dot" />
    </div>
  );
}
