import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './CustomCursor.css';

export const CustomCursor: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [variant, setVariant] = useState<'default' | 'hover' | 'accent'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;

    document.body.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || '');
        setVariant((cursorEl.dataset.cursorVariant as 'accent' | 'hover') || 'accent');
        return;
      }
      const interactive = target.closest('a, button, [role="button"], input, textarea, select');
      if (interactive) {
        setLabel('');
        setVariant('hover');
        return;
      }
      setLabel('');
      setVariant('default');
    };

    const handleLeave = () => setVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      <div
        ref={dotRef}
        className={`cursor-dot ${visible ? 'is-visible' : ''} cursor-dot--${variant}`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`cursor-ring ${visible ? 'is-visible' : ''} cursor-ring--${variant} ${
          label ? 'has-label' : ''
        }`}
        aria-hidden="true"
      >
        {label && <span className="cursor-ring__label">{label}</span>}
      </div>
    </>
  );
};
