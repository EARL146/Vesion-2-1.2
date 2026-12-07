import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTheme } from '../lib/theme';

/* ==========================================================================
   Signature Architecture-to-Deploy Intro (earlnis.dev)
   - Original 5-stage full-stack & security build pipeline tailored to Earl:
     Schema -> REST API -> Web & App -> Security (TesterScan) -> Live Ship
   - Synchronized 60fps rAF signal spark + real-time SVG cable draw
   - Masked staggered display word reveal ("Thoughtful code. Built to last.")
   - Shared-element FLIP flight: the centered hero headline flies & scales
     directly into the live Home page heading with zero layout jump.
   ========================================================================== */

const DESKTOP_WORDS = ['Thoughtful', 'code.', 'Built', 'to', 'last.'];

const PIPELINE_STAGES = [
  {
    id: 'schema',
    label: 'Schema',
    mobileLabel: 'Schema',
    trigger: true,
    renderIcon: () => (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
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
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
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
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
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
    /* Subtle nod to Earl's TesterScan shield-circuit mark */
    renderIcon: () => (
      <svg viewBox="0 0 120 120" width="20" height="20" fill="none">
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
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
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
const EASE_FLIP = 'cubic-bezier(0.76, 0, 0.24, 1)';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clearIntroClasses() {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.remove('is-intro', 'is-intro-head');
}

export default function ConnectionIntro({ onDone }) {
  const { reduceMotion } = useTheme();
  const [done, setDone] = useState(false);

  const rootRef = useRef(null);
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const stageRef = useRef(null);
  const svgRef = useRef(null);
  const sparkRef = useRef(null);
  const sparkCoreRef = useRef(null);
  const statusRef = useRef(null);
  const pctRef = useRef(null);
  const finishedRef = useRef(false);

  const isMobileInit =
    typeof window !== 'undefined' ? window.innerWidth < 1100 : false;
  const [isMobileView] = useState(isMobileInit);

  const skipIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const root = rootRef.current;
    clearIntroClasses();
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
      clearIntroClasses();
      setDone(true);
      onDone?.();
      return undefined;
    }

    document.documentElement.classList.add('is-intro', 'is-intro-head');

    const badgeEl = badgeRef.current;
    const titleEl = titleRef.current;
    const stageEl = stageRef.current;
    const svgEl = svgRef.current;
    const sparkEl = sparkRef.current;
    const sparkCoreEl = sparkCoreRef.current;
    const statusEl = statusRef.current;
    const pctEl = pctRef.current;

    if (!titleEl || !stageEl || !svgEl || !sparkEl || !sparkCoreEl || !statusEl) {
      clearIntroClasses();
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
      const mobile = vw < 1100;
      const tempo = mobile ? 0.84 : 1;

      const SETTLE_MS = Math.round(280 * tempo);
      const SWEEP_MS = Math.round(1680 * tempo);
      const HOLD_MS = Math.round(340 * tempo);
      const FLIGHT_MS = Math.round(880 * tempo);

      // Measure live Home page heading for pixel-accurate FLIP landing
      const targetHeading = document.querySelector(
        mobile ? '.mhero__title' : '.home__line'
      );
      const targetRect = targetHeading?.getBoundingClientRect();

      // Configure title dimensions & centered hero scale
      const naturalW = targetRect?.width || Math.min(720, vw * 0.88);
      if (mobile) {
        titleEl.style.width = `${Math.round(naturalW)}px`;
      } else {
        titleEl.style.width = 'max-content';
      }

      const measuredTitleRect = titleEl.getBoundingClientRect();
      const baseTitleW = measuredTitleRect.width || naturalW;
      const baseTitleH = measuredTitleRect.height || (mobile ? 84 : 60);

      const maxScale = mobile ? 1.12 : 1.52;
      const desiredWidthRatio = mobile ? 0.88 : 0.72;
      const startScale = Math.max(
        1,
        Math.min(maxScale, (vw * desiredWidthRatio) / Math.max(1, baseTitleW))
      );

      const scaledTitleW = baseTitleW * startScale;
      const scaledTitleH = baseTitleH * startScale;

      const stageW = mobile
        ? Math.min(356, Math.round(vw * 0.91))
        : Math.min(680, Math.max(520, Math.round(scaledTitleW * 0.94)));
      const nodeSize = mobile ? 40 : 48;
      const stageH = mobile ? 96 : 108;
      const wireY = Math.round(nodeSize / 2) + 6;

      stageEl.style.width = `${stageW}px`;
      stageEl.style.height = `${stageH}px`;

      // Center the composition (badge + headline + pipeline) vertically in viewport
      const gapBadgeToTitle = mobile ? 18 : 24;
      const gapTitleToStage = mobile ? 26 : 36;
      const badgeH = 32;
      const totalClusterH =
        badgeH + gapBadgeToTitle + scaledTitleH + gapTitleToStage + stageH + 34;

      const clusterTop = Math.max(
        28,
        Math.round((vh - totalClusterH) / 2) - (mobile ? 8 : 14)
      );
      const titleStartX = Math.round((vw - scaledTitleW) / 2);
      const titleStartY = Math.round(clusterTop + badgeH + gapBadgeToTitle);
      const stageStartX = Math.round((vw - stageW) / 2);
      const stageStartY = Math.round(titleStartY + scaledTitleH + gapTitleToStage);
      const badgeStartX = Math.round(vw / 2);
      const badgeStartY = clusterTop;

      const startTitleTransform = `translate3d(${titleStartX}px, ${titleStartY}px, 0) scale(${startScale})`;
      const startStageTransform = `translate3d(${stageStartX}px, ${stageStartY}px, 0)`;

      titleEl.style.transform = startTitleTransform;
      titleEl.style.opacity = '1';
      stageEl.style.transform = startStageTransform;
      stageEl.style.opacity = '1';

      if (badgeEl) {
        badgeEl.style.transform = `translate3d(${badgeStartX}px, ${badgeStartY}px, 0) translateX(-50%)`;
        badgeEl.style.opacity = '1';
        animateEl(
          badgeEl,
          [
            {
              opacity: 0,
              transform: `translate3d(${badgeStartX}px, ${badgeStartY + 8}px, 0) translateX(-50%) scale(0.94)`
            },
            {
              opacity: 1,
              transform: `translate3d(${badgeStartX}px, ${badgeStartY}px, 0) translateX(-50%) scale(1)`
            }
          ],
          { duration: 420, easing: EASE_OUT_EXPO }
        );
      }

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
        // Subtle architectural S-wave inflection for organic polish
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

      // Prepare masked word reveal triggers synchronized with signal progress
      const wordInners = Array.from(titleEl.querySelectorAll('.eboot__word-in'));
      const wordTriggers = wordInners.map((inner, idx) => ({
        inner,
        at: (idx / Math.max(1, wordInners.length)) * 0.82,
        revealed: false
      }));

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
        { duration: 300, delay: 160, easing: EASE_SPRING }
      );

      animateEl(
        statusEl,
        [
          { opacity: 0, transform: 'translateX(-50%) translateY(6px)' },
          { opacity: 1, transform: 'translateX(-50%) translateY(0)' }
        ],
        { duration: 380, delay: 130, easing: EASE_OUT_EXPO }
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

      // 60fps continuous signal sweep across all 5 full-stack stages
      await new Promise((resolve) => {
        const t0 = performance.now();
        let lastPct = -1;

        const tick = (now) => {
          if (cancelled || finishedRef.current) {
            resolve();
            return;
          }
          const raw = Math.min(1, (now - t0) / SWEEP_MS);
          const eased = easeInOutCubic(raw);
          const curX = firstX + eased * (lastX - firstX);

          sparkEl.style.transform = `translate3d(${curX}px, ${wireY}px, 0)`;

          const pct = Math.min(100, Math.round(eased * 100));
          if (pct !== lastPct && pctEl) {
            lastPct = pct;
            pctEl.textContent = `${String(pct).padStart(2, '0')}%`;
          }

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

          for (const wt of wordTriggers) {
            if (!wt.revealed && eased >= wt.at) {
              wt.revealed = true;
              animateEl(
                wt.inner,
                [
                  { transform: 'translateY(130%) rotate(1.5deg)' },
                  { transform: 'translateY(0%) rotate(0deg)' }
                ],
                { duration: 720, easing: EASE_OUT_EXPO }
              );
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

      // Seal final "Live Ship" node & status pill
      activateNode(count - 1);
      if (pctEl) pctEl.textContent = '100%';
      animateEl(sparkCoreEl, [{ opacity: 1 }, { opacity: 0 }], {
        duration: 180,
        easing: 'linear'
      });

      statusEl.classList.add('is-done');
      const statusText = statusEl.querySelector('.eboot__status-text');
      if (statusText) {
        statusText.textContent = 'System compiled · earlnis.dev ready';
      }
      if (badgeEl) {
        badgeEl.classList.add('is-done');
      }

      await wait(HOLD_MS);
      if (cancelled || finishedRef.current) return;

      finishedRef.current = true;

      // Dissolve top badge & bottom pipeline stage while flying headline into live Home header
      if (badgeEl) {
        animateEl(
          badgeEl,
          [
            {
              opacity: 1,
              transform: `translate3d(${badgeStartX}px, ${badgeStartY}px, 0) translateX(-50%) scale(1)`
            },
            {
              opacity: 0,
              transform: `translate3d(${badgeStartX}px, ${badgeStartY - 14}px, 0) translateX(-50%) scale(0.94)`
            }
          ],
          { duration: 360, easing: EASE_OUT_EXPO }
        );
      }

      animateEl(
        stageEl,
        [
          { transform: startStageTransform, opacity: 1 },
          {
            transform: `translate3d(${stageStartX}px, ${stageStartY + 34}px, 0) scale(0.97)`,
            opacity: 0
          }
        ],
        { duration: 400, easing: EASE_OUT_EXPO }
      );

      // Re-measure live heading right before flight in case viewport settled
      const freshRect = targetHeading?.getBoundingClientRect() || targetRect;

      if (freshRect && freshRect.width > 0) {
        animateEl(
          titleEl,
          [
            { transform: startTitleTransform },
            {
              transform: `translate3d(${freshRect.left}px, ${freshRect.top}px, 0) scale(1)`
            }
          ],
          { duration: FLIGHT_MS, easing: EASE_FLIP }
        );
      } else {
        animateEl(titleEl, [{ opacity: 1 }, { opacity: 0 }], {
          duration: 420,
          easing: EASE_OUT_EXPO
        });
      }

      // Lift backdrop curtain slightly before headline lands so Home cascades in smoothly
      await wait(Math.max(120, FLIGHT_MS - 170));
      if (cancelled) return;
      document.documentElement.classList.remove('is-intro');

      await wait(175);
      if (cancelled) return;
      document.documentElement.classList.remove('is-intro-head');
      setDone(true);
      onDone?.();
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      timers.forEach(window.clearTimeout);
      animations.forEach((a) => a.cancel());
      window.removeEventListener('keydown', onKeyDown);
      clearIntroClasses();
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
      {/* Top Architectural Telemetry Pill */}
      <div ref={badgeRef} className="eboot__badge">
        <span className="eboot__badge-mark">EP</span>
        <span className="eboot__badge-host">earlnis.dev</span>
        <span className="eboot__badge-sep" />
        <span ref={pctRef} className="eboot__badge-pct">
          00%
        </span>
      </div>

      {/* Shared-Element Hero Headline (flies into .home__line / .mhero__title) */}
      <div
        ref={titleRef}
        className={`eboot__title ${isMobileView ? 'eboot__title--mobile' : 'eboot__title--desktop'}`}
      >
        {isMobileView ? (
          <>
            <span className="eboot__m-line">
              <span className="eboot__word">
                <span className="eboot__word-in">Thoughtful</span>
              </span>{' '}
              <span className="eboot__word">
                <span className="eboot__word-in">code.</span>
              </span>
            </span>
            <span className="eboot__m-line">
              <span className="eboot__word">
                <span className="eboot__word-in">Built</span>
              </span>{' '}
              <span className="eboot__word">
                <span className="eboot__word-in">to</span>
              </span>{' '}
              <span className="eboot__word">
                <span className="eboot__word-in eboot__word-accent">last.</span>
              </span>
            </span>
          </>
        ) : (
          DESKTOP_WORDS.map((word, idx) => (
            <React.Fragment key={`${word}-${idx}`}>
              {idx > 0 && ' '}
              <span className="eboot__word">
                <span className="eboot__word-in">{word}</span>
              </span>
            </React.Fragment>
          ))
        )}
      </div>

      {/* 5-Stage Full-Stack Architecture & Security Pipeline */}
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

        {/* 60fps Traveling Signal Spark */}
        <i ref={sparkRef} className="eboot__spark">
          <i ref={sparkCoreRef} className="eboot__spark-core" />
        </i>

        {/* Live Telemetry Status Pill */}
        <span ref={statusRef} className="eboot__status">
          <i className="eboot__status-dot" />
          <span className="eboot__status-text">Compiling full-stack architecture</span>
        </span>
      </div>

      <button
        type="button"
        className="eboot__skip"
        tabIndex={-1}
        onClick={(e) => {
          e.stopPropagation();
          skipIntro();
        }}
      >
        Skip intro
      </button>
    </div>
  );
}
