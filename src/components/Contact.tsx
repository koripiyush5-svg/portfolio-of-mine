import React, { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  RotateCcw,
} from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { Magnetic } from './Magnetic';
import './Contact.css';

interface ContactProps {
  onReplayIntro: () => void;
  onScrollTop: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onReplayIntro, onScrollTop }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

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
