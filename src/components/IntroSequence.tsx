import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './IntroSequence.css';

interface IntroSequenceProps {
  onComplete: () => void;
}

type IntroPhase = 'wake' | 'not-ordinary' | 'hey-piyush' | 'exit';

const IRIS_FIBERS = Array.from({ length: 44 }, (_, i) => {
  const angle = (i / 44) * Math.PI * 2;
  const rInner = 11 + (i % 3) * 1.4;
  const rOuter = 27.5 + (i % 4) * 1.1;
  return {
    x1: Math.cos(angle) * rInner,
    y1: Math.sin(angle) * rInner,
    x2: Math.cos(angle) * rOuter,
    y2: Math.sin(angle) * rOuter,
    opacity: 0.22 + (i % 5) * 0.1,
    accent: i % 11 === 0,
  };
});

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const leftPupilRef = useRef<SVGGElement>(null);
  const rightPupilRef = useRef<SVGGElement>(null);
  const [phase, setPhase] = useState<IntroPhase>(reducedMotion ? 'hey-piyush' : 'wake');
  const [blinking, setBlinking] = useState(false);
  const [loadPct, setLoadPct] = useState(reducedMotion ? 100 : 0);
  const [isExiting, setIsExiting] = useState(false);
  const completedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsExiting(true);
    setPhase('exit');

    if (reducedMotion || !rootRef.current) {
      onComplete();
      return;
    }

    gsap.to(rootRef.current, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 0.85,
      ease: 'expo.inOut',
      onComplete: () => {
        onComplete();
      },
    });
  }, [onComplete, reducedMotion]);

  // Sequence timeline
  useEffect(() => {
    if (reducedMotion) {
      const t = window.setTimeout(() => finishIntro(), 1400);
      return () => window.clearTimeout(t);
    }

    const start = performance.now();
    let pctRaf = 0;
    const tickLoad = (now: number) => {
      const progress = Math.min(1, (now - start) / 4200);
      setLoadPct(Math.round(progress * 100));
      if (progress < 1) {
        pctRaf = requestAnimationFrame(tickLoad);
      }
    };
    pctRaf = requestAnimationFrame(tickLoad);

    const t1 = window.setTimeout(() => setPhase('not-ordinary'), 520);
    const tBlink = window.setTimeout(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 180);
    }, 2480);
    const t2 = window.setTimeout(() => setPhase('hey-piyush'), 2640);
    const tBlink2 = window.setTimeout(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 160);
    }, 4150);
    const t3 = window.setTimeout(() => finishIntro(), 4750);

    return () => {
      cancelAnimationFrame(pctRaf);
      window.clearTimeout(t1);
      window.clearTimeout(tBlink);
      window.clearTimeout(t2);
      window.clearTimeout(tBlink2);
      window.clearTimeout(t3);
    };
  }, [finishIntro, reducedMotion]);

  // Organic involuntary eye blinking while idle
  useEffect(() => {
    if (reducedMotion || isExiting) return;
    let blinkTimer = 0;
    const scheduleBlink = () => {
      blinkTimer = window.setTimeout(() => {
        setBlinking(true);
        window.setTimeout(() => setBlinking(false), 145);
        scheduleBlink();
      }, 2800 + Math.random() * 2400);
    };
    scheduleBlink();
    return () => window.clearTimeout(blinkTimer);
  }, [isExiting, reducedMotion]);

  // Cursor / pointer tracking with damped inertia & subtle micro-saccade
  useEffect(() => {
    if (reducedMotion) return;

    const target = { x: 0, y: 0, sx: window.innerWidth / 2, sy: window.innerHeight / 2 };
    const current = { x: 0, y: 0, sx: target.sx, sy: target.sy };
    let lastMove = performance.now();
    let rafId = 0;

    const onPointer = (e: PointerEvent) => {
      lastMove = performance.now();
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      target.x = Math.max(-1, Math.min(1, nx));
      target.y = Math.max(-1, Math.min(1, ny));
      target.sx = e.clientX;
      target.sy = e.clientY;
    };

    const animate = (now: number) => {
      // Subtle alive drift if pointer hasn't moved recently
      if (now - lastMove > 1400) {
        target.x = Math.sin(now * 0.00075) * 0.28;
        target.y = Math.cos(now * 0.00055) * 0.14;
      }

      current.x += (target.x - current.x) * 0.1;
      current.y += (target.y - current.y) * 0.1;
      current.sx += (target.sx - current.sx) * 0.08;
      current.sy += (target.sy - current.sy) * 0.08;

      const tx = current.x * 19;
      const ty = current.y * 8.5;
      const transform = `translate(${tx.toFixed(2)}, ${ty.toFixed(2)})`;

      if (leftPupilRef.current) leftPupilRef.current.setAttribute('transform', transform);
      if (rightPupilRef.current) rightPupilRef.current.setAttribute('transform', transform);

      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(560px circle at ${current.sx.toFixed(
          0
        )}px ${current.sy.toFixed(0)}px, rgba(240, 68, 0, 0.11), rgba(255, 217, 26, 0.03) 34%, transparent 72%)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', onPointer);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // Escape / Enter / Space to skip
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finishIntro]);

  const eyesMarkup = useMemo(
    () => (
      <svg
        className={`intro-eyes ${blinking ? 'is-blinking' : ''} intro-eyes--${phase}`}
        viewBox="0 0 640 210"
        role="img"
        aria-label="Pair of animated eyes tracking the cursor"
      >
        <defs>
          {/* Sclera realistic shaded gradient */}
          <radialGradient id="scleraGrad" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stopColor="#F5F2EB" />
            <stop offset="56%" stopColor="#DCD5C9" />
            <stop offset="82%" stopColor="#8B8177" />
            <stop offset="100%" stopColor="#282320" />
          </radialGradient>

          {/* Deep human obsidian-amber iris with subtle brand orange rim */}
          <radialGradient id="irisGrad" cx="48%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#090707" />
            <stop offset="30%" stopColor="#1B130F" />
            <stop offset="58%" stopColor="#5C2D12" />
            <stop offset="82%" stopColor="#B83B08" />
            <stop offset="93%" stopColor="#2B0E04" />
            <stop offset="100%" stopColor="#080504" />
          </radialGradient>

          {/* Upper eyelid socket shadow */}
          <linearGradient id="lidShadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0,0,0,0.88)" />
            <stop offset="48%" stopColor="rgba(0,0,0,0.22)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </linearGradient>

          {/* Orbital glow behind eyes */}
          <radialGradient id="eyeSocketGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(242,239,233,0.08)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>

          <clipPath id="leftEyeClip">
            <path d="M56 105 C98 46, 198 46, 256 105 C198 158, 98 158, 56 105 Z" />
          </clipPath>
          <clipPath id="rightEyeClip">
            <path d="M384 105 C442 46, 542 46, 584 105 C542 158, 442 158, 384 105 Z" />
          </clipPath>
        </defs>

        {/* Ambient orbital shadows */}
        <ellipse cx="156" cy="105" rx="132" ry="72" fill="url(#eyeSocketGlow)" />
        <ellipse cx="484" cy="105" rx="132" ry="72" fill="url(#eyeSocketGlow)" />

        {/* LEFT EYE */}
        <g className="eye-unit eye-unit--left">
          {/* Upper crease line */}
          <path
            d="M52 80 C104 34, 200 32, 260 82"
            fill="none"
            stroke="rgba(242,239,233,0.14)"
            strokeWidth="1.5"
          />
          <g clipPath="url(#leftEyeClip)">
            <rect x="44" y="40" width="224" height="130" fill="url(#scleraGrad)" />
            {/* Faint corner vascular warmth */}
            <ellipse cx="64" cy="105" rx="16" ry="12" fill="rgba(180,68,42,0.22)" />
            <ellipse cx="248" cy="105" rx="20" ry="13" fill="rgba(165,58,36,0.28)" />

            <g ref={leftPupilRef}>
              <g transform="translate(156, 105)">
                <circle r="33" fill="url(#irisGrad)" />
                {/* Procedural fibrous iris strands */}
                {IRIS_FIBERS.map((f, i) => (
                  <line
                    key={i}
                    x1={f.x1}
                    y1={f.y1}
                    x2={f.x2}
                    y2={f.y2}
                    stroke={f.accent ? '#FFD91A' : '#F04400'}
                    strokeWidth={f.accent ? 0.9 : 0.65}
                    strokeOpacity={f.accent ? 0.52 : f.opacity}
                  />
                ))}
                {/* Dark limbal ring */}
                <circle r="33" fill="none" stroke="#080606" strokeWidth="3.2" />
                {/* Pupil */}
                <circle r="13.5" fill="#020202" />
                {/* Specular catchlights */}
                <ellipse
                  cx="-10.5"
                  cy="-11.5"
                  rx="6.2"
                  ry="4"
                  transform="rotate(-24 -10.5 -11.5)"
                  fill="rgba(255,255,255,0.92)"
                />
                <circle cx="11" cy="9" r="2.2" fill="rgba(255,217,26,0.58)" />
                <circle cx="14.5" cy="-6.5" r="1.4" fill="rgba(242,239,233,0.45)" />
              </g>
            </g>

            {/* Upper eyelid internal shadow */}
            <rect x="44" y="40" width="224" height="58" fill="url(#lidShadow)" />
            {/* Eyelid shutter for blinking */}
            <rect className="eye-shutter eye-shutter--top" x="44" y="38" width="224" height="72" fill="#050505" />
            <rect className="eye-shutter eye-shutter--bot" x="44" y="104" width="224" height="68" fill="#050505" />
          </g>
          {/* Lash rim */}
          <path
            d="M55 105 C98 46, 198 46, 256 105"
            fill="none"
            stroke="rgba(242,239,233,0.68)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M56 105 C98 158, 198 158, 256 105"
            fill="none"
            stroke="rgba(242,239,233,0.2)"
            strokeWidth="1.2"
          />
        </g>

        {/* Bridge crosshair / subtle editorial tick */}
        <line x1="320" y1="96" x2="320" y2="114" stroke="rgba(240,68,0,0.48)" strokeWidth="1" />
        <line x1="311" y1="105" x2="329" y2="105" stroke="rgba(240,68,0,0.48)" strokeWidth="1" />

        {/* RIGHT EYE */}
        <g className="eye-unit eye-unit--right">
          <path
            d="M380 82 C440 32, 536 34, 588 80"
            fill="none"
            stroke="rgba(242,239,233,0.14)"
            strokeWidth="1.5"
          />
          <g clipPath="url(#rightEyeClip)">
            <rect x="372" y="40" width="224" height="130" fill="url(#scleraGrad)" />
            <ellipse cx="392" cy="105" rx="20" ry="13" fill="rgba(165,58,36,0.28)" />
            <ellipse cx="576" cy="105" rx="16" ry="12" fill="rgba(180,68,42,0.22)" />

            <g ref={rightPupilRef}>
              <g transform="translate(484, 105)">
                <circle r="33" fill="url(#irisGrad)" />
                {IRIS_FIBERS.map((f, i) => (
                  <line
                    key={i}
                    x1={f.x1}
                    y1={f.y1}
                    x2={f.x2}
                    y2={f.y2}
                    stroke={f.accent ? '#FFD91A' : '#F04400'}
                    strokeWidth={f.accent ? 0.9 : 0.65}
                    strokeOpacity={f.accent ? 0.52 : f.opacity}
                  />
                ))}
                <circle r="33" fill="none" stroke="#080606" strokeWidth="3.2" />
                <circle r="13.5" fill="#020202" />
                <ellipse
                  cx="-10.5"
                  cy="-11.5"
                  rx="6.2"
                  ry="4"
                  transform="rotate(-24 -10.5 -11.5)"
                  fill="rgba(255,255,255,0.92)"
                />
                <circle cx="11" cy="9" r="2.2" fill="rgba(255,217,26,0.58)" />
                <circle cx="14.5" cy="-6.5" r="1.4" fill="rgba(242,239,233,0.45)" />
              </g>
            </g>

            <rect x="372" y="40" width="224" height="58" fill="url(#lidShadow)" />
            <rect className="eye-shutter eye-shutter--top" x="372" y="38" width="224" height="72" fill="#050505" />
            <rect className="eye-shutter eye-shutter--bot" x="372" y="104" width="224" height="68" fill="#050505" />
          </g>
          <path
            d="M384 105 C442 46, 542 46, 585 105"
            fill="none"
            stroke="rgba(242,239,233,0.68)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M384 105 C442 158, 542 158, 584 105"
            fill="none"
            stroke="rgba(242,239,233,0.2)"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    ),
    [blinking, phase]
  );

  return (
    <div
      ref={rootRef}
      className="intro-overlay"
      role="dialog"
      aria-label="Opening introduction"
    >
      <div ref={spotlightRef} className="intro-spotlight" aria-hidden="true" />
      <div className="intro-vignette" aria-hidden="true" />

      {/* Top Metadata Strip */}
      <div className="intro-top">
        <div className="intro-status mono-label">
          <span className="intro-status__dot" />
          <span>PIYUSH KORI · PORTFOLIO</span>
        </div>

        <button
          type="button"
          className="intro-skip mono-label"
          onClick={finishIntro}
          data-cursor="SKIP"
          data-cursor-variant="accent"
        >
          <span>SKIP INTRO</span>
          <ArrowRight size={13} />
        </button>
      </div>

      {/* Center Stage: Eyes + Statement */}
      <div className="intro-center">
        <div className="intro-eyes-wrap">{eyesMarkup}</div>

        <div className="intro-statement" aria-live="polite">
          <div
            className={`intro-phrase intro-phrase--first ${
              phase === 'not-ordinary' ? 'is-active' : phase === 'hey-piyush' || phase === 'exit' ? 'is-out' : ''
            }`}
          >
            <span className="intro-glitch" data-text="NOT ORDINARY">
              NOT ORDINARY
            </span>
          </div>

          <div
            className={`intro-phrase intro-phrase--second ${
              phase === 'hey-piyush' ? 'is-active' : ''
            }`}
          >
            <span>HEY, I&apos;M </span>
            <span className="serif-accent intro-name-accent">Piyush.</span>
          </div>
        </div>
      </div>

      {/* Bottom Progress Readout */}
      <div className="intro-bottom">
        <span className="mono-label intro-hint">MOVE CURSOR · PRESS ESC TO SKIP</span>
        <div className="intro-meter">
          <div className="intro-meter__track">
            <div className="intro-meter__fill" style={{ transform: `scaleX(${loadPct / 100})` }} />
          </div>
          <span className="mono-label intro-meter__pct">{String(loadPct).padStart(3, '0')}%</span>
        </div>
      </div>
    </div>
  );
};
