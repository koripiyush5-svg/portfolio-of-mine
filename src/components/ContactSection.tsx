import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { IDENTITY, NAV_ITEMS } from '../data/portfolio';
import { Magnetic } from './Magnetic';
import { useReducedMotion } from '../hooks/useReducedMotion';
import studioImg from '../assets/contact-studio.jpg';
import './ContactSection.css';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  onNavigate: (sectionId: string) => void;
}

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: 'Project Collaboration',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !photoRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoRef.current,
        { scale: 0.9, opacity: 0.72 },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.contact-cinema',
            start: 'top 85%',
            end: 'center center',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored silently
    }
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Write a short message (at least 12 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const mailtoHref = `mailto:${IDENTITY.email}?subject=${encodeURIComponent(
    `[${form.topic}] from ${form.name.trim() || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(
    `Hi Piyush,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\n(${form.email.trim()})`
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const copyDraft = async () => {
    const text = `To: ${IDENTITY.email}\nSubject: [${form.topic}] from ${form.name}\n\n${form.message}\n\n— ${form.name} (${form.email})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact"
      aria-label="Contact Piyush Kori"
    >
      {/* Signature Video Opening Frame (00:28–00:32): LET'S — [monochrome studio] — BUILD */}
      <div className="contact-cinema container">
        <span className="contact-cinema__word" aria-hidden="true">
          LET&apos;S
        </span>

        <div ref={photoRef} className="contact-cinema__frame">
          <img
            src={studioImg}
            alt="Minimalist monochrome studio composition of two black chairs flanking a chess set"
            className="contact-cinema__img"
          />
        </div>

        <span className="contact-cinema__word contact-cinema__word--accent" aria-hidden="true">
          BUILD
        </span>
      </div>

      {/* Main Contact Content */}
      <div className="container contact-main">
        <div className="contact-grid">
          <div className="contact-left">
            <div className="about-kicker mono-label">
              <span className="about-kicker__dot" aria-hidden="true" />
              <span>07 / GET IN TOUCH</span>
            </div>

            <h2 className="contact-heading">
              LET&apos;S BUILD SOMETHING{' '}
              <span className="contact-heading__accent">UNFORGETTABLE.</span>
            </h2>

            <p className="contact-sub">
              Have an interesting idea, opportunity or project? Let&apos;s connect.
            </p>

            <div className="contact-direct">
              <button
                type="button"
                className="contact-email-btn"
                onClick={copyEmail}
                data-cursor="COPY"
                data-cursor-variant="accent"
              >
                <Mail size={16} />
                <span>{IDENTITY.email}</span>
                {copiedEmail ? <Check size={16} /> : <Copy size={15} />}
              </button>
              {copiedEmail && (
                <span className="mono-label contact-copied">
                  EMAIL COPIED TO CLIPBOARD
                </span>
              )}

              <div className="contact-links">
                <a
                  href={IDENTITY.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link mono-label"
                >
                  GITHUB <ArrowUpRight size={13} />
                </a>
                <a
                  href={IDENTITY.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link mono-label"
                >
                  LINKEDIN <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>

          {/* Honest Client-Side Validated Form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="contact-success" role="status">
                <span className="mono-label contact-success__tag">
                  DRAFT READY — NO BACKEND CONFIGURED
                </span>
                <h3 className="contact-success__title">
                  Message validated &amp; ready to send.
                </h3>
                <p className="contact-success__copy">
                  Because this portfolio runs without a server backend, nothing has
                  been transmitted automatically. Launch your email client below or
                  copy the formatted message to send directly to{' '}
                  <strong>{IDENTITY.email}</strong>.
                </p>

                <div className="contact-success__actions">
                  <a href={mailtoHref} className="hero-btn hero-btn--solid mono-label">
                    <Mail size={14} /> OPEN EMAIL APP
                  </a>
                  <button
                    type="button"
                    className="hero-btn hero-btn--outline mono-label"
                    onClick={copyDraft}
                  >
                    {copiedDraft ? <Check size={14} /> : <Copy size={14} />}
                    {copiedDraft ? 'COPIED DRAFT' : 'COPY MESSAGE'}
                  </button>
                  <button
                    type="button"
                    className="contact-reset mono-label"
                    onClick={() => setSubmitted(false)}
                  >
                    EDIT MESSAGE
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="contact-name" className="mono-label field__label">
                    NAME *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    className={`field__input ${errors.name ? 'has-error' : ''}`}
                  />
                  {errors.name && (
                    <span className="field__error mono-label">{errors.name}</span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="contact-email" className="mono-label field__label">
                    EMAIL *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className={`field__input ${errors.email ? 'has-error' : ''}`}
                  />
                  {errors.email && (
                    <span className="field__error mono-label">{errors.email}</span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="contact-topic" className="mono-label field__label">
                    TOPIC
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="field__input"
                  >
                    <option>Project Collaboration</option>
                    <option>Hackathon Team</option>
                    <option>Internship / Opportunity</option>
                    <option>Open Source</option>
                    <option>Just Saying Hello</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="contact-message" className="mono-label field__label">
                    MESSAGE *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Tell me about what you want to build..."
                    className={`field__input field__textarea ${
                      errors.message ? 'has-error' : ''
                    }`}
                  />
                  {errors.message && (
                    <span className="field__error mono-label">{errors.message}</span>
                  )}
                </div>

                <div className="form-foot">
                  <Magnetic strength={0.22}>
                    <button
                      type="submit"
                      className="hero-btn hero-btn--solid mono-label"
                    >
                      <Send size={14} /> PREPARE MESSAGE
                    </button>
                  </Magnetic>
                  <span className="mono-label form-disclaimer">
                    VALIDATES LOCALLY · OPENS MAILTO DRAFT (NO SERVER)
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Minimal Editorial Footer (Reference Video 00:34–00:35) */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-col">
            <p className="footer-lead">{IDENTITY.role}</p>
            <p className="mono-label footer-meta">
              {IDENTITY.college.toUpperCase()}
              <br />
              {IDENTITY.stage.toUpperCase()} · {IDENTITY.location.toUpperCase()}
            </p>
          </div>

          <div className="footer-col">
            <span className="mono-label footer-head">EXPLORE</span>
            <ul className="footer-nav">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="footer-link mono-label"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <span className="mono-label footer-head">CHANNELS</span>
            <ul className="footer-nav">
              <li>
                <a
                  href={`mailto:${IDENTITY.email}`}
                  className="footer-link mono-label"
                >
                  EMAIL <ArrowUpRight size={12} />
                </a>
              </li>
              <li>
                <a
                  href={IDENTITY.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link mono-label"
                >
                  GITHUB <ArrowUpRight size={12} />
                </a>
              </li>
              <li>
                <a
                  href={IDENTITY.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link mono-label"
                >
                  LINKEDIN <ArrowUpRight size={12} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-wordmark-wrap" aria-hidden="true">
          <span className="footer-wordmark">PIYUSH KORI</span>
        </div>

        <div className="container footer-bottom mono-label">
          <span>DESIGNED &amp; BUILT BY PIYUSH KORI.</span>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="footer-top-btn mono-label"
          >
            BACK TO TOP ↑
          </button>
        </div>
      </footer>
    </section>
  );
};
