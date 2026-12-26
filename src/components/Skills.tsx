import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategoryKey,
  type SkillItem,
} from '../data/portfolio';
import './Skills.css';

const SpecimenGraphic: React.FC<{ geometry: SkillItem['geometry']; accent: string }> = ({
  geometry,
  accent,
}) => {
  if (geometry === 'rings') {
    return (
      <svg viewBox="0 0 260 220" className="specimen-svg" aria-hidden="true">
        {[24, 48, 72, 96].map((r, i) => (
          <circle
            key={r}
            cx="130"
            cy="110"
            r={r}
            fill="none"
            stroke={i === 2 ? accent : 'rgba(242,239,233,0.22)'}
            strokeWidth={i === 2 ? 2 : 1}
            strokeDasharray={i % 2 === 0 ? '4 6' : undefined}
            className="spec-spin"
            style={{ animationDuration: `${18 + i * 7}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}
          />
        ))}
        <circle cx="130" cy="110" r="6" fill={accent} />
        <line x1="20" y1="110" x2="240" y2="110" stroke="rgba(242,239,233,0.12)" strokeWidth="1" />
        <line x1="130" y1="12" x2="130" y2="208" stroke="rgba(242,239,233,0.12)" strokeWidth="1" />
      </svg>
    );
  }

  if (geometry === 'grid') {
    return (
      <svg viewBox="0 0 260 220" className="specimen-svg" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 7 }).map((__, c) => {
            const active = (r + c) % 4 === 0 || (r === 2 && c >= 2 && c <= 4);
            return (
              <rect
                key={`${r}-${c}`}
                x={26 + c * 31}
                y={22 + r * 30}
                width="22"
                height="22"
                fill={active ? accent : 'transparent'}
                fillOpacity={active ? 0.85 : 0}
                stroke={active ? accent : 'rgba(242,239,233,0.2)'}
                strokeWidth="1"
              />
            );
          })
        )}
      </svg>
    );
  }

  if (geometry === 'terminal') {
    return (
      <svg viewBox="0 0 260 220" className="specimen-svg" aria-hidden="true">
        <rect
          x="18"
          y="26"
          width="224"
          height="168"
          fill="rgba(242,239,233,0.03)"
          stroke="rgba(242,239,233,0.28)"
          strokeWidth="1"
        />
        <line x1="18" y1="54" x2="242" y2="54" stroke="rgba(242,239,233,0.2)" />
        <circle cx="34" cy="40" r="3.5" fill={accent} />
        <circle cx="48" cy="40" r="3.5" fill="rgba(242,239,233,0.28)" />
        <circle cx="62" cy="40" r="3.5" fill="rgba(242,239,233,0.28)" />
        <text x="34" y="86" fill={accent} fontFamily="JetBrains Mono" fontSize="11">
          $ git status
        </text>
        <text x="34" y="110" fill="rgba(242,239,233,0.65)" fontFamily="JetBrains Mono" fontSize="10">
          branch: main
        </text>
        <text x="34" y="132" fill="rgba(242,239,233,0.65)" fontFamily="JetBrains Mono" fontSize="10">
          env: linux-shell
        </text>
        <rect x="34" y="152" width="12" height="16" fill={accent} className="spec-blink" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 220" className="specimen-svg" aria-hidden="true">
      <circle cx="130" cy="110" r="82" fill="none" stroke="rgba(242,239,233,0.2)" />
      <circle cx="130" cy="110" r="52" fill="none" stroke="rgba(242,239,233,0.16)" />
      <rect x="92" y="76" width="54" height="62" fill="none" stroke={accent} strokeWidth="2" />
      <rect x="148" y="94" width="44" height="44" fill="none" stroke="#FFD91A" strokeWidth="1.4" strokeDasharray="4 4" />
      <circle cx="119" cy="107" r="4" fill={accent} />
      <circle cx="170" cy="116" r="3.5" fill="#FFD91A" />
      <line x1="119" y1="107" x2="170" y2="116" stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
      <line x1="130" y1="28" x2="130" y2="192" stroke="rgba(242,239,233,0.14)" />
      <line x1="48" y1="110" x2="212" y2="110" stroke="rgba(242,239,233,0.14)" />
    </svg>
  );
};

export const Skills: React.FC = () => {
  const [filter, setFilter] = useState<'all' | SkillCategoryKey>('all');
  const [activeSkill, setActiveSkill] = useState<SkillItem>(SKILLS[0]);

  const visibleCategories =
    filter === 'all' ? SKILL_CATEGORIES : SKILL_CATEGORIES.filter((c) => c.key === filter);

  const activeCategoryMeta =
    SKILL_CATEGORIES.find((c) => c.key === activeSkill.category) || SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker mono-label">
              <span className="section-kicker__dot" style={{ background: '#D0F030' }} />
              <span>03 / ARSENAL &amp; TOOLKIT</span>
            </div>
            <h2 className="section-title">
              SKILLS <span className="serif-accent skills-serif">&amp;</span> TECH
            </h2>
          </div>

          <p className="section-meta">
            No arbitrary percentages or progress bars—just the core tools, fundamentals, and
            domains I actively work with and explore.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="skills-filters" role="tablist" aria-label="Filter skills by category">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            className={`skills-filter ${filter === 'all' ? 'is-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            {filter === 'all' && (
              <motion.span
                layoutId="skill-filter-bg"
                className="skills-filter__bg"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="mono-label">ALL ({SKILLS.length})</span>
          </button>

          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={filter === cat.key}
              className={`skills-filter ${filter === cat.key ? 'is-active' : ''}`}
              onClick={() => {
                setFilter(cat.key);
                const firstInCat = SKILLS.find((s) => s.category === cat.key);
                if (firstInCat) setActiveSkill(firstInCat);
              }}
            >
              {filter === cat.key && (
                <motion.span
                  layoutId="skill-filter-bg"
                  className="skills-filter__bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="mono-label">{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Main Interactive Layout: Rows + Sticky Specimen */}
        <div className="skills-layout">
          <div className="skills-groups">
            {visibleCategories.map((cat) => {
              const items = SKILLS.filter((s) => s.category === cat.key);
              return (
                <div className="skill-group" key={cat.key}>
                  <div className="skill-group__head">
                    <span className="mono-label skill-group__idx" style={{ color: cat.accent }}>
                      {cat.index}
                    </span>
                    <h3 className="skill-group__title">{cat.title}</h3>
                    <span className="skill-group__summary">{cat.summary}</span>
                  </div>

                  <ul className="skill-list">
                    {items.map((skill) => {
                      const isSelected = activeSkill.name === skill.name;
                      return (
                        <li key={skill.name}>
                          <button
                            type="button"
                            className={`skill-row ${isSelected ? 'is-active' : ''}`}
                            onMouseEnter={() => setActiveSkill(skill)}
                            onFocus={() => setActiveSkill(skill)}
                            onClick={() => setActiveSkill(skill)}
                            data-cursor="INSPECT"
                            data-cursor-variant="accent"
                          >
                            <span
                              className="skill-row__bar"
                              style={{ background: cat.accent }}
                              aria-hidden="true"
                            />
                            <span className="mono-label skill-row__code">{skill.code}</span>
                            <span className="skill-row__name">{skill.name}</span>
                            <span className="mono-label skill-row__cat" style={{ color: cat.accent }}>
                              {isSelected ? 'ACTIVE' : 'EXPLORE'}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Sticky Specimen Inspector */}
          <aside className="skill-specimen" aria-live="polite" aria-label="Selected skill inspector">
            <div className="skill-specimen__top mono-label">
              <span>SPECIMEN VIEWPORT</span>
              <span style={{ color: activeCategoryMeta.accent }}>{activeSkill.code}</span>
            </div>

            <div className="skill-specimen__stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.name}
                  className="skill-specimen__inner"
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.03, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SpecimenGraphic
                    geometry={activeSkill.geometry}
                    accent={activeCategoryMeta.accent}
                  />
                  <div className="skill-specimen__meta">
                    <span
                      className="mono-label skill-specimen__cat"
                      style={{ color: activeCategoryMeta.accent }}
                    >
                      {activeCategoryMeta.title}
                    </span>
                    <h4 className="skill-specimen__title">{activeSkill.name}</h4>
                    <p className="skill-specimen__note">{activeSkill.note}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="skill-specimen__foot mono-label">
              <span>HOVER OR CLICK ANY ROW</span>
              <span className="skill-specimen__dot" style={{ background: activeCategoryMeta.accent }} />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
