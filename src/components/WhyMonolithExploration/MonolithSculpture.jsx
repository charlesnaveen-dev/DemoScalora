import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../../utils/motion';

/**
 * Custom real-time 3D perspective architectural sculpture inspired by
 * Scalarow's stepped balance — engineered as three distinct structural forms:
 *   Layer I   (01 Thoughtful Design):     Hollow upper framing aperture & crosshair focal datum
 *   Layer II  (02 Practical Engineering): Cantilevered load-bearing structural bridge & ribs
 *   Layer III (03 Built to Evolve):       Grounded foundation plinth with extending modular wings
 */
export default function MonolithSculpture({ activeIndex, scrollProgress = 0, visible = true }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const scrollProgressRef = useRef(scrollProgress);
  const redrawRef = useRef(null);

  scrollProgressRef.current = scrollProgress;

  // Smoothly interpolated simulation state animated cleanly via GSAP
  const simRef = useRef({
    focus0: 1,
    focus1: 0,
    focus2: 0,
    elev0: 90,
    elev1: -10,
    elev2: -108,
    wingSpread: 10,
    yaw: -0.62,
    pitch: 0.44,
    pointerYaw: 0,
    pointerPitch: 0,
    entrance: visible ? 1 : 0,
  });

  // Update simulation targets cleanly on activeIndex / entrance change
  useEffect(() => {
    const sim = simRef.current;
    const reduced = prefersReducedMotion();

    // Gentle camera angle shift per active principle reveals genuine 3D parallax
    const targetYaws = [-0.6, -0.69, -0.76];
    const targetPitches = [0.43, 0.39, 0.47];

    // Spatial hierarchy: focused layer opens vertical clearance while companions settle cleanly
    const targetElev0 = activeIndex === 0 ? 104 : activeIndex === 1 ? 82 : 76;
    const targetElev1 = activeIndex === 1 ? -2 : activeIndex === 0 ? -10 : -16;
    const targetElev2 = activeIndex === 2 ? -100 : -114;

    const targetState = {
      focus0: activeIndex === 0 ? 1 : 0,
      focus1: activeIndex === 1 ? 1 : 0,
      focus2: activeIndex === 2 ? 1 : 0,
      elev0: targetElev0,
      elev1: targetElev1,
      elev2: targetElev2,
      wingSpread: activeIndex === 2 ? 32 : activeIndex === 1 ? 14 : 9,
      yaw: targetYaws[activeIndex] ?? -0.62,
      pitch: targetPitches[activeIndex] ?? 0.43,
      entrance: visible ? 1 : 0,
    };

    if (reduced) {
      Object.assign(sim, targetState);
      redrawRef.current?.();
      return;
    }

    const tween = gsap.to(sim, {
      ...targetState,
      duration: 0.95,
      ease: 'power3.out',
      overwrite: 'auto',
    });

    return () => tween.kill();
  }, [activeIndex, visible]);

  // Subtle pointer depth tilt on desktop fine-pointer devices
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReducedMotion()) return undefined;
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return undefined;
    }

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(simRef.current, {
        pointerYaw: nx * 0.14,
        pointerPitch: -ny * 0.09,
        duration: 0.85,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const onLeave = () => {
      gsap.to(simRef.current, {
        pointerYaw: 0,
        pointerPitch: 0,
        duration: 1.0,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Main high-DPI Canvas 3D projection & draw loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = null;
    let width = 680;
    let height = 560;
    let dpr = 1;
    const reduced = prefersReducedMotion();

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(canvas);

    const mix = (a, b, t) => a + (b - a) * t;
    const mixColor = (c1, c2, t) => {
      const clamped = Math.max(0, Math.min(1, t));
      return `rgba(${Math.round(mix(c1[0], c2[0], clamped))}, ${Math.round(
        mix(c1[1], c2[1], clamped)
      )}, ${Math.round(mix(c1[2], c2[2], clamped))}, ${mix(c1[3], c2[3], clamped).toFixed(3)})`;
    };

    // Camera-space frustum projection with true hidden-face culling
    const createProjector = (yaw, pitch, cx, cy, zoom) => {
      const cosB = Math.cos(yaw);
      const sinB = Math.sin(yaw);
      const cosA = Math.cos(pitch);
      const sinA = Math.sin(pitch);
      const camZ = 1280;

      return {
        pt(x, y, z) {
          const x1 = x * cosB + z * sinB;
          const z1 = -x * sinB + z * cosB;
          const y2 = y * cosA - z1 * sinA;
          const z2 = y * sinA + z1 * cosA;
          const persp = camZ / (camZ - z2);
          return {
            sx: cx + x1 * persp * zoom,
            sy: cy - y2 * persp * zoom,
            x3: x1,
            y3: y2,
            z3: z2,
          };
        },
        camZ,
      };
    };

    // Build a 3D prism centered at (px, py, pz) with size (w, h, d)
    // Optional rotY allows subtle architectural twist without rigid alignment
    const collectPrismFaces = (proj, cfg) => {
      const { x, y, z, w, h, d, rotY = 0, topCol, sideCol, frontCol, strokeCol, lineW = 1, priority = 0 } = cfg;
      const hx = w / 2;
      const hy = h / 2;
      const hz = d / 2;
      const cY = Math.cos(rotY);
      const sY = Math.sin(rotY);

      const toWorld = (lx, ly, lz) => {
        const rx = lx * cY + lz * sY + x;
        const rz = -lx * sY + lz * cY + z;
        return proj.pt(rx, ly + y, rz);
      };

      // 8 vertices of cube: b=bottom (-hy), t=top (+hy)
      const v = [
        toWorld(-hx, -hy, -hz), // 0: L B back
        toWorld(hx, -hy, -hz),  // 1: R B back
        toWorld(hx, -hy, hz),   // 2: R B front
        toWorld(-hx, -hy, hz),  // 3: L B front
        toWorld(-hx, hy, -hz),  // 4: L T back
        toWorld(hx, hy, -hz),   // 5: R T back
        toWorld(hx, hy, hz),    // 6: R T front
        toWorld(-hx, hy, hz),   // 7: L T front
      ];

      // Faces strictly ordered counter-clockwise when viewed from OUTSIDE
      const defs = [
        { idx: [4, 7, 6, 5], fill: topCol, kind: 'top' },
        { idx: [0, 1, 2, 3], fill: sideCol, kind: 'bottom' },
        { idx: [3, 2, 6, 7], fill: frontCol, kind: 'front' },
        { idx: [1, 0, 4, 5], fill: sideCol, kind: 'back' },
        { idx: [0, 3, 7, 4], fill: sideCol, kind: 'left' },
        { idx: [2, 1, 5, 6], fill: frontCol, kind: 'right' },
      ];

      const out = [];
      for (const def of defs) {
        const pts = def.idx.map((i) => v[i]);
        // Camera-space normal = (p1 - p0) x (p2 - p0)
        const ax = pts[1].x3 - pts[0].x3;
        const ay = pts[1].y3 - pts[0].y3;
        const az = pts[1].z3 - pts[0].z3;
        const bx = pts[2].x3 - pts[0].x3;
        const by = pts[2].y3 - pts[0].y3;
        const bz = pts[2].z3 - pts[0].z3;

        const nx = ay * bz - az * by;
        const ny = az * bx - ax * bz;
        const nz = ax * by - ay * bx;

        const cxm = (pts[0].x3 + pts[1].x3 + pts[2].x3 + pts[3].x3) * 0.25;
        const cym = (pts[0].y3 + pts[1].y3 + pts[2].y3 + pts[3].y3) * 0.25;
        const czm = (pts[0].z3 + pts[1].z3 + pts[2].z3 + pts[3].z3) * 0.25;

        // Vector toward camera at (0, 0, camZ)
        const dot = nx * -cxm + ny * -cym + nz * (proj.camZ - czm);
        if (dot <= 0) continue;

        out.push({
          pts,
          depth: czm + priority * 0.001,
          fill: def.fill,
          stroke: strokeCol,
          lineW,
        });
      }
      return out;
    };

    const drawFaces = (faces) => {
      faces.sort((a, b) => a.depth - b.depth);
      for (const f of faces) {
        ctx.beginPath();
        ctx.moveTo(f.pts[0].sx, f.pts[0].sy);
        ctx.lineTo(f.pts[1].sx, f.pts[1].sy);
        ctx.lineTo(f.pts[2].sx, f.pts[2].sy);
        ctx.lineTo(f.pts[3].sx, f.pts[3].sy);
        ctx.closePath();
        ctx.fillStyle = f.fill;
        ctx.fill();
        if (f.stroke) {
          ctx.strokeStyle = f.stroke;
          ctx.lineWidth = f.lineW;
          ctx.stroke();
        }
      }
    };

    const renderFrame = (timeMs) => {
      const sim = simRef.current;
      const t = reduced ? 0 : timeMs * 0.001;
      const zoom =
        width >= 560
          ? Math.min(width / 540, height / 490) * 0.96
          : Math.min(width / 600, height / 520) * 0.88;
      const cx = width * 0.52;
      const cy = height * 0.49;

      const drift = reduced ? 0 : Math.sin(t * 0.9) * 2.4;
      const yaw = sim.yaw + sim.pointerYaw + (scrollProgressRef.current - 0.5) * 0.06;
      const pitch = sim.pitch + sim.pointerPitch;
      const proj = createProjector(yaw, pitch, cx, cy, zoom);

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const enterEase = sim.entrance;
      const spreadMul = 1 + (1 - enterEase) * 0.65;

      // ------------------------------------------------------------------
      // 1. Subtle architectural horizon datum grid (y = -156)
      // ------------------------------------------------------------------
      const baseGridY = -156;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      for (let i = -210; i <= 210; i += 42) {
        const a = proj.pt(i, baseGridY, -190);
        const b = proj.pt(i, baseGridY, 190);
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();

        const c = proj.pt(-210, baseGridY, i * 0.9);
        const d = proj.pt(210, baseGridY, i * 0.9);
        ctx.beginPath();
        ctx.moveTo(c.sx, c.sy);
        ctx.lineTo(d.sx, d.sy);
        ctx.stroke();
      }

      // ------------------------------------------------------------------
      // 2. LAYER III — Modular Expandable Plinth (Built to Evolve)
      // ------------------------------------------------------------------
      const y3 = sim.elev2 * spreadMul;
      const f2 = sim.focus2;
      const wSpread = sim.wingSpread;

      // Concentric perimeter future-capacity rings (teal / subtle white)
      if (f2 > 0.05) {
        const ringAlpha = f2 * 0.34;
        ctx.strokeStyle = `rgba(46, 196, 182, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.setLineDash([4, 4]);
        const rPads = [26, 52];
        rPads.forEach((pad) => {
          const r0 = proj.pt(-126 - pad, y3 + 7, -104 - pad * 0.7);
          const r1 = proj.pt(114 + pad, y3 + 7, -104 - pad * 0.7);
          const r2 = proj.pt(114 + pad, y3 + 7, 94 + pad * 0.7);
          const r3 = proj.pt(-126 - pad, y3 + 7, 94 + pad * 0.7);
          ctx.beginPath();
          ctx.moveTo(r0.sx, r0.sy);
          ctx.lineTo(r1.sx, r1.sy);
          ctx.lineTo(r2.sx, r2.sy);
          ctx.lineTo(r3.sx, r3.sy);
          ctx.closePath();
          ctx.stroke();
        });
        ctx.setLineDash([]);
      }

      const layer3Faces = [
        // Main anchor foundation core
        ...collectPrismFaces(proj, {
          x: -14,
          y: y3,
          z: -6,
          w: 204,
          h: 13,
          d: 162,
          topCol: mixColor([20, 26, 36, 0.96], [22, 42, 46, 0.98], f2),
          sideCol: '#0E121A',
          frontCol: '#171E2B',
          strokeCol: mixColor([46, 196, 182, 0.32], [46, 196, 182, 0.85], f2),
          lineW: mix(1, 1.35, f2),
        }),
        // Modular Extension Wing A (Left-lateral expandable rail)
        ...collectPrismFaces(proj, {
          x: -130 - wSpread * 0.72,
          y: y3 + 2,
          z: -16,
          w: 22,
          h: 10,
          d: 118,
          topCol: mixColor([22, 30, 40, 0.9], [28, 66, 68, 0.98], f2),
          sideCol: '#0D1219',
          frontCol: '#17262A',
          strokeCol: mixColor([46, 196, 182, 0.25], [46, 196, 182, 0.92], f2),
          lineW: 1.15,
        }),
        // Modular Extension Wing B (Forward horizon flange)
        ...collectPrismFaces(proj, {
          x: 24,
          y: y3 + 2,
          z: 92 + wSpread * 0.65,
          w: 136,
          h: 10,
          d: 22,
          topCol: mixColor([22, 30, 40, 0.9], [28, 66, 68, 0.98], f2),
          sideCol: '#0D1219',
          frontCol: '#17262A',
          strokeCol: mixColor([46, 196, 182, 0.25], [46, 196, 182, 0.92], f2),
          lineW: 1.15,
        }),
      ];
      drawFaces(layer3Faces);

      // Subtle extension connector ticks on Layer III
      ctx.strokeStyle = mixColor([46, 196, 182, 0.28], [46, 196, 182, 0.85], f2);
      ctx.lineWidth = 1;
      [
        [[-116, y3 + 7, -45], [-120 - wSpread * 0.72, y3 + 7, -45]],
        [[-116, y3 + 7, 15], [-120 - wSpread * 0.72, y3 + 7, 15]],
        [[-15, y3 + 7, 75], [-15, y3 + 7, 81 + wSpread * 0.65]],
        [[60, y3 + 7, 75], [60, y3 + 7, 81 + wSpread * 0.65]],
      ].forEach(([start, end]) => {
        const s = proj.pt(start[0], start[1], start[2]);
        const e = proj.pt(end[0], end[1], end[2]);
        ctx.beginPath();
        ctx.moveTo(s.sx, s.sy);
        ctx.lineTo(e.sx, e.sy);
        ctx.stroke();
      });

      // Vertical architectural structural plumb columns linking Layer III -> Layer II -> Layer I
      ctx.setLineDash([3, 5]);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.13)';
      ctx.lineWidth = 1;
      [
        [-88, -68],
        [72, -68],
        [72, 62],
        [-88, 62],
      ].forEach(([px, pz]) => {
        const b = proj.pt(px, y3 + 8, pz);
        const top = proj.pt(px, sim.elev0 * spreadMul + 8 + drift * 0.4, pz);
        ctx.beginPath();
        ctx.moveTo(b.sx, b.sy);
        ctx.lineTo(top.sx, top.sy);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // ------------------------------------------------------------------
      // 3. LAYER II — Cantilevered Engineering Spine (Practical Engineering)
      // ------------------------------------------------------------------
      const y2 = sim.elev1 * spreadMul + drift * 0.25;
      const f1 = sim.focus1;

      const layer2Faces = [
        // Main cantilevered structural deck
        ...collectPrismFaces(proj, {
          x: 24,
          y: y2,
          z: -10,
          w: 256,
          h: 16,
          d: 108,
          topCol: mixColor([25, 31, 43, 0.96], [36, 44, 58, 0.98], f1),
          sideCol: '#11151E',
          frontCol: mixColor([28, 34, 46, 0.98], [44, 53, 68, 0.98], f1),
          strokeCol: mixColor([255, 255, 255, 0.24], [255, 255, 255, 0.72], f1),
          lineW: mix(1.05, 1.45, f1),
        }),
        // Elevated precision structural rib bars welded across Layer II deck
        ...[-32, 0, 32].flatMap((rz) =>
          collectPrismFaces(proj, {
            x: 24,
            y: y2 + 10.5,
            z: -10 + rz,
            w: 214,
            h: 4.5,
            d: 6,
            topCol: mixColor([169, 180, 194, 0.35], [255, 191, 105, 0.92], f1),
            sideCol: '#171C24',
            frontCol: mixColor([90, 98, 114, 0.5], [255, 159, 28, 0.65], f1),
            strokeCol: mixColor([255, 255, 255, 0.16], [255, 191, 105, 0.85], f1),
            lineW: 0.85,
          })
        ),
      ];
      drawFaces(layer2Faces);

      // Subtle animated pulse node moving gently along middle beam rib when Layer II active
      if (f1 > 0.1) {
        const pulsePos = reduced ? 0 : Math.sin(t * 1.4) * 90;
        const pSpot = proj.pt(24 + pulsePos, y2 + 13.5, -10);
        ctx.fillStyle = `rgba(255, 159, 28, ${f1.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pSpot.sx, pSpot.sy, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // ------------------------------------------------------------------
      // 4. LAYER I — Carved Aperture Framing Slab (Thoughtful Design)
      //    4 architectural frame members forming a true open window!
      // ------------------------------------------------------------------
      const y1 = sim.elev0 * spreadMul + drift;
      const f0 = sim.focus0;
      const ox = -36;
      const oz = 16;
      const slabFillTop = mixColor([31, 28, 26, 0.94], [54, 41, 24, 0.96], f0);
      const slabFillFront = mixColor([25, 24, 24, 0.96], [42, 32, 20, 0.98], f0);
      const slabFillSide = '#151518';
      const slabStroke = mixColor([255, 159, 28, 0.36], [255, 159, 28, 0.95], f0);
      const slabLW = mix(1.0, 1.5, f0);

      // Build hollow 194 x 134 outer perimeter with crisp 118 x 70 open viewing bay inside
      const frameFaces = [
        // Back rail
        ...collectPrismFaces(proj, {
          x: ox,
          y: y1,
          z: oz - 51,
          w: 194,
          h: 11,
          d: 32,
          topCol: slabFillTop,
          sideCol: slabFillSide,
          frontCol: slabFillFront,
          strokeCol: slabStroke,
          lineW: slabLW,
        }),
        // Front rail
        ...collectPrismFaces(proj, {
          x: ox,
          y: y1,
          z: oz + 51,
          w: 194,
          h: 11,
          d: 32,
          topCol: slabFillTop,
          sideCol: slabFillSide,
          frontCol: slabFillFront,
          strokeCol: slabStroke,
          lineW: slabLW,
        }),
        // Left strut (fitting tightly between front & back rails)
        ...collectPrismFaces(proj, {
          x: ox - 78,
          y: y1,
          z: oz,
          w: 38,
          h: 11,
          d: 70,
          topCol: slabFillTop,
          sideCol: slabFillSide,
          frontCol: slabFillFront,
          strokeCol: slabStroke,
          lineW: slabLW,
        }),
        // Right strut
        ...collectPrismFaces(proj, {
          x: ox + 78,
          y: y1,
          z: oz,
          w: 38,
          h: 11,
          d: 70,
          topCol: slabFillTop,
          sideCol: slabFillSide,
          frontCol: slabFillFront,
          strokeCol: slabStroke,
          lineW: slabLW,
        }),
      ];
      drawFaces(frameFaces);

      // Inside Layer I open aperture: precision hairline reticle & suspended orange datum point
      const retOpacity = mix(0.28, 0.88, f0);
      ctx.strokeStyle = `rgba(255, 191, 105, ${retOpacity.toFixed(3)})`;
      ctx.lineWidth = 1;
      const rx1 = proj.pt(ox - 58, y1 + 4, oz);
      const rx2 = proj.pt(ox + 58, y1 + 4, oz);
      const rz1 = proj.pt(ox, y1 + 4, oz - 34);
      const rz2 = proj.pt(ox, y1 + 4, oz + 34);
      ctx.beginPath();
      ctx.moveTo(rx1.sx, rx1.sy);
      ctx.lineTo(rx2.sx, rx2.sy);
      ctx.moveTo(rz1.sx, rz1.sy);
      ctx.lineTo(rz2.sx, rz2.sy);
      ctx.stroke();

      // Central suspended amber focal coordinate intersecting Layer I -> Layer II -> Layer III
      const apex = proj.pt(ox, y1 + 4, oz);
      const midPt = proj.pt(24, y2 + 12, -10);
      const basePt = proj.pt(-14, y3 + 8, -6);

      ctx.strokeStyle = 'rgba(255, 159, 28, 0.42)';
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(basePt.sx, basePt.sy);
      ctx.lineTo(midPt.sx, midPt.sy);
      ctx.lineTo(apex.sx, apex.sy);
      ctx.stroke();

      // Precision node dots along triad spine (no halo blur blobs)
      [
        { pt: basePt, r: mix(3.5, 5.5, f2), color: '#2EC4B6' },
        { pt: midPt, r: mix(3.5, 5.5, f1), color: '#FFFFFF' },
        { pt: apex, r: mix(4, 6, f0), color: '#FF9F1C' },
      ].forEach(({ pt, r, color }) => {
        ctx.fillStyle = '#0E1116';
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r + 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    };

    const tick = (now) => {
      renderFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    redrawRef.current = () => renderFrame(0);

    if (reduced) {
      renderFrame(0);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      redrawRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className="monolith-sculpture" aria-hidden="true">
      <canvas ref={canvasRef} className="monolith-sculpture__canvas" />
      <div className="monolith-sculpture__legend">
        <span className={`monolith-sculpture__tag ${activeIndex === 0 ? 'is-active' : ''}`}>
          I · Design Aperture
        </span>
        <span className={`monolith-sculpture__tag ${activeIndex === 1 ? 'is-active' : ''}`}>
          II · Structural Spine
        </span>
        <span className={`monolith-sculpture__tag ${activeIndex === 2 ? 'is-active' : ''}`}>
          III · Modular Plinth
        </span>
      </div>
    </div>
  );
}
