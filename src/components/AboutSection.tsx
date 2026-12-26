import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ABOUT_PARAGRAPHS,
  IDENTITY,
  TIMELINE_CHAPTERS,
} from '../data/portfolio';
import archImg from '../assets/editorial-arch.jpg';
import opticsImg from '../assets/editorial-optics.jpg';
import studioImg from '../assets/contact-studio.jpg';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = useReducedMotion();

  const activeChapter = TIMELINE_CHAPTERS[activeIdx];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.manifesto-line', {
        yPercent: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.about-manifesto',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.about-para', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-grid',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about"
      aria-label="About Piyush Kori"
    >
      {/* Part 1: Brutalist Paper Manifesto with Inline Editorial Thumbnails (Video 00:20–00:22) */}
      <div className="about-manifesto">
        <div className="container">
          <div className="about-kicker mono-label">
            <span className="about-kicker__dot" aria-hidden="true" />
            <span>02 / ABOUT ME — MY JOURNEY</span>
          </div>

          <h2 className="manifesto-text">
            <span className="manifesto-line">
              I&apos;M A FIRST-YEAR
              <span className="manifesto-thumb" aria-hidden="true">
                <img src={archImg} alt="" />
              </span>
            </span>
            <span className="manifesto-line">
              COMPUTER SCIENCE{' '}
              <em className="serif-accent">student</em>
            </span>
            <span className="manifesto-line">
              TURNING{' '}
              <span className="manifesto-thumb manifesto-thumb--wide" aria-hidden="true">
                <img src={opticsImg} alt="" />
              </span>{' '}
              CURIOSITY
            </span>
            <span className="manifesto-line">
              INTO REAL{' '}
              <span className="manifesto-thumb" aria-hidden="true">
                <img src={studioImg} alt="" />
              </span>{' '}
              <span className="manifesto-accent">SOFTWARE</span>
            </span>
          </h2>
        </div>
      </div>

      {/* Part 2: Editorial Narrative + Interactive Journey Timeline */}
      <div className="about-body">
        <div className="container">
          <div className="about-grid">
            <div className="about-story">
              <p className="mono-label about-label">
                {IDENTITY.college.toUpperCase()} · {IDENTITY.stage.toUpperCase()}
              </p>
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx} className="about-para">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about-timeline">
              <div className="timeline-header">
                <span className="mono-label">INTERACTIVE TIMELINE</span>
                <span className="mono-label timeline-counter">
                  {String(activeIdx + 1).padStart(2, '0')} /{' '}
                  {String(TIMELINE_CHAPTERS.length).padStart(2, '0')}
                </span>
              </div>

              <div className="timeline-tabs" role="tablist" aria-label="Journey chapters">
                {TIMELINE_CHAPTERS.map((chapter, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`timeline-tab timeline-tab--${chapter.accent} ${
                        isActive ? 'is-active' : ''
                      }`}
                      onClick={() => setActiveIdx(idx)}
                    >
                      <span className="mono-label timeline-tab__phase">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="timeline-tab__title">{chapter.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="timeline-panel" role="tabpanel">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChapter.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span
                      className={`mono-label timeline-panel__label timeline-panel__label--${activeChapter.accent}`}
                    >
                      {activeChapter.phase} — {activeChapter.label}
                    </span>
                    <h3 className="timeline-panel__title">{activeChapter.title}</h3>
                    <p className="timeline-panel__body">{activeChapter.body}</p>
                  </motion.div>
                </AnimatePresence>

                <div className="timeline-progress" aria-hidden="true">
                  <div
                    className="timeline-progress__bar"
                    style={{
                      width: `${((activeIdx + 1) / TIMELINE_CHAPTERS.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
