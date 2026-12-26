import React from 'react';
import { TICKER_PHRASES } from '../data/portfolio';

export const Ticker: React.FC = () => {
  const repeated = [...TICKER_PHRASES, ...TICKER_PHRASES];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {repeated.map((phrase, idx) => (
          <span className="ticker__item" key={`${phrase}-${idx}`}>
            <span>{phrase}</span>
            <span className="ticker__sep" />
          </span>
        ))}
      </div>
    </div>
  );
};
