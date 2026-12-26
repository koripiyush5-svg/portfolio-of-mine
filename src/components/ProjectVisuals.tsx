import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { ProjectItem } from '../data/portfolio';
import './ProjectVisuals.css';

/* 1. AI Multi-Camera Surveillance Interactive Concept Simulation */
const SurveillanceVisual: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [activeCam, setActiveCam] = useState(0);
  const [riskBoost, setRiskBoost] = useState(0);

  const cams = [
    { id: 'CAM-01', zone: 'NORTH GATE', baseRisk: 24, x: 34, y: 42 },
    { id: 'CAM-02', zone: 'COURTYARD', baseRisk: 48, x: 64, y: 58 },
    { id: 'CAM-03', zone: 'CORRIDOR B', baseRisk: 31, x: 46, y: 38 },
    { id: 'CAM-04', zone: 'EAST EXIT', baseRisk: 62, x: 58, y: 48 },
  ];

  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setTick((t) => (t + 1) % 360);
    }, 90);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const currentCam = cams[activeCam];
  const dynamicRisk = Math.min(
    96,
    Math.max(12, Math.round(currentCam.baseRisk + Math.sin(tick * 0.14) * 14 + riskBoost))
  );
  const riskLabel = dynamicRisk > 72 ? 'HIGH ALERT' : dynamicRisk > 45 ? 'ELEVATED' : 'NORMAL';
  const riskColor = dynamicRisk > 72 ? '#F04400' : dynamicRisk > 45 ? '#FFD91A' : '#D0F030';

  return (
    <div
      className="pv-shell pv-surv"
      onMouseEnter={() => setRiskBoost(14)}
      onMouseLeave={() => setRiskBoost(0)}
    >
      <div className="pv-bar mono-label">
        <span className="pv-live-dot" style={{ background: '#F04400' }} />
        <span>CONCEPT SIM · MULTI-CAMERA</span>
        <span style={{ color: riskColor }}>{riskLabel}</span>
      </div>

      <div className="pv-surv__grid">
        {cams.map((cam, idx) => {
          const isFocus = idx === activeCam;
          const dx = Math.sin((tick + idx * 45) * 0.09) * 18;
          const dy = Math.cos((tick + idx * 60) * 0.07) * 12;
          const bx = cam.x + dx;
          const by = cam.y + dy;
          return (
            <button
              key={cam.id}
              type="button"
              className={`pv-cam ${isFocus ? 'is-focus' : ''}`}
              onClick={() => setActiveCam(idx)}
              aria-label={`Inspect ${cam.id} ${cam.zone}`}
            >
              <div className="pv-cam__scan" aria-hidden="true" />
              <svg viewBox="0 0 100 68" className="pv-cam__svg" aria-hidden="true">
                <line x1="0" y1="34" x2="100" y2="34" stroke="rgba(242,239,233,0.08)" />
                <line x1="50" y1="0" x2="50" y2="68" stroke="rgba(242,239,233,0.08)" />
                <path
                  d={`M ${cam.x - 16} ${cam.y + 8} Q ${cam.x} ${cam.y - 10} ${bx} ${by}`}
                  fill="none"
                  stroke={isFocus ? '#F04400' : 'rgba(208,240,48,0.45)'}
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <rect
                  x={bx - 8}
                  y={by - 10}
                  width="16"
                  height="20"
                  fill="rgba(240,68,0,0.12)"
                  stroke={isFocus ? '#F04400' : '#D0F030'}
                  strokeWidth={isFocus ? 1.4 : 1}
                />
                <circle cx={bx} cy={by} r="1.8" fill={isFocus ? '#FFD91A' : '#D0F030'} />
              </svg>
              <div className="pv-cam__meta mono-label">
                <span>{cam.id}</span>
                <span>{cam.zone}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="pv-surv__risk">
        <div className="pv-surv__risk-top mono-label">
          <span>{currentCam.id} DYNAMIC RISK INDEX</span>
          <span style={{ color: riskColor }}>{dynamicRisk}/100</span>
        </div>
        <div className="pv-surv__meter">
          <div
            className="pv-surv__meter-fill"
            style={{ width: `${dynamicRisk}%`, background: riskColor }}
          />
        </div>
      </div>
    </div>
  );
};

/* 2. AWS Winter Hacks — Comfort Boat 3D Seating Planner Visual */
const AwsWeddingVisual: React.FC = () => {
  const [activeTable, setActiveTable] = useState(0);
  const tables = [
    { id: 'T-01', name: 'FAMILY WING', guests: 10, x: 26, y: 38, note: 'Front stage sightline with priority seating.' },
    { id: 'T-02', name: 'ROYAL TABLE', guests: 8, x: 50, y: 24, note: 'Centerpiece anchor synced with GSAP camera focus.' },
    { id: 'T-03', name: 'FRIENDS DECK', guests: 10, x: 74, y: 38, note: 'High-energy cluster near dance floor perimeter.' },
    { id: 'T-04', name: 'LOUNGE BAY', guests: 6, x: 38, y: 68, note: 'Relaxed seating zone modeled in React Three Fiber.' },
    { id: 'T-05', name: 'VIP PAVILION', guests: 8, x: 62, y: 68, note: 'Ambient lighting accents & postprocessing glow.' },
  ];
  const current = tables[activeTable];

  return (
    <div className="pv-shell pv-boat">
      <div className="pv-bar mono-label">
        <span className="pv-live-dot" style={{ background: '#FFD91A' }} />
        <span>COMFORT BOAT · 3D FLOOR PLAN</span>
        <span style={{ color: '#FFD91A' }}>R3F + GSAP</span>
      </div>

      <div className="pv-boat__stage" role="group" aria-label="Interactive seating layout">
        <div className="pv-boat__grid" aria-hidden="true" />
        <div className="pv-boat__aisle mono-label" aria-hidden="true">STAGE</div>
        {tables.map((tbl, idx) => {
          const isActive = idx === activeTable;
          return (
            <button
              key={tbl.id}
              type="button"
              className={`pv-boat__table ${isActive ? 'is-active' : ''}`}
              style={{ left: `${tbl.x}%`, top: `${tbl.y}%` }}
              onClick={() => setActiveTable(idx)}
              aria-label={`Inspect ${tbl.id} ${tbl.name}`}
            >
              <span className="mono-label pv-boat__tid">{tbl.id}</span>
              <span className="pv-boat__seats">{tbl.guests}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={current.id}
        className="pv-aws__detail"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="pv-boat__detail-top mono-label">
          <span style={{ color: '#FFD91A' }}>{current.id} · {current.name}</span>
          <span>{current.guests} SEATS</span>
        </div>
        <p>{current.note}</p>
      </motion.div>
    </div>
  );
};

/* 3. Hacktoberfest — Team-4pi (Hostlur) Dual Verification Flow */
const HacktoberfestVisual: React.FC = () => {
  const [step, setStep] = useState(0);
  const steps = [
    {
      id: '01',
      label: 'REPORT',
      badge: 'GEMMA 4 VISION',
      detail: 'Student uploads issue photo & description; Gemma 4 triages category and urgency.',
    },
    {
      id: '02',
      label: 'ASSIGN',
      badge: 'FALLBACK SAFE',
      detail: 'Deterministic heuristics keep tickets flowing even when AI calls time out.',
    },
    {
      id: '03',
      label: 'FIX',
      badge: 'WARDEN ACTION',
      detail: 'Warden completes repair and flips status to Pending Student Confirmation.',
    },
    {
      id: '04',
      label: 'VERIFY',
      badge: 'DUAL SIGN-OFF',
      detail: 'Student confirms with rating or reopens ticket until truly resolved.',
    },
  ];
  const current = steps[step];

  return (
    <div className="pv-shell pv-hack">
      <div className="pv-bar mono-label">
        <span className="pv-live-dot" style={{ background: '#D0F030' }} />
        <span>TEAM-4PI · HOSTLUR</span>
        <span style={{ color: '#D0F030' }}>MID-EVAL PASSED</span>
      </div>

      <div className="pv-aws__nodes">
        {steps.map((s, idx) => {
          const isActive = step === idx;
          return (
            <button
              key={s.id}
              type="button"
              className={`pv-aws__node pv-hack__node ${isActive ? 'is-active' : ''}`}
              onClick={() => setStep(idx)}
            >
              <span className="mono-label pv-aws__id">{s.id} · {s.badge}</span>
              <span className="pv-aws__label">{s.label}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={current.id}
        className="pv-aws__detail"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <span className="mono-label" style={{ color: '#D0F030' }}>
          STEP {current.id} · {current.badge}
        </span>
        <p>{current.detail}</p>
      </motion.div>
    </div>
  );
};

/* 4. Groq Playground — Interactive Shot Classifier Preview */
const GroqVisual: React.FC = () => {
  const [mode, setMode] = useState<'zero' | 'one' | 'fused'>('fused');
  const modes = {
    zero: {
      badge: '0-SHOT',
      confidence: 92,
      exemplars: 0,
      model: 'llama-3.1-8b-instant',
      prompt: 'Classify the sentiment of: "Ultra-fast LPU inference!"',
      note: 'Direct prompt with zero examples — relies on parametric knowledge.',
    },
    one: {
      badge: '1-SHOT',
      confidence: 95,
      exemplars: 1,
      model: 'llama-3.3-70b-versatile',
      prompt: 'Input: "Crashes often" -> Negative\nInput: "Shipped cleanly" -> ?',
      note: 'Single reference demonstration steers output format and tone.',
    },
    fused: {
      badge: 'FUSED-SHOT',
      confidence: 98,
      exemplars: 3,
      model: 'deepseek-r1-distill-llama-70b',
      prompt: 'Ex 1..3 + CoT rules -> Analyze context & output JSON verdict.',
      note: 'Fuses multi-shot examples with structured reasoning rules.',
    },
  };
  const current = modes[mode];

  return (
    <div className="pv-shell pv-groq">
      <div className="pv-bar mono-label">
        <span className="pv-live-dot" style={{ background: '#F04400' }} />
        <span>GROQ LPU CLASSIFIER</span>
        <span style={{ color: '#F04400' }}>{current.confidence}% CONF</span>
      </div>

      <div className="pv-groq__body">
        <div className="pv-groq__tabs" role="tablist" aria-label="Prompt shot modes">
          {(['zero', 'one', 'fused'] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={mode === k}
              className={`pv-mini-btn mono-label ${mode === k ? 'is-hot' : ''}`}
              onClick={() => setMode(k)}
            >
              {modes[k].badge}
            </button>
          ))}
        </div>

        <pre className="pv-groq__code">
          <code>{current.prompt}</code>
        </pre>

        <div className="pv-groq__meta mono-label">
          <span>MODEL: {current.model}</span>
          <span>EX: {current.exemplars}</span>
        </div>
      </div>

      <div className="pv-aws__detail">
        <span className="mono-label" style={{ color: '#F04400' }}>
          VERDICT · {current.badge}
        </span>
        <p>{current.note}</p>
      </div>
    </div>
  );
};

/* 5. Tokenizer — Tokyo Token Lab Interactive Mini Studio */
const TokenizerVisual: React.FC = () => {
  const [text, setText] = useState('Words break, tokens remain.');
  const [mode, setMode] = useState<'bpe' | 'word' | 'char'>('bpe');

  const tokens = useMemo(() => {
    const clean = text || '';
    if (!clean) return [];
    if (mode === 'char') return Array.from(clean).slice(0, 28);
    if (mode === 'word') return clean.split(/(\s+|[.,!?;:])/).filter(Boolean);
    // Lightweight BPE-like subword split preview
    const raw = clean.split(/(\s+|[.,!?;:])/).filter(Boolean);
    const out: string[] = [];
    for (const part of raw) {
      if (/^\s+$/.test(part)) continue;
      if (part.length > 5 && /^[a-zA-Z]+$/.test(part)) {
        out.push(part.slice(0, Math.ceil(part.length * 0.55)));
        out.push(part.slice(Math.ceil(part.length * 0.55)));
      } else {
        out.push(part);
      }
    }
    return out;
  }, [text, mode]);

  const colors = ['#F04400', '#FFD91A', '#D0F030', '#F2EFE9'];
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="pv-shell pv-tok">
      <div className="pv-bar mono-label">
        <span className="pv-live-dot" style={{ background: '#F2EFE9' }} />
        <span>TOKYO TOKEN LAB · STUDIO</span>
        <span>{tokens.length} TOKENS</span>
      </div>

      <div className="pv-tok__body">
        <div className="pv-groq__tabs" role="group" aria-label="Tokenizer paradigm">
          {(['bpe', 'word', 'char'] as const).map((k) => (
            <button
              key={k}
              type="button"
              className={`pv-mini-btn mono-label ${mode === k ? 'is-ink' : ''}`}
              onClick={() => setMode(k)}
            >
              {k.toUpperCase()}
            </button>
          ))}
        </div>

        <input
          type="text"
          className="pv-tok__input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type to tokenize..."
          aria-label="Sample text to tokenize"
          maxLength={60}
        />

        <div className="pv-tok__pills" aria-live="polite">
          {tokens.map((tok, i) => {
            const color = colors[i % colors.length];
            return (
              <span
                key={`${tok}-${i}`}
                className="pv-tok__pill mono-label"
                style={{ borderColor: color, color }}
              >
                {tok === ' ' ? '␣' : tok}
              </span>
            );
          })}
        </div>
      </div>

      <div className="pv-tok__stats mono-label">
        <span>CHARS {text.length}</span>
        <span>WORDS {wordCount}</span>
        <span>TOKENS {tokens.length}</span>
      </div>
    </div>
  );
};

export const ProjectVisual: React.FC<{ kind: ProjectItem['kind'] }> = ({ kind }) => {
  switch (kind) {
    case 'surveillance':
      return <SurveillanceVisual />;
    case 'aws-wedding':
      return <AwsWeddingVisual />;
    case 'hacktoberfest':
      return <HacktoberfestVisual />;
    case 'groq':
      return <GroqVisual />;
    case 'tokenizer':
      return <TokenizerVisual />;
  }
};
