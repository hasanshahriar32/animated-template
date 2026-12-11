import type { CSSProperties } from 'react';

/** arrival: a road photo with a frosted three-step route card and a shuttle note */
export default function Arrival() {
  return (
    <section id="arrival" data-8b-section="arrival" aria-labelledby="arrival-title">
      <div className="arrival__head">
        <h2 className="m-text-3" id="arrival-title" data-8b-motion="rise" data-8b-enter="86%" data-8b-split="lines">The Last<br /> Six Miles</h2>
        <p className="m-text-6">Every ridge is a drive from a small airport and a short stretch of gravel from the last paved road. Leave the city by lunch and you are on the deck before the light goes.</p>
      </div>
      <div className="arrival__stage">
        <div className="m-frame arrival__frame" data-8b-motion="horizon" data-8b-enter="86%">
          <img src="https://images.unsplash.com/photo-1617914373988-caa09cb61ca3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z3JhdmVsJTIwcm9hZCUyMGRlc2VydCUyMG1vdW50YWluc3xlbnwxfDB8fHwxNzkxNDEzNjA4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1070&amp;q=60" alt="An empty two-lane road curving towards a snow-capped range in the evening" width="1600" height="1067" loading="lazy" />
        </div>
        <div className="arrival__side">
          <ol className="m-surface arrival__route" data-8b-motion="frost" data-8b-items=":scope > li" style={{ '--frost-translate-x-from': "56px" } as CSSProperties} data-8b-enter="86%">
            <li className="arrival__leg">
              <span className="arrival__step">1</span>
              <h3 className="m-text-4">Fly in small</h3>
              <p className="m-text">Reno, Las Vegas, St. George or Flagstaff, depending on the ridge. Any car will do; four-wheel drive only from December to March.</p>
            </li>
            <li className="arrival__leg">
              <span className="arrival__step">2</span>
              <h3 className="m-text-4">Take the two-lane road</h3>
              <p className="m-text">Two to four hours of open highway. Fill the tank in the last town; we send you its name and its best pie.</p>
            </li>
            <li className="arrival__leg">
              <span className="arrival__step">3</span>
              <h3 className="m-text-4">Six miles of gravel</h3>
              <p className="m-text">Graded, slow and beautiful. Your host meets you at the gate and brings your bags up on a cart.</p>
            </li>
          </ol>
          <div className="arrival__note" data-8b-motion="frost" style={{ '--frost-translate-x-from': "56px" } as CSSProperties} data-8b-enter="86%">
            <p className="m-text">No car? The shuttle leaves the last town at 2 pm on Fridays and Sundays.</p>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">
                <span className="m-btn__text">Book a seat</span>
              </span>
              <span className="m-btn__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
