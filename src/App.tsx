import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_ITEMS } from './data/portfolio';
import { useReducedMotion } from './hooks/useReducedMotion';
import { CustomCursor } from './components/CustomCursor';
import { IntroSequence } from './components/IntroSequence';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { BeyondCode } from './components/BeyondCode';
import { Contact } from './components/Contact';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();

  // Initialize Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.4,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Pause scroll while intro overlay is active
  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = 'hidden';
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
      window.setTimeout(() => ScrollTrigger.refresh(), 180);
    }
  }, [showIntro]);

  // Scroll progress & active section tracking
  useEffect(() => {
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.02 }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setHeroReady(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    lenisRef.current?.scrollTo(0, { immediate: true });
    setHeroReady(false);
    setShowIntro(true);
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: 0, duration: 1.15 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const handleScrollTop = useCallback(() => {
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0, { duration: 1.25 });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [reducedMotion]);

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <CustomCursor />

      {showIntro && <IntroSequence onComplete={handleIntroComplete} />}

      <Navigation
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={handleNavigate}
        onReplayIntro={handleReplayIntro}
      />

      <main>
        <Hero ready={heroReady} onNavigate={handleNavigate} />
        <Ticker />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <BeyondCode />
      </main>

      <Contact
        onReplayIntro={handleReplayIntro}
        onScrollTop={handleScrollTop}
      />
    </>
  );
};

export default App;
