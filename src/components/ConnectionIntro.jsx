import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTheme } from '../lib/theme';

/* ==========================================================================
   Minimalist Architecture-to-Deploy Intro
   Pure 5-stage full-stack & security pipeline centered on canvas:
   Schema -> REST API -> Web & App -> Security -> Live Ship
   60fps signal spark + real-time glowing circuit cables -> staggered reveal.
   ========================================================================== */

const PIPELINE_STAGES = [
  {
    id: 'schema',
    label: 'Schema',
    mobileLabel: 'Schema',
    trigger: true,
    renderIcon: () => (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v7c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 12v7c0 1.66 3.58 3 8 3s8-1.34 8-3v-7" />
      </svg>
    )
  },
  {
    id: 'api',
    label: 'REST API',
    mobileLabel: 'API',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    )
  },
  {
    id: 'client',
    label: 'Web & App',
    mobileLabel: 'Client',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="15" height="12" rx="2.2" />
        <path d="M6 20h7" />
        <rect x="16" y="9" width="6" height="11" rx="1.6" />
      </svg>
    )
  },
  {
    id: 'security',
    label: 'Security',
    mobileLabel: 'Security',
    renderIcon: () => (
      <svg viewBox="0 0 120 120" width="22" height="22" fill="none">
        <path
          d="M60 9 100 25v29c0 26-16.5 46-40 58C36.5 100 20 80 20 54V25L60 9Z"
          stroke="currentColor"
          strokeWidth="8.5"
          strokeLinejoin="round"
        />
        <path
          d="m32 64 20-20h12l12-12M39 81l19-19h19"
          stroke="currentColor"
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="80" cy="28" r="8" fill="currentColor" />
        <circle cx="85" cy="62" r="8" fill="currentColor" />
      </svg>
    )
  },
  {
    id: 'deploy',
    label: 'Live Ship',
    mobileLabel: 'Deploy',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    )
  }
];

const EASE_OUT_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)';
const EASE_SPRING = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clearIntroClass() {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.remove('is-intro');
}

