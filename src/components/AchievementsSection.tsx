import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import './AchievementsSection.css';

export const AchievementsSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      id="achievements"
      className="achievements"
      aria-label="Achievements and experience"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker mono-label">
              <span className="section-kicker__dot" aria-hidden="true" />
              <span>05 / ACHIEVEMENTS &amp; EXPERIENCE</span>
            </div>
            <h2 className="section-title">
              HONORS &amp; <em className="serif-accent">milestones</em>
            </h2>
          </div>

          <p className="section-meta">
            Early wins, hackathons, open-source participation, leadership, and
            community collaboration — no fabricated dates or unverified proof links.
          </p>
        </div>

        <ul className="awards-list">
          {ACHIEVEMENTS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <li
                key={item.index}
                className={`award-row ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="award-trigger"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                >
                  <span
                    className="award-index mono-label"
                    style={{ color: isOpen ? item.accent : undefined }}
                  >
                    {item.index}
                  </span>

                  <span className="award-cat mono-label">{item.category}</span>

                  <span className="award-title">{item.title}</span>

                  {item.highlight && (
                    <span
                      className="award-badge mono-label"
                      style={{
                        borderColor: isOpen ? item.accent : undefined,
                        color: isOpen ? item.accent : undefined,
                      }}
                    >
                      {item.highlight}
                    </span>
                  )}

                  <span className="award-toggle" aria-hidden="true">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                      className="award-panel-wrap"
                    >
                      <div className="award-panel">
                        <div className="award-panel__copy">
                          <p className="award-summary">{item.summary}</p>
                          <p className="award-detail">{item.detail}</p>
                        </div>

                        {item.linkUrl && (
                          <a
                            href={item.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-brutal"
                          >
                            <span>{item.linkLabel || 'VIEW'}</span>
                            <ArrowUpRight size={13} />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
