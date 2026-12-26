import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ABOUT_PARAGRAPHS, IDENTITY, TIMELINE_CHAPTERS } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './About.css';

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = useReducedMotion();
  const activeChapter = TIMELINE_CHAPTERS[activeIdx];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-stagger',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-big-word',
        { xPercent: -6 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const accentHex: Record<string, string> = {
    orange: '#F04400',
    yellow: '#FFD91A',
    lime: '#D0F030',
    ink: '#0A0A0A',
  };

  return (
    <section id="about" ref={sectionRef} className="about">
      <div className="container">
        <div className="section-header section-header--dark about-stagger">
          <div>
            <div className="section-kicker mono-label">
              <span className="section-kicker__dot" />
              <span>02 / ABOUT ME — MY JOURNEY</span>
            </div>
            <h2 className="section-title">
              STILL EARLY. <span className="serif-accent about-serif">serious</span> ABOUT IT.
            </h2>
          </div>

          <p className="section-meta section-meta--dark mono-label">
            CURIOSITY → CODE → PRODUCTS → REPEAT
          </p>
        </div>

        {/* Two-column Editorial Narrative */}
        <div className="about-grid">
          <aside className="about-facts about-stagger" aria-label="Academic snapshot">
            <div className="about-fact">
              <span className="mono-label about-fact__label">INSTITUTE</span>
              <span className="about-fact__value">{IDENTITY.college}</span>
            </div>
            <div className="about-fact">
              <span className="mono-label about-fact__label">STAGE</span>
              <span className="about-fact__value">{IDENTITY.stage}</span>
            </div>
            <div className="about-fact">
              <span className="mono-label about-fact__label">FOCUS</span>
              <span className="about-fact__value">Software, Web, Open Source &amp; CV</span>
            </div>
            <div className="about-fact">
              <span className="mono-label about-fact__label">BASE</span>
              <span className="about-fact__value">{IDENTITY.location}</span>
            </div>

            <div className="about-stamp" aria-hidden="true">
              <span className="mono-label">YEAR</span>
              <span className="about-stamp__num">01</span>
              <span className="mono-label">SEMESTER 01</span>
            </div>
          </aside>

          <div className="about-story">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className={`about-paragraph about-stagger ${idx === 0 ? 'about-paragraph--lead' : ''}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Interactive Chapter Timeline */}
        <div className="timeline about-stagger">
          <div className="timeline__head">
            <span className="mono-label">INTERACTIVE TIMELINE</span>
            <span className="mono-label timeline__counter">
              CHAPTER 0{activeIdx + 1} / 0{TIMELINE_CHAPTERS.length}
            </span>
          </div>

          <div className="timeline__tabs" role="tablist" aria-label="Journey chapters">
            {TIMELINE_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${chapter.id}`}
                  className={`timeline__tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span className="mono-label timeline__tab-phase">{chapter.phase}</span>
                  <span className="timeline__tab-title">{chapter.title}</span>
                  {isActive && (
                    <motion.span
                      layoutId="timeline-active-line"
                      className="timeline__active-line"
                      style={{ background: accentHex[chapter.accent] }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="timeline__panel-wrap">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.id}
                id={`panel-${activeChapter.id}`}
                role="tabpanel"
                className="timeline__panel"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="timeline__panel-num" style={{ color: accentHex[activeChapter.accent] }}>
                  0{activeIdx + 1}
                </div>
                <div className="timeline__panel-content">
                  <span className="mono-label timeline__panel-label">{activeChapter.label}</span>
                  <h3 className="timeline__panel-title">{activeChapter.title}</h3>
                  <p className="timeline__panel-body">{activeChapter.body}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Subtle kinetic background strip */}
      <div className="about-big-word display-huge" aria-hidden="true">
        CURIOSITY · CRAFT · DISCIPLINE · MOMENTUM
      </div>
    </section>
  );
};
