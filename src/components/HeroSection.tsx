import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { Magnetic } from './Magnetic';
import { useReducedMotion } from '../hooks/useReducedMotion';
import opticsImg from '../assets/editorial-optics.jpg';
import './HeroSection.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  introDone: boolean;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ introDone, onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reducedMotion = useReducedMotion();
  const [hasProfilePhoto, setHasProfilePhoto] = useState(true);

  useEffect(() => {
    if (!introDone || reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Staggered entrance when intro curtain lifts
      gsap.fromTo(
        '.hero-stagger',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        titleRef.current,
        { y: 68, opacity: 0.1 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );

      // Subtle parallax on portrait and massive wordmark
      if (portraitRef.current) {
        gsap.to(portraitRef.current, {
          yPercent: -16,
          scale: 0.96,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      if (titleRef.current) {
        gsap.to(titleRef.current, {
          yPercent: 18,
          letterSpacing: '0.02em',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      // Signature pill-portal expansion into the dark section (video 00:08–00:09)
      if (portalRef.current) {
        gsap.fromTo(
          portalRef.current,
          { scale: 0.22, borderRadius: '999px' },
          {
            scale: 2.6,
            borderRadius: '180px',
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: '.hero-portal-stage',
              start: 'top 92%',
              end: 'bottom 20%',
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [introDone, reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero"
      aria-label="Hero introduction"
    >
      <div className="hero-inner">
        {/* Top Metadata Strip */}
        <div className="hero-top container">
          <div className="hero-status hero-stagger">
            <span className="hero-status__pulse" aria-hidden="true" />
            <span className="mono-label">
              {IDENTITY.stage.toUpperCase()} · {IDENTITY.location.toUpperCase()}
            </span>
          </div>

          <div className="hero-socials hero-stagger">
            <Magnetic strength={0.22}>
              <a
                href={IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link mono-label"
                data-cursor="GH"
                data-cursor-variant="accent"
              >
                GITHUB <ArrowUpRight size={13} />
              </a>
            </Magnetic>
            <Magnetic strength={0.22}>
              <a
                href={IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link mono-label"
                data-cursor="IN"
                data-cursor-variant="accent"
              >
                LINKEDIN <ArrowUpRight size={13} />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Center Composition: Editorial Sandwich (Reference Video 00:04–00:07) */}
        <div className="hero-stage container">
          {/* Left Vertical Editorial Copy */}
          <aside className="hero-aside hero-aside--left hero-stagger">
            <p className="hero-scroll-cue mono-label">
              SCROLL TO
              <br />
              EXPLORE THE
              <br />
              FRAMES <ArrowDown size={12} className="hero-scroll-cue__icon" />
            </p>
            <p className="hero-role mono-label">{IDENTITY.role.toUpperCase()}</p>
          </aside>

          {/* Center Monochrome Portrait Frame */}
          <div
            ref={portraitRef}
            className="hero-portrait hero-stagger"
            data-cursor="PIYUSH"
            data-cursor-variant="accent"
          >
            {hasProfilePhoto ? (
              <img
                src="./profile.jpg"
                alt="Portrait of Piyush Kori"
                className="hero-portrait__img"
                onError={() => setHasProfilePhoto(false)}
              />
            ) : (
              <div className="hero-portrait__fallback">
                <img
                  src={opticsImg}
                  alt="Minimalist monochrome optical glass study"
                  className="hero-portrait__img hero-portrait__img--optics"
                />
                <div className="hero-portrait__overlay" aria-hidden="true">
                  <span className="mono-label hero-portrait__code">PK // 2026</span>
                  <div className="hero-portrait__reticle">
                    <span className="hero-portrait__monogram">PK</span>
                  </div>
                  <span className="mono-label hero-portrait__sub">
                    NEWTON SCHOOL OF TECH
                  </span>
                </div>
              </div>
            )}
            <span className="hero-portrait__corner hero-portrait__corner--tl" aria-hidden="true" />
            <span className="hero-portrait__corner hero-portrait__corner--br" aria-hidden="true" />
          </div>

          {/* Right Editorial Summary & CTAs */}
          <aside className="hero-aside hero-aside--right hero-stagger">
            <p className="hero-subtitle">{IDENTITY.heroSubtitle}</p>
            <p className="hero-intro">{IDENTITY.heroIntro}</p>
            <div className="hero-ctas">
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  className="hero-btn hero-btn--solid mono-label"
                  onClick={() => onNavigate('projects')}
                >
                  VIEW MY WORK <ArrowUpRight size={14} />
                </button>
              </Magnetic>
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  className="hero-btn hero-btn--outline mono-label"
                  onClick={() => onNavigate('about')}
                >
                  EXPLORE MY JOURNEY
                </button>
              </Magnetic>
            </div>
          </aside>
        </div>

        {/* Monumental Edge-to-Edge Wordmark (Primary Visual Element) */}
        <div className="hero-wordmark-wrap" aria-hidden="false">
          <h1 ref={titleRef} className="hero-wordmark">
            <span>{IDENTITY.firstName}</span>
            <span className="hero-wordmark__accent-dot" aria-hidden="true" />
            <span>{IDENTITY.lastName}</span>
          </h1>
        </div>
      </div>

      {/* Signature Pill-Portal Scroll Transition into Pure Black (Video 00:08–00:09) */}
      <div className="hero-portal-stage" aria-hidden="true">
        <div ref={portalRef} className="hero-portal-pill">
          <span className="hero-portal-pill__label mono-label">
            ENTERING ARCHIVE ↓
          </span>
        </div>
      </div>
    </section>
  );
};
