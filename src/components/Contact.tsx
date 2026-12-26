import React, { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
  RotateCcw,
} from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { Magnetic } from './Magnetic';
import './Contact.css';

interface ContactProps {
  onReplayIntro: () => void;
  onScrollTop: () => void;
}

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const Contact: React.FC<ContactProps> = ({ onReplayIntro, onScrollTop }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: 'Collaboration',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setPrepared(true);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio · ${form.topic}] from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nReply Email: ${form.email.trim()}\nTopic: ${form.topic}\n\n${form.message.trim()}`
    );
    return `mailto:${IDENTITY.email}?subject=${subject}&body=${body}`;
  };

  const copyText = async (text: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      onSuccess();
    }
  };

  const handleCopyEmail = () => {
    copyText(IDENTITY.email, () => {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    });
  };

  const handleCopyDraft = () => {
    const draft = `To: ${IDENTITY.email}\nSubject: [Portfolio · ${form.topic}] from ${form.name.trim()}\nFrom: ${form.email.trim()}\n\n${form.message.trim()}`;
    copyText(draft, () => {
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2400);
    });
  };

  const handleReset = () => {
    setForm({ name: '', email: '', topic: 'Collaboration', message: '' });
    setErrors({});
    setPrepared(false);
    setCopiedDraft(false);
  };

  return (
    <footer id="contact" className="contact">
      <div className="container">
        <div className="contact__top mono-label">
          <span className="section-kicker">
            <span className="section-kicker__dot" style={{ background: '#D0F030' }} />
            <span>07 / CONTACT &amp; COLLABORATION</span>
          </span>
          <span>{IDENTITY.location.toUpperCase()}</span>
        </div>

        <div className="contact__headline-wrap">
          <h2 className="contact__headline display-huge">
            LET&apos;S BUILD
            <br />
            SOMETHING <span className="serif-accent contact__serif">unforgettable.</span>
          </h2>
          <p className="contact__sub">
            Have an interesting idea, opportunity or project? Let&apos;s connect.
          </p>
        </div>

        <div className="contact__grid">
          {/* Direct Channels */}
          <div className="contact__channels">
            <div className="channel-row">
              <span className="mono-label channel-row__label">EMAIL</span>
              <div className="channel-row__value-wrap">
                <a href={`mailto:${IDENTITY.email}`} className="channel-row__value">
                  {IDENTITY.email}
                </a>
                <button
                  type="button"
                  className="channel-copy mono-label"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedEmail ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>
            </div>

            <a
              href={IDENTITY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-row channel-row--link"
              data-cursor="OPEN"
              data-cursor-variant="accent"
            >
              <span className="mono-label channel-row__label">GITHUB</span>
              <span className="channel-row__value-inline">
                <span>github.com/{IDENTITY.githubUsername}</span>
                <ArrowUpRight size={18} />
              </span>
            </a>

            <a
              href={IDENTITY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-row channel-row--link"
              data-cursor="OPEN"
              data-cursor-variant="accent"
            >
              <span className="mono-label channel-row__label">LINKEDIN</span>
              <span className="channel-row__value-inline">
                <span>linkedin.com/in/piyush-kori-84282b420</span>
                <ArrowUpRight size={18} />
              </span>
            </a>

            <div className="channel-row">
              <span className="mono-label channel-row__label">ACADEMIC</span>
              <span className="channel-row__plain">
                {IDENTITY.college} · {IDENTITY.stage}
              </span>
            </div>
          </div>

          {/* Validated Honest Contact Form */}
          <div className="contact__form-wrap">
            {!prepared ? (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__head mono-label">
                  <span>SEND A NOTE</span>
                  <span style={{ color: '#FFD91A' }}>CLIENT-SIDE · NO BACKEND</span>
                </div>

                <div className="form-field">
                  <label htmlFor="cf-name" className="mono-label">
                    NAME *
                  </label>
                  <input
                    id="cf-name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    aria-invalid={Boolean(errors.name)}
                    autoComplete="name"
                  />
                  {errors.name && (
                    <span className="form-error mono-label" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="cf-email" className="mono-label">
                    EMAIL *
                  </label>
                  <input
                    id="cf-email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    aria-invalid={Boolean(errors.email)}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <span className="form-error mono-label" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="cf-topic" className="mono-label">
                    TOPIC
                  </label>
                  <select
                    id="cf-topic"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  >
                    <option value="Collaboration">Collaboration</option>
                    <option value="Hackathon Team">Hackathon Team</option>
                    <option value="Project Idea">Project Idea</option>
                    <option value="Opportunity">Opportunity</option>
                    <option value="Just Saying Hi">Just Saying Hi</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="cf-message" className="mono-label">
                    MESSAGE *
                  </label>
                  <textarea
                    id="cf-message"
                    rows={4}
                    placeholder="Tell me about what you're building or thinking..."
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && (
                    <span className="form-error mono-label" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <div className="contact-form__foot">
                  <button type="submit" className="btn-brutal btn-brutal--orange">
                    <span>PREPARE MESSAGE</span>
                    <Send size={14} />
                  </button>
                  <p className="contact-form__disclaimer">
                    No backend server is configured on this static site—submitting validates your
                    message and prepares a direct email handoff so nothing gets silently lost.
                  </p>
                </div>
              </form>
            ) : (
              <div className="contact-prepared" role="status" aria-live="polite">
                <div className="mono-label contact-prepared__kicker">
                  <Check size={14} />
                  <span>MESSAGE VALIDATED &amp; READY</span>
                </div>
                <h3 className="contact-prepared__title display-huge">ONE LAST STEP</h3>
                <p className="contact-prepared__text">
                  Because this portfolio runs without a backend mail server, your message has{' '}
                  <strong>not</strong> been automatically delivered. Open it directly in your mail
                  client or copy the formatted draft below to send it to{' '}
                  <span className="contact-prepared__email">{IDENTITY.email}</span>.
                </p>

                <div className="contact-prepared__actions">
                  <a href={buildMailtoHref()} className="btn-brutal btn-brutal--primary">
                    <Mail size={15} />
                    <span>OPEN IN MAIL APP</span>
                  </a>
                  <button
                    type="button"
                    className="btn-brutal"
                    onClick={handleCopyDraft}
                  >
                    {copiedDraft ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copiedDraft ? 'DRAFT COPIED' : 'COPY DRAFT'}</span>
                  </button>
                  <button
                    type="button"
                    className="contact-reset mono-label"
                    onClick={handleReset}
                  >
                    EDIT / NEW MESSAGE
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="footer-bar">
          <div className="footer-bar__left mono-label">
            <span>DESIGNED &amp; BUILT BY PIYUSH KORI.</span>
          </div>

          <div className="footer-bar__right">
            <button
              type="button"
              className="footer-util mono-label"
              onClick={onReplayIntro}
            >
              <RotateCcw size={13} />
              <span>REPLAY INTRO</span>
            </button>

            <Magnetic strength={0.32}>
              <button
                type="button"
                className="footer-top-btn mono-label"
                onClick={onScrollTop}
                aria-label="Scroll back to top"
              >
                <span>TOP</span>
                <ArrowUp size={14} />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  );
};
