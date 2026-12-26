import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  MARQUEE_TAGS,
  SKILLS,
  SKILL_CATEGORIES,
  type SkillCategoryKey,
  type SkillItem,
} from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './SkillsSection.css';

gsap.registerPlugin(ScrollTrigger);

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTitleRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<'all' | SkillCategoryKey>('all');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS[0]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Video 00:24–00:27: giant wordmark softly blurs/scales as cards ride over it
      if (bgTitleRef.current) {
        gsap.fromTo(
          bgTitleRef.current,
          { opacity: 0.96, scale: 1, filter: 'blur(0px)' },
          {
            opacity: 0.22,
            scale: 0.92,
            filter: 'blur(10px)',
            ease: 'none',
            scrollTrigger: {
              trigger: '.skills-stage',
              start: 'top 62%',
              end: 'top 10%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.skill-col', {
        y: 52,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.skills-columns',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.key === activeCategory);

  const selectedCategoryMeta = SKILL_CATEGORIES.find(
    (c) => c.key === selectedSkill.category
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="skills"
      aria-label="Skills and technologies"
    >
      {/* Tilted Sticker Marquee Band (Reference Video 00:14–00:16) */}
      <div className="skills-marquee-wrap" aria-hidden="true">
        <div className="skills-marquee">
          <div className="skills-marquee__track">
            {[...MARQUEE_TAGS, ...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, idx) => (
              <span
                key={`${tag.label}-${idx}`}
                className="marquee-sticker"
                style={{
                  backgroundColor: tag.bg,
                  color: tag.color,
                  transform: `rotate(${idx % 2 === 0 ? -2.2 : 1.8}deg)`,
                }}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="container skills-stage">
        <div className="skills-topbar">
          <div className="about-kicker mono-label">
            <span className="skills-kicker-dot" aria-hidden="true" />
            <span>03 / SKILLS &amp; TECHNOLOGIES</span>
          </div>

          <div className="skills-filters" role="tablist" aria-label="Filter skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`skills-filter mono-label ${activeCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              ALL
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.key}
                className={`skills-filter mono-label ${
                  activeCategory === cat.key ? 'is-active' : ''
                }`}
                onClick={() => setActiveCategory(cat.key)}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Giant Layered Display Title (blurs subtly behind cards on scroll) */}
        <div ref={bgTitleRef} className="skills-bg-title" aria-hidden="true">
          <span>TOOLKIT</span>
        </div>

        {/* 4-Column Brutalist Editorial Grid */}
        <div
          className={`skills-columns ${
            visibleCategories.length === 1 ? 'is-single' : ''
          }`}
        >
          {visibleCategories.map((cat) => {
            const items = SKILLS.filter((s) => s.category === cat.key);
            return (
              <article key={cat.key} className="skill-col">
                <div className="skill-col__rule" style={{ backgroundColor: cat.accent }} />
                <div className="skill-col__head">
                  <span className="mono-label skill-col__num">{cat.index}</span>
                  <h3 className="skill-col__title">{cat.title}</h3>
                  <p className="skill-col__summary">{cat.summary}</p>
                </div>

                <ul className="skill-list">
                  {items.map((item) => {
                    const isSelected = selectedSkill.name === item.name;
                    return (
                      <li key={item.name}>
                        <button
                          type="button"
                          className={`skill-item ${isSelected ? 'is-selected' : ''}`}
                          onMouseEnter={() => setSelectedSkill(item)}
                          onFocus={() => setSelectedSkill(item)}
                          onClick={() => setSelectedSkill(item)}
                        >
                          <span className="skill-item__code mono-label">
                            {item.code}
                          </span>
                          <span className="skill-item__name">{item.name}</span>
                          <span
                            className="skill-item__indicator"
                            style={{
                              backgroundColor: isSelected ? cat.accent : undefined,
                            }}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Interactive Specimen Inspector (No Fake Percentages!) */}
        <div className="skill-specimen">
          <div className="skill-specimen__info">
            <span className="mono-label skill-specimen__meta">
              SPECIMEN {selectedSkill.code} ·{' '}
              {selectedCategoryMeta?.title ?? 'SKILL'}
            </span>
            <h4 className="skill-specimen__title">{selectedSkill.name}</h4>
            <p className="skill-specimen__note">{selectedSkill.note}</p>
            <span className="mono-label skill-specimen__honest">
              NO ARBITRARY PERCENTAGES — FOCUSED ON REAL PRACTICE &amp; BUILDING
            </span>
          </div>

          <div className="skill-specimen__visual" aria-hidden="true">
            <SpecimenGeometry
              kind={selectedSkill.geometry}
              accent={selectedCategoryMeta?.accent || '#F04400'}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const SpecimenGeometry: React.FC<{
  kind: SkillItem['geometry'];
  accent: string;
}> = ({ kind, accent }) => {
  const strokeAccent = accent === '#F2EFE9' ? '#0A0A0A' : accent;

  if (kind === 'rings') {
    return (
      <svg viewBox="0 0 180 120" className="specimen-svg">
        {[20, 34, 48].map((r, i) => (
          <circle
            key={r}
            cx="90"
            cy="60"
            r={r}
            fill="none"
            stroke={i === 1 ? strokeAccent : 'currentColor'}
            strokeWidth={i === 1 ? 2 : 1}
            strokeDasharray={i === 2 ? '4 6' : undefined}
            opacity={i === 0 ? 0.9 : 0.45}
          />
        ))}
        <circle cx="90" cy="60" r="4" fill={strokeAccent} />
      </svg>
    );
  }

  if (kind === 'grid') {
    return (
      <svg viewBox="0 0 180 120" className="specimen-svg">
        {[0, 1, 2, 3, 4].map((x) => (
          <line
            key={`vx-${x}`}
            x1={30 + x * 30}
            y1="14"
            x2={30 + x * 30}
            y2="106"
            stroke="currentColor"
            strokeWidth="0.8"
            opacity="0.28"
          />
        ))}
        {[0, 1, 2, 3].map((y) => (
          <line
            key={`hy-${y}`}
            x1="20"
            y1={20 + y * 26}
            x2="160"
            y2={20 + y * 26}
            stroke="currentColor"
            strokeWidth="0.8"
            opacity="0.28"
          />
        ))}
        <rect x="60" y="46" width="30" height="26" fill={strokeAccent} opacity="0.9" />
        <rect x="90" y="20" width="30" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }

  if (kind === 'terminal') {
    return (
      <svg viewBox="0 0 180 120" className="specimen-svg">
        <rect
          x="18"
          y="16"
          width="144"
          height="88"
          rx="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.45"
        />
        <line x1="18" y1="34" x2="162" y2="34" stroke="currentColor" opacity="0.25" />
        <circle cx="30" cy="25" r="2.5" fill={strokeAccent} />
        <circle cx="40" cy="25" r="2.5" fill="currentColor" opacity="0.35" />
        <path
          d="M34 54 L46 62 L34 70"
          fill="none"
          stroke={strokeAccent}
          strokeWidth="2.2"
        />
        <line x1="56" y1="62" x2="108" y2="62" stroke="currentColor" strokeWidth="2" opacity="0.7" />
        <rect x="114" y="54" width="8" height="16" fill={strokeAccent} className="specimen-blink" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 120" className="specimen-svg">
      <line x1="90" y1="10" x2="90" y2="110" stroke="currentColor" opacity="0.2" />
      <line x1="30" y1="60" x2="150" y2="60" stroke="currentColor" opacity="0.2" />
      <circle cx="90" cy="60" r="42" fill="none" stroke="currentColor" opacity="0.35" />
      <circle cx="90" cy="60" r="24" fill="none" stroke="currentColor" opacity="0.25" strokeDasharray="3 4" />
      <path d="M90 60 L124 34" stroke={strokeAccent} strokeWidth="2.2" />
      <circle cx="124" cy="34" r="4.5" fill={strokeAccent} />
      <circle cx="66" cy="76" r="3" fill="currentColor" />
    </svg>
  );
};
