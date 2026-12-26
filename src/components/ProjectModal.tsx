import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';
import './ProjectModal.css';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="pmodal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pmodal-title"
        >
          <motion.div
            className="pmodal-panel"
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            <div className="pmodal-top">
              <div className="mono-label pmodal-kicker">
                <span style={{ color: project.accent }}>PROJECT {project.index}</span>
                <span>/</span>
                <span>{project.tag}</span>
              </div>

              <button
                type="button"
                className="pmodal-close mono-label"
                onClick={onClose}
                aria-label="Close project details"
              >
                <span>CLOSE</span>
                <X size={16} />
              </button>
            </div>

            <div className="pmodal-body">
              <div className="pmodal-visual">
                <ProjectVisual kind={project.kind} />
              </div>

              <div className="pmodal-content">
                <h3 id="pmodal-title" className="pmodal-title display-huge">
                  {project.title}
                </h3>
                <p className="pmodal-subtitle" style={{ color: project.accent }}>
                  {project.subtitle}
                </p>

                <p className="pmodal-desc">{project.extendedDescription}</p>

                <div className="pmodal-section">
                  <h4 className="mono-label pmodal-label">FEATURES EXPLORED</h4>
                  <ul className="pmodal-features">
                    {project.features.map((feat) => (
                      <li key={feat} className="mono-label">
                        <span
                          className="pmodal-feat-dot"
                          style={{ background: project.accent }}
                          aria-hidden="true"
                        />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pmodal-section">
                  <h4 className="mono-label pmodal-label">TECHNOLOGIES USED</h4>
                  <div className="pmodal-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="pmodal-tag mono-label">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pmodal-note">
                  <span className="mono-label pmodal-note__label">VERIFICATION &amp; STATUS</span>
                  <p>{project.statusNote}</p>
                </div>

                <div className="pmodal-actions">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brutal btn-brutal--primary"
                    >
                      <span>VIEW GITHUB REPO</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brutal"
                    >
                      <span>LIVE DEMO</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                  <button type="button" className="btn-brutal" onClick={onClose}>
                    <span>BACK TO PROJECTS</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
