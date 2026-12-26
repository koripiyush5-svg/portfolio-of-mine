import React from 'react';
import { BEYOND_CODE, type BeyondCodeItem } from '../data/portfolio';
import './BeyondCodeSection.css';

export const BeyondCodeSection: React.FC = () => {
  return (
    <section
      id="beyond"
      className="beyond"
      aria-label="Beyond code — personality and interests"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker mono-label">
              <span
                className="section-kicker__dot"
                style={{ backgroundColor: 'var(--accent-yellow)' }}
                aria-hidden="true"
              />
              <span>06 / BEYOND CODE</span>
            </div>
            <h2 className="section-title">
              OUTSIDE THE <em className="serif-accent">terminal</em>
            </h2>
          </div>

          <p className="section-meta">
            Code is only part of the lens. Play, design, experimentation, and
            people shape how I think about software.
          </p>
        </div>

        <div className="beyond-grid">
          {BEYOND_CODE.map((item) => (
            <article key={item.index} className="beyond-card">
              <div className="beyond-card__top">
                <span
                  className="mono-label beyond-card__idx"
                  style={{ color: item.accent }}
                >
                  {item.index}
                </span>
                <div
                  className="beyond-card__motif"
                  style={{ color: item.accent }}
                  aria-hidden="true"
                >
                  <BeyondMotif motif={item.motif} />
                </div>
              </div>

              <div className="beyond-card__body">
                <h3 className="beyond-card__title">{item.title}</h3>
                <p className="beyond-card__tagline mono-label">{item.tagline}</p>
                <p className="beyond-card__story">{item.story}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const BeyondMotif: React.FC<{ motif: BeyondCodeItem['motif'] }> = ({ motif }) => {
  switch (motif) {
    case 'controller':
      return (
        <svg viewBox="0 0 64 40" className="motif-svg">
          <rect x="6" y="10" width="52" height="22" rx="11" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M20 17 V25 M16 21 H24" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="42" cy="19" r="2" fill="currentColor" />
          <circle cx="47" cy="23" r="2" fill="#F2EFE9" />
        </svg>
      );
    case 'spark':
      return (
        <svg viewBox="0 0 64 40" className="motif-svg">
          <path d="M32 4 L35 17 L48 20 L35 23 L32 36 L29 23 L16 20 L29 17 Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="32" cy="20" r="3" fill="#F2EFE9" />
        </svg>
      );
    case 'wrench':
      return (
        <svg viewBox="0 0 64 40" className="motif-svg">
          <rect x="10" y="12" width="18" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <rect x="34" y="8" width="20" height="10" fill="none" stroke="#F2EFE9" strokeWidth="1.4" />
          <line x1="28" y1="20" x2="54" y2="28" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 64 40" className="motif-svg">
          <polygon points="32,6 54,34 10,34" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <line x1="32" y1="6" x2="32" y2="34" stroke="#F2EFE9" strokeWidth="1" opacity="0.55" />
          <circle cx="32" cy="25" r="3.5" fill="currentColor" />
        </svg>
      );
    case 'nodes':
      return (
        <svg viewBox="0 0 64 40" className="motif-svg">
          <line x1="14" y1="28" x2="32" y2="10" stroke="#F2EFE9" strokeWidth="1.2" opacity="0.5" />
          <line x1="32" y1="10" x2="50" y2="26" stroke="#F2EFE9" strokeWidth="1.2" opacity="0.5" />
          <line x1="14" y1="28" x2="50" y2="26" stroke="#F2EFE9" strokeWidth="1.2" opacity="0.5" />
          <circle cx="14" cy="28" r="4" fill="currentColor" />
          <circle cx="32" cy="10" r="4" fill="#F2EFE9" />
          <circle cx="50" cy="26" r="4" fill="currentColor" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 64 40" className="motif-svg">
          <circle cx="32" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="32,8 37,20 32,32 27,20" fill="none" stroke="#F2EFE9" strokeWidth="1.3" />
          <circle cx="32" cy="20" r="2.2" fill="currentColor" />
        </svg>
      );
  }
};
