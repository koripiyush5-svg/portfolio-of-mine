import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import opticsImg from '../assets/editorial-optics.jpg';
import './ProjectsSection.css';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: '.projects-pin',
          start: 'top top',
          end: () => `+=${getScrollAmount() + 260}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="projects"
      aria-label="Featured projects"
    >
      <div className="projects-pin">
        <div className="container projects-header">
          <div>
            <div className="section-kicker mono-label">
              <span className="section-kicker__dot" aria-hidden="true" />
              <span>04 / FEATURED PROJECTS</span>
            </div>
            <h2 className="section-title projects-title">
              SELECTED <em className="serif-accent">work</em>
            </h2>
          </div>

          <p className="section-meta">
            Immersive case studies spanning computer vision concepts for Smart
            India Hackathon and a live 3D wedding seating planner shipped for
            AWS Winter Hacks.
          </p>
        </div>

        <div ref={trackRef} className="projects-track">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="project-slide"
              data-cursor="OPEN"
              data-cursor-variant="accent"
            >
              <div className="project-visual">
                {project.kind === 'surveillance' ? (
                  <SurveillanceSim />
                ) : (
                  <WeddingPlannerPreview />
                )}
              </div>

              <div className="project-info">
                <div className="project-info__top">
                  <span
                    className="project-index mono-label"
                    style={{ color: project.accent }}
                  >
                    PROJECT {project.index}
                  </span>
                  <span className="mono-label project-tag">{project.tag}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle mono-label">{project.subtitle}</p>
                <p className="project-desc">{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-chip mono-label">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn-brutal btn-brutal--primary"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>OPEN DOSSIER</span>
                    <ArrowUpRight size={14} />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brutal"
                    >
                      <Github size={14} />
                      <span>GITHUB</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brutal btn-brutal--orange"
                    >
                      <ExternalLink size={14} />
                      <span>LIVE SITE</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Editorial Dossier Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="dossier-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} project dossier`}
          >
            <motion.div
              className="dossier-panel"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="dossier-head">
                <div>
                  <span
                    className="mono-label"
                    style={{ color: selectedProject.accent }}
                  >
                    DOSSIER {selectedProject.index} · {selectedProject.tag}
                  </span>
                  <h3 className="dossier-title">{selectedProject.title}</h3>
                </div>
                <button
                  type="button"
                  className="dossier-close"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project dossier"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="dossier-body">
                <p className="dossier-desc">{selectedProject.extendedDescription}</p>

                <div className="dossier-cols">
                  <div>
                    <h4 className="mono-label dossier-sub">FEATURES EXPLORED</h4>
                    <ul className="dossier-list">
                      {selectedProject.features.map((feat) => (
                        <li key={feat}>
                          <span
                            className="dossier-dot"
                            style={{ backgroundColor: selectedProject.accent }}
                          />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mono-label dossier-sub">TECHNOLOGIES</h4>
                    <div className="project-tech">
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech} className="project-chip mono-label">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="dossier-note mono-label">
                      {selectedProject.statusNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="dossier-foot">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brutal btn-brutal--primary"
                  >
                    <Github size={14} />
                    <span>VIEW ON GITHUB</span>
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brutal btn-brutal--orange"
                  >
                    <ExternalLink size={14} />
                    <span>VISIT LIVE DEMO</span>
                  </a>
                )}
                <button
                  type="button"
                  className="btn-brutal"
                  onClick={() => setSelectedProject(null)}
                >
                  <span>CLOSE</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

/* Interactive Conceptual Simulation for Project 01 (Clearly Labeled) */
const SurveillanceSim: React.FC = () => {
  const [activeCam, setActiveCam] = useState(0);
  const cams = [
    { id: 'CAM-01', zone: 'NORTH GATE', risk: 'LOW', score: 24, status: 'TRACKING' },
    { id: 'CAM-02', zone: 'CORRIDOR B', risk: 'MOD', score: 58, status: 'MOTION' },
    { id: 'CAM-03', zone: 'ATRIUM', risk: 'LOW', score: 19, status: 'CLEAR' },
    { id: 'CAM-04', zone: 'EXIT WEST', risk: 'ELEV', score: 76, status: 'ALERT SIM' },
  ];
  const current = cams[activeCam];

  return (
    <div className="sim-shell">
      <div className="sim-bar mono-label">
        <span>
          <span className="sim-live-dot" /> CONCEPT SIMULATION · NOT LIVE CCTV
        </span>
        <span>SIH ARCHITECTURE</span>
      </div>

      <div className="sim-grid">
        {cams.map((cam, idx) => (
          <button
            key={cam.id}
            type="button"
            className={`sim-cam ${activeCam === idx ? 'is-focused' : ''}`}
            onClick={() => setActiveCam(idx)}
          >
            <img src={opticsImg} alt="" className="sim-cam__bg" aria-hidden="true" />
            <div className="sim-cam__hud">
              <span className="mono-label sim-cam__id">{cam.id}</span>
              <div
                className={`sim-box ${cam.score > 70 ? 'is-hot' : ''}`}
                aria-hidden="true"
              >
                <span className="sim-box__tag mono-label">{cam.status}</span>
              </div>
              <span className="mono-label sim-cam__zone">{cam.zone}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="sim-telemetry mono-label">
        <span>FOCUS: {current.id} ({current.zone})</span>
        <span className="sim-risk">
          RISK INDEX: <strong>{current.score}</strong>/100 ({current.risk})
        </span>
      </div>
    </div>
  );
};

/* Interactive Conceptual Preview for Project 02 — Comfort Boat (AWS Winter Hacks) */
const WeddingPlannerPreview: React.FC = () => {
  const [selectedTable, setSelectedTable] = useState('T-02');
  const tables = [
    { id: 'T-01', label: 'BRIDE FAMILY', seats: 8, x: 24, y: 34 },
    { id: 'T-02', label: 'MAIN STAGE', seats: 10, x: 50, y: 28 },
    { id: 'T-03', label: 'GROOM FAMILY', seats: 8, x: 76, y: 34 },
    { id: 'T-04', label: 'FRIENDS A', seats: 6, x: 32, y: 68 },
    { id: 'T-05', label: 'FRIENDS B', seats: 6, x: 68, y: 68 },
  ];
  const active = tables.find((t) => t.id === selectedTable) ?? tables[0];

  return (
    <div className="wedding-shell">
      <div className="sim-bar mono-label">
        <span>
          <span className="sim-live-dot sim-live-dot--yellow" /> COMFORT BOAT · 3D SEATING PLANNER
        </span>
        <span>AWS WINTER HACKS</span>
      </div>

      <div className="wedding-canvas" aria-label="Interactive seating layout preview">
        <div className="wedding-stage-label mono-label">CEREMONY / STAGE</div>

        <svg viewBox="0 0 100 100" className="wedding-svg" aria-hidden="true">
          <defs>
            <pattern id="floorGrid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path
                d="M 8 0 L 0 0 0 8"
                fill="none"
                stroke="rgba(242,239,233,0.08)"
                strokeWidth="0.3"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#floorGrid)" />
          {/* Sightline arcs */}
          <path
            d="M24 34 Q50 56 76 34"
            fill="none"
            stroke="rgba(255,217,26,0.22)"
            strokeWidth="0.4"
            strokeDasharray="1.5 1.5"
          />
          {tables.map((t) => {
            const isActive = t.id === selectedTable;
            return (
              <g
                key={t.id}
                onClick={() => setSelectedTable(t.id)}
                style={{ cursor: 'pointer' }}
              >
                {/* Table chairs */}
                {Array.from({ length: t.seats }).map((_, idx) => {
                  const angle = (idx / t.seats) * Math.PI * 2;
                  const cx = t.x + Math.cos(angle) * 9.5;
                  const cy = t.y + Math.sin(angle) * 9.5;
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={1.1}
                      fill={isActive ? '#FFD91A' : 'rgba(242,239,233,0.45)'}
                    />
                  );
                })}
                <circle
                  cx={t.x}
                  cy={t.y}
                  r={7}
                  fill={isActive ? '#FFD91A' : '#141414'}
                  stroke={isActive ? '#FFD91A' : 'rgba(242,239,233,0.4)'}
                  strokeWidth="0.6"
                />
                <text
                  x={t.x}
                  y={t.y + 1.2}
                  textAnchor="middle"
                  fontSize="3.1"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                  fill={isActive ? '#000000' : '#F2EFE9'}
                >
                  {t.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="sim-telemetry mono-label">
        <span>
          TABLE: {active.id} — {active.label} ({active.seats} SEATS)
        </span>
        <span className="wedding-stack">NEXT.JS · THREE.JS · R3F · GSAP</span>
      </div>
    </div>
  );
};
