import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { IDENTITY, NAV_ITEMS } from '../data/portfolio';
import './Navigation.css';

interface NavigationProps {
  activeSection: string;
  scrollProgress: number;
  onNavigate: (sectionId: string) => void;
  onReplayIntro: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  scrollProgress,
  onNavigate,
  onReplayIntro,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="nav-shell" role="banner">
        <div className="nav-bar">
          <button
            type="button"
            className="nav-brand"
            onClick={() => handleNavClick('home')}
            aria-label="Scroll to top - Piyush Kori"
          >
            <span className="nav-brand__mark" aria-hidden="true" />
            <span className="nav-brand__text">PK®</span>
          </button>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-link__pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="nav-link__text">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-replay mono-label"
              onClick={onReplayIntro}
              title="Replay opening sequence"
            >
              INTRO
            </button>
            <button
              type="button"
              className="nav-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
              <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
            </button>
          </div>
        </div>

        <div className="nav-progress" aria-hidden="true">
          <div
            className="nav-progress__bar"
            style={{ transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})` }}
          />
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <div className="mobile-drawer__inner">
              <div className="mobile-drawer__top mono-label">
                <span>INDEX / NAVIGATION</span>
                <span>{IDENTITY.college.toUpperCase()}</span>
              </div>

              <ul className="mobile-drawer__list">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + idx * 0.045,
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <button
                      type="button"
                      className={`mobile-drawer__link ${activeSection === item.id ? 'is-active' : ''}`}
                      onClick={() => handleNavClick(item.id)}
                    >
                      <span className="mobile-drawer__num mono-label">{item.index}</span>
                      <span className="mobile-drawer__word">{item.label}</span>
                    </button>
                  </motion.li>
                ))}
              </ul>

              <div className="mobile-drawer__footer">
                <a
                  href={IDENTITY.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label"
                >
                  GITHUB <ArrowUpRight size={13} />
                </a>
                <a
                  href={IDENTITY.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label"
                >
                  LINKEDIN <ArrowUpRight size={13} />
                </a>
                <button
                  type="button"
                  className="mono-label"
                  onClick={() => {
                    setMenuOpen(false);
                    onReplayIntro();
                  }}
                >
                  REPLAY INTRO
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
