import React from 'react';
import {
  Compass,
  Gamepad2,
  Network,
  Sparkles,
  Shapes,
  Wrench,
} from 'lucide-react';
import { BEYOND_CODE, type BeyondCodeItem } from '../data/portfolio';
import './BeyondCode.css';

const MotifIcon: React.FC<{ motif: BeyondCodeItem['motif'] }> = ({ motif }) => {
  switch (motif) {
    case 'controller':
      return <Gamepad2 size={22} strokeWidth={1.6} />;
    case 'spark':
      return <Sparkles size={22} strokeWidth={1.6} />;
    case 'wrench':
      return <Wrench size={22} strokeWidth={1.6} />;
    case 'prism':
      return <Shapes size={22} strokeWidth={1.6} />;
    case 'nodes':
      return <Network size={22} strokeWidth={1.6} />;
    case 'compass':
      return <Compass size={22} strokeWidth={1.6} />;
  }
};

export const BeyondCode: React.FC = () => {
  return (
    <section id="beyond" className="beyond">
      <div className="container">
        <div className="section-header section-header--dark">
          <div>
            <div className="section-kicker mono-label">
              <span className="section-kicker__dot" style={{ background: '#F04400' }} />
              <span>06 / HUMAN SIDE</span>
            </div>
            <h2 className="section-title">
              BEYOND <span className="serif-accent beyond-serif">code</span>
            </h2>
          </div>

          <p className="section-meta section-meta--dark">
            The habits, games, curiosity, and collaborative energy that quietly shape how I build
            software.
          </p>
        </div>

        <div className="beyond-grid">
          {BEYOND_CODE.map((item) => (
            <article
              key={item.index}
              className="beyond-card"
              style={{ '--card-accent': item.accent } as React.CSSProperties}
            >
              <div className="beyond-card__top">
                <span className="mono-label beyond-card__idx">{item.index}</span>
                <span className="beyond-card__icon" aria-hidden="true">
                  <MotifIcon motif={item.motif} />
                </span>
              </div>

              <div className="beyond-card__body">
                <h3 className="beyond-card__title display-huge">{item.title}</h3>
                <p className="mono-label beyond-card__tagline">{item.tagline}</p>
                <p className="beyond-card__story">{item.story}</p>
              </div>

              <div className="beyond-card__bar" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
