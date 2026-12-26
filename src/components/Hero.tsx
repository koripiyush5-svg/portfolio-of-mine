import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Magnetic } from './Magnetic';
import './Hero.css';

interface HeroProps {
  ready: boolean;
  onNavigate: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ ready, onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgGridRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!ready || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('.hero-reveal, .hero-char', { opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo(
        '.hero-char',
        { yPercent: 112, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.04 }
      )
        .fromTo(
          '.hero-reveal',
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.08 },
          '-=0.68'
        );

      // Subtle parallax on background architectural lines
      gsap.to(bgGridRef.current, {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  const splitWord = (word: string, accentClass = '') =>
    word.split('').map((ch, idx) => (
      <span className="hero-char-mask" key={`${word}-${idx}`}>
        <span className={`hero-char ${accentClass}`}>{ch}</span>
      </span>
    ));

  return (
    <section id="home" ref={sectionRef} className="hero">
      {/* Subtle architectural background motion */}
      <div ref={bgGridRef} className="hero-bg" aria-hidden="true">
        <div className="hero-bg__lines" />
        <div className="hero-bg__glow" />
        <span className="hero-bg__watermark">01</span>
      </div>

      {/* Corner Registration Marks */}
      <div className="hero-corners" aria-hidden="true">
        <span className="crosshair">+</span>
        <span className="crosshair">+</span>
      </div>

      <div className="container hero__inner">
        {/* Top Meta Row */}
        <div className="hero__topbar hero-reveal">
          <div className="status-pill">
            <span className="status-pill__dot" aria-hidden="true" />
            <span className="mono-label">AVAILABLE FOR COLLAB &amp; HACKATHONS</span>
          </div>

          <div className="hero__coords mono-label">
            <span>{IDENTITY.college.toUpperCase()}</span>
            <span className="hero__sep">/</span>
            <span>{IDENTITY.stage.toUpperCase()}</span>
          </div>
        </div>

        {/* Massive Typographic Name */}
        <div className="hero__title-wrap">
          <p className="hero__eyebrow mono-label hero-reveal">
            <span className="hero__eyebrow-bar" />
            <span>{IDENTITY.role}</span>
          </p>

          <h1 className="hero__name display-huge" aria-label={IDENTITY.name}>
            <span className="hero__line">{splitWord(IDENTITY.firstName)}</span>
            <span className="hero__line hero__line--offset">
              {splitWord(IDENTITY.lastName)}
              <span className="hero__period hero-char" aria-hidden="true">
                .
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom Editorial Grid */}
        <div className="hero__bottom">
          <div className="hero__copy hero-reveal">
            <p className="hero__subtitle">{IDENTITY.heroSubtitle}</p>
            <p className="hero__intro">{IDENTITY.heroIntro}</p>
          </div>

          <div className="hero__actions hero-reveal">
            <div className="hero__cta-row">
              <Magnetic>
                <button
                  type="button"
                  className="btn-brutal btn-brutal--primary"
                  onClick={() => onNavigate('projects')}
                  data-cursor="VIEW"
                  data-cursor-variant="accent"
                >
                  <span>VIEW MY WORK</span>
                  <ArrowDownRight size={15} />
                </button>
              </Magnetic>

              <Magnetic>
                <button
                  type="button"
                  className="btn-brutal"
                  onClick={() => onNavigate('about')}
                  data-cursor="EXPLORE"
                  data-cursor-variant="accent"
                >
                  <span>EXPLORE MY JOURNEY</span>
                </button>
              </Magnetic>
            </div>

            <div className="hero__socials">
              <a
                href={IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link mono-label"
              >
                <span>GITHUB</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link mono-label"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight size={13} />
              </a>
              <span className="hero__location mono-label">{IDENTITY.location.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__scroll-cue mono-label hero-reveal" aria-hidden="true">
        <span>SCROLL</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
};