export default function ConnectionIntro({ onDone }) {
  const { reduceMotion } = useTheme();
  const [done, setDone] = useState(false);

  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const svgRef = useRef(null);
  const sparkRef = useRef(null);
  const sparkCoreRef = useRef(null);
  const finishedRef = useRef(false);

  const isMobileInit =
    typeof window !== 'undefined' ? window.innerWidth < 680 : false;
  const [isMobileView] = useState(isMobileInit);

  const skipIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const root = rootRef.current;
    clearIntroClass();
    if (root) {
      const anim = root.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 240,
        easing: EASE_OUT_EXPO,
        fill: 'forwards'
      });
      anim.onfinish = () => {
        setDone(true);
        onDone?.();
      };
    } else {
      setDone(true);
      onDone?.();
    }
  }, [onDone]);

  useEffect(() => {
    const isHomeRoute =
      typeof window !== 'undefined' &&
      (window.location.pathname === '/' || window.location.pathname.endsWith('/index.html'));

    if (reduceMotion || !isHomeRoute) {
      clearIntroClass();
      setDone(true);
      onDone?.();
      return undefined;
    }

    document.documentElement.classList.add('is-intro');

    const stageEl = stageRef.current;
    const svgEl = svgRef.current;
    const sparkEl = sparkRef.current;
    const sparkCoreEl = sparkCoreRef.current;

    if (!stageEl || !svgEl || !sparkEl || !sparkCoreEl) {
      clearIntroClass();
      setDone(true);
      onDone?.();
      return undefined;
    }

    let cancelled = false;
    let rafId = 0;
    const timers = [];
    const animations = [];

    const wait = (ms) =>
      new Promise((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });

    const animateEl = (el, keyframes, options) => {
      const anim = el.animate(keyframes, { fill: 'both', ...options });
      animations.push(anim);
      return anim;
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        cancelled = true;
        cancelAnimationFrame(rafId);
        timers.forEach(window.clearTimeout);
        animations.forEach((a) => a.cancel());
        skipIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    (async () => {
      if (document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Proceed even if font promise rejects
        }
      }
      if (cancelled || finishedRef.current) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 680;
      const tempo = mobile ? 0.86 : 1;

      const SETTLE_MS = Math.round(280 * tempo);
      const SWEEP_MS = Math.round(1650 * tempo);
      const HOLD_MS = Math.round(340 * tempo);
      const EXIT_MS = Math.round(460 * tempo);

      const stageW = mobile
        ? Math.min(352, Math.round(vw * 0.91))
        : Math.min(680, Math.round(vw * 0.78));
      const nodeSize = mobile ? 42 : 56;
      const stageH = mobile ? 86 : 104;
      const wireY = Math.round(nodeSize / 2) + 6;

      stageEl.style.width = `${stageW}px`;
      stageEl.style.height = `${stageH}px`;

      const stageStartX = Math.round((vw - stageW) / 2);
      const stageStartY = Math.round((vh - stageH) / 2) - (mobile ? 6 : 10);
      const startStageTransform = `translate3d(${stageStartX}px, ${stageStartY}px, 0)`;

      stageEl.style.transform = startStageTransform;
      stageEl.style.opacity = '1';

      // Position the 5 architectural nodes & build smooth cubic SVG cables between them
      const nodeEls = Array.from(stageEl.querySelectorAll('.eboot__node'));
      const count = nodeEls.length;
      const centersX = nodeEls.map((_, idx) =>
        Math.round(nodeSize / 2 + (idx * (stageW - nodeSize)) / Math.max(1, count - 1))
      );

      nodeEls.forEach((el, idx) => {
        el.style.left = `${centersX[idx] - nodeSize / 2}px`;
        el.style.top = `${wireY - nodeSize / 2}px`;
        el.style.width = `${nodeSize}px`;
        el.style.height = `${nodeSize}px`;
      });

      svgEl.setAttribute('viewBox', `0 0 ${stageW} ${stageH}`);
      svgEl.setAttribute('width', String(stageW));
      svgEl.setAttribute('height', String(stageH));
      svgEl.replaceChildren();

      const svgNs = 'http://www.w3.org/2000/svg';
      const segments = [];

      for (let i = 0; i < count - 1; i += 1) {
        const x1 = centersX[i] + nodeSize / 2;
        const x2 = centersX[i + 1] - nodeSize / 2;
        const span = x2 - x1;
        const ctrl = span * 0.45;
        const wave = (i % 2 === 0 ? -1 : 1) * (mobile ? 3.5 : 5);
        const d = `M ${x1} ${wireY} C ${x1 + ctrl} ${wireY + wave}, ${x2 - ctrl} ${wireY - wave}, ${x2} ${wireY}`;

        const track = document.createElementNS(svgNs, 'path');
        track.setAttribute('d', d);
        track.setAttribute('class', 'eboot__cable');

        const glow = document.createElementNS(svgNs, 'path');
        glow.setAttribute('d', d);
        glow.setAttribute('class', 'eboot__cable eboot__cable--glow');

        const live = document.createElementNS(svgNs, 'path');
        live.setAttribute('d', d);
        live.setAttribute('class', 'eboot__cable eboot__cable--live');

        svgEl.append(track, glow, live);

        const len = live.getTotalLength() || Math.hypot(x2 - x1, 4);
        live.style.strokeDasharray = `${len}`;
        live.style.strokeDashoffset = `${len}`;
        glow.style.strokeDasharray = `${len}`;
        glow.style.strokeDashoffset = `${len}`;

        segments.push({ live, glow, len, fromX: x1, toX: x2 });

        animateEl(track, [{ opacity: 0 }, { opacity: 1 }], {
          duration: 380,
          delay: 70 + i * 55,
          easing: EASE_OUT_EXPO
        });
      }

      // Stagger-in the 5 architectural node cards
      nodeEls.forEach((el, idx) => {
        animateEl(
          el,
          [
            { opacity: 0, transform: 'translateY(10px) scale(0.86)' },
            { opacity: 1, transform: 'translateY(0) scale(1)' }
          ],
          { duration: 480, delay: idx * 60, easing: EASE_SPRING }
        );
      });

      const firstX = centersX[0];
      const lastX = centersX[count - 1];
      sparkEl.style.transform = `translate3d(${firstX}px, ${wireY}px, 0)`;

      animateEl(
        sparkCoreEl,
        [
          { opacity: 0, transform: 'scale(0.2)' },
          { opacity: 1, transform: 'scale(1)' }
        ],
        { duration: 300, delay: 150, easing: EASE_SPRING }
      );

      await wait(SETTLE_MS);
      if (cancelled || finishedRef.current) return;

      const nodeThresholds = centersX.map(
        (cx) => (cx - firstX) / Math.max(1, lastX - firstX)
      );
      const activated = nodeEls.map(() => false);

      const activateNode = (idx) => {
        if (activated[idx]) return;
        activated[idx] = true;
        const node = nodeEls[idx];
        node.classList.add('is-done');
        const check = node.querySelector('.eboot__node-check');
        if (check) {
          animateEl(
            check,
            [
              { opacity: 0, transform: 'scale(0.25) rotate(-12deg)' },
              { opacity: 1, transform: 'scale(1) rotate(0deg)' }
            ],
            { duration: 420, easing: EASE_SPRING }
          );
        }
        const card = node.querySelector('.eboot__node-card');
        if (card) {
          animateEl(
            card,
            [
              { transform: 'scale(1)' },
              { transform: 'scale(1.1)' },
              { transform: 'scale(1)' }
            ],
            { duration: 380, easing: EASE_OUT_EXPO }
          );
        }
      };

      activateNode(0);

      // 60fps continuous signal sweep across all 5 stages
      await new Promise((resolve) => {
        const t0 = performance.now();

        const tick = (now) => {
          if (cancelled || finishedRef.current) {
            resolve();
            return;
          }
          const raw = Math.min(1, (now - t0) / SWEEP_MS);
          const eased = easeInOutCubic(raw);
          const curX = firstX + eased * (lastX - firstX);

          sparkEl.style.transform = `translate3d(${curX}px, ${wireY}px, 0)`;

          for (const seg of segments) {
            const segProgress = Math.min(
              1,
              Math.max(0, (curX - seg.fromX) / Math.max(1, seg.toX - seg.fromX))
            );
            const offset = `${seg.len * (1 - segProgress)}`;
            seg.live.style.strokeDashoffset = offset;
            seg.glow.style.strokeDashoffset = offset;
          }

          for (let i = 1; i < count - 1; i += 1) {
            if (!activated[i] && eased >= nodeThresholds[i]) {
              activateNode(i);
            }
          }

          if (raw < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            resolve();
          }
        };

        rafId = requestAnimationFrame(tick);
      });

      if (cancelled || finishedRef.current) return;

      activateNode(count - 1);
      animateEl(sparkCoreEl, [{ opacity: 1 }, { opacity: 0 }], {
        duration: 180,
        easing: 'linear'
      });

      await wait(HOLD_MS);
      if (cancelled || finishedRef.current) return;

      finishedRef.current = true;

      // Smoothly lift stage & dissolve backdrop curtain as Home cascades in
      animateEl(
        stageEl,
        [
          { transform: startStageTransform, opacity: 1 },
          {
            transform: `translate3d(${stageStartX}px, ${stageStartY - 18}px, 0) scale(0.96)`,
            opacity: 0
          }
        ],
        { duration: EXIT_MS, easing: EASE_OUT_EXPO }
      );

      clearIntroClass();

      await wait(EXIT_MS + 40);
      if (cancelled) return;
      setDone(true);
      onDone?.();
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      timers.forEach(window.clearTimeout);
      animations.forEach((a) => a.cancel());
      window.removeEventListener('keydown', onKeyDown);
      clearIntroClass();
    };
  }, [reduceMotion, onDone, skipIntro]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="eboot"
      aria-hidden="true"
      role="presentation"
      onClick={skipIntro}
    >
      <div ref={stageRef} className="eboot__stage">
        <svg ref={svgRef} className="eboot__cables" />

        {PIPELINE_STAGES.map((stage, idx) => (
          <span
            key={stage.id}
            className={`eboot__node ${stage.trigger ? 'eboot__node--trigger' : ''} ${idx === 0 ? 'eboot__node--first' : ''} ${idx === PIPELINE_STAGES.length - 1 ? 'eboot__node--final' : ''}`}
          >
            <span className="eboot__node-card">
              {stage.renderIcon()}
              <span className="eboot__node-check">
                <svg
                  viewBox="0 0 24 24"
                  width="9"
                  height="9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12l5 5L19 8" />
                </svg>
              </span>
              <i className="eboot__port eboot__port--in" />
              <i className="eboot__port eboot__port--out" />
            </span>
            <span className="eboot__node-label">
              {isMobileView ? stage.mobileLabel : stage.label}
            </span>
          </span>
        ))}

        <i ref={sparkRef} className="eboot__spark">
          <i ref={sparkCoreRef} className="eboot__spark-core" />
        </i>
      </div>
    </div>
  );
}
