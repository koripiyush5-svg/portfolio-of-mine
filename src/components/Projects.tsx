import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MoveRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ProjectVisual } from './ProjectVisuals';
import { ProjectModal } from './ProjectModal';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

export const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 961px)', () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress),
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section id="projects" ref={sectionRef} className="projects">
      <div className="container projects__header-wrap">
        <div className="projects__header">
          <div>
            <div className="section-kicker mono-label">
              <span className="section-kicker__dot" style={{ background: '#F04400' }} />
              <span>04 / SELECTED WORK &amp; STUDIES</span>
            </div>
            <h2 className="projects__title display-huge">
              FEATURED <span className="serif-accent projects__serif">projects</span>
            </h2>
          </div>

          <div className="projects__meta">
            <span className="mono-label projects__hint">
              <span>SCROLL TO EXPLORE</span>
              <MoveRight size={14} />
            </span>
            <div className="projects__progress" aria-hidden="true">
              <div
                className="projects__progress-fill"
                style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="projects__viewport">
        <div ref={trackRef} className="projects__track">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__top mono-label">
                <span className="project-card__idx" style={{ color: project.accent }}>
                  {project.index} / 0{PROJECTS.length}
                </span>
                <span className="project-card__tag">{project.tag}</span>
              </div>

              <div className="project-card__body">
                <div className="project-card__visual">
                  <ProjectVisual kind={project.kind} />
                </div>

                <div className="project-card__info">
                  <h3 className="project-card__title display-huge">{project.title}</h3>
                  <p className="project-card__sub mono-label" style={{ color: project.accent }}>
                    {project.subtitle}
                  </p>
                  <p className="project-card__desc">{project.description}</p>

                  <div className="project-card__tech">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="mono-label project-card__chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__actions">
                    <button
                      type="button"
                      className="btn-brutal btn-brutal--primary"
                      onClick={() => setSelectedProject(project)}
                      data-cursor="OPEN"
                      data-cursor-variant="accent"
                    >
                      <span>INSPECT CASE</span>
                      <ArrowUpRight size={14} />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-card__ext mono-label"
                      >
                        <span>GITHUB</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-card__ext mono-label"
                      >
                        <span>LIVE DEMO</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
