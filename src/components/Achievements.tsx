import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import './Achievements.css';

export const Achievements: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<string>('01');

  return (
    <section id="achievements" className="achievements">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker mono-label">
              <span className="section-kicker__dot" style={{ background: '#FFD91A' }} />
              <span>05 / MILESTONES &amp; EXPERIENCE</span>
            </div>
            <h2 className="section-title">
              AWARDS <span className="serif-accent ach-serif">&amp;</span> IMPACT
            </h2>
          </div>

          <p className="section-meta">
            Early wins, hackathons, leadership moments, and communities—presented strictly with
            verified facts.
          </p>
        </div>

        {/* Highlight Banner for Verified Figure */}
        <div className="ach-banner">
          <div className="ach-banner__num display-huge">30–35</div>
          <div className="ach-banner__copy">
            <span className="mono-label ach-banner__kicker">
              ORIENTATION WEEK · BUILDATHON WINNER
            </span>
            <p className="ach-banner__text">
              Won during orientation week at Newton School of Technology, competing against
              approximately 30–35 teams.
            </p>
          </div>
          <div className="ach-banner__badge mono-label">WINNER</div>
        </div>

        {/* Editorial Ledger */}
        <div className="ach-ledger">
          {ACHIEVEMENTS.map((item) => {
            const isOpen = openIndex === item.index;
            return (
              <div
                key={item.index}
                className={`ach-row ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="ach-row__trigger"
                  onClick={() => setOpenIndex(isOpen ? '' : item.index)}
                  aria-expanded={isOpen}
                  data-cursor={isOpen ? 'CLOSE' : 'READ'}
                  data-cursor-variant="accent"
                >
                  <span className="mono-label ach-row__idx" style={{ color: item.accent }}>
                    {item.index}
                  </span>

                  <span className="ach-row__main">
                    <span className="ach-row__title display-huge">{item.title}</span>
                    <span className="ach-row__summary">{item.summary}</span>
                  </span>

                  <span className="ach-row__right">
                    <span className="mono-label ach-row__cat">{item.category}</span>
                    {item.highlight && (
                      <span
                        className="mono-label ach-row__pill"
                        style={{ borderColor: item.accent, color: item.accent }}
                      >
                        {item.highlight}
                      </span>
                    )}
                    <span className="ach-row__icon" aria-hidden="true">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                      className="ach-row__panel-wrap"
                    >
                      <div className="ach-row__panel">
                        <span
                          className="ach-row__rule"
                          style={{ background: item.accent }}
                          aria-hidden="true"
                        />
                        <div className="ach-row__panel-body">
                          <p>{item.detail}</p>
                          {item.linkUrl && (
                            <a
                              href={item.linkUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ach-row__link mono-label"
                              style={{ color: item.accent, borderColor: item.accent }}
                            >
                              <span>{item.linkLabel ?? 'VIEW LINK'}</span>
                              <ArrowUpRight size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
