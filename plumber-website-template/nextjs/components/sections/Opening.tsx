import type { CSSProperties } from 'react';
import OpeningSection from '@/components/ui/OpeningSection';

/** opening: two screens: a wide rounded photo band over a three-line staggered uppercase headline with an orange tagline, a note, the asterisk and a Book a visit button, then a dark screen with a statement and the cold side and hot side lists (animation: scene:opening) */
export default function Opening() {
  return (
    <OpeningSection id="opening" className="l-clip" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op__first">
        <div className="op__spacer" aria-hidden="true" />
        <div className="op__frame">
          <div className="op__band">
            <div className="op__drift">
              <img className="op__img" src="https://images.unsplash.com/photo-1769376695235-d3253548a5d7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y29wcGVyJTIwcGlwZXN8ZW58MXwwfHx8MTc5MTQwNDk5MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1330&q=60" width="1600" height="900" alt="Copper pipes branching into a cross over a turquoise wall" fetchPriority="high" />
            </div>
            <div className="op__shade" aria-hidden="true" />
          </div>
        </div>
        <div className="op__type">
          <h1 className="op__title m-text-2" id="opening-title">
            <span className="op__line op__l1" style={{ '--len': "20" } as CSSProperties}>
              <span>Plumbing and heating</span>
            </span>
            {" "}
            <span className="op__line op__l2" style={{ '--len': "13" } as CSSProperties}>
              <span>engineers for</span>
            </span>
            {" "}
            <span className="op__line op__l3" style={{ '--len': "9" } as CSSProperties}>
              <span>Sheffield</span>
            </span>
          </h1>
          <div className="op__tag">
            <p className="m-text-3">Same-day callouts,<br />fixed prices</p>
            <p className="m-text-4">Engineers out across <span data-area-text="">Sheffield</span> every day.</p>
          </div>
          <p className="op__note m-text-4">
            <span>Boilers, radiators, underfloor heating, leaks, bathrooms and hot water — fitted, serviced and repaired by Gas Safe engineers who quote in writing before they start.</span>
          </p>
          <div className="op__star">
            <svg className="m-star" viewBox="-60 -60 120 120" aria-hidden="true">
              <path d="M-13 -22.52L-13 -44A13 13 0 0 1 13 -44L13 -22.52L31.61 -33.26A13 13 0 0 1 44.61 -10.74L26 0L44.61 10.74A13 13 0 0 1 31.61 33.26L13 22.52L13 44A13 13 0 0 1 -13 44L-13 22.52L-31.61 33.26A13 13 0 0 1 -44.61 10.74L-26 0L-44.61 -10.74A13 13 0 0 1 -31.61 -33.26Z" />
            </svg>
          </div>
          {" "}
          <a className="m-btn op__cta" href="#contact">
            <span className="m-btn__label">Book a visit</span>
            <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
        </div>
      </div>
      <div className="op__second">
        <div className="op__type">
          <h2 className="op__title2 m-text-2">
            <span className="op__line op__m1" style={{ '--len': "18" } as CSSProperties}>
              <span>Everything between</span>
            </span>
            {" "}
            <span className="op__line op__m2" style={{ '--len': "16" } as CSSProperties}>
              <span>the stopcock and</span>
            </span>
            {" "}
            <span className="op__line op__m3" style={{ '--len': "9" } as CSSProperties}>
              <span>the flue.</span>
            </span>
          </h2>
          <p className="op__tag2 m-text-3">Two trades, one engineer, one invoice.</p>
          <div className="op__sides">
            <div className="op__side">
              <span className="m-badge-2">Cold side</span>
              <p className="m-text-4">Taps, toilets, showers, leaks, stopcocks, water mains and hot water cylinders.</p>
            </div>
            <div className="op__side">
              <span className="m-badge-3">Hot side</span>
              <p className="m-text-4">Boilers, radiators, underfloor heating, heat pumps, flues and smart controls.</p>
            </div>
            {" "}
            <a className="m-link op__more m-text-4" href="#services">Every service, with prices</a>
          </div>
        </div>
      </div>
    </OpeningSection>
  );
}
