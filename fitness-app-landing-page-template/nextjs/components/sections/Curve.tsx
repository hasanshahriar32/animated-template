import type { CSSProperties } from 'react';

/** adaptive-plan: first screen: the h1, a lead, three cues as pills with a line each, a button, and a seven-day bar chart with a line over the bar tops (animation: scene:curve) */
export default function Curve() {
  return (
    <section id="curve" className="l-panel m-surface-2" data-8b-section="adaptive-plan">
      <h1 className="m-text-2 cv-title" data-8b-motion="stretch">Plans that<br />bend</h1>
      <div className="cv-grid l-panel__body">
        <div className="cv-copy">
          <p className="m-text-5">A week is never a straight line. Every morning Kurvo reads how you slept, how sore you are and how full your day looks, then bends the plan to fit.</p>
          <ul className="cv-cues" data-8b-items=":scope > li">
            <li>
              <span className="m-badge">Sleep</span>
              <p className="m-text">A short night moves the intervals to tomorrow.</p>
            </li>
            <li>
              <span className="m-badge">Soreness</span>
              <p className="m-text">Heavy legs turn a tempo run into mobility.</p>
            </li>
            <li>
              <span className="m-badge">Calendar</span>
              <p className="m-text">A 30-minute gap still gets a complete session.</p>
            </li>
          </ul>
          {" "}
          <a className="m-btn" href="#pricing">
            <span className="m-btn__label">Bend my week</span>
          </a>
        </div>
        <figure className="cv-chart">
          <ol className="cv-days" data-8b-items=":scope > li" data-8b-fixed="7">
            <li style={{ '--cv-h': ".53" } as CSSProperties}>
              <span className="cv-track">
                <span className="cv-bar" />
              </span>
              <span className="cv-day m-text-4">Mon</span>
              <span className="cv-name"><b>Strength</b>40 min</span>
            </li>
            <li className="is-easy" style={{ '--cv-h': ".4" } as CSSProperties}>
              <span className="cv-track">
                <span className="cv-bar" />
              </span>
              <span className="cv-day m-text-4">Tue</span>
              <span className="cv-name"><b>Easy run</b>30 min</span>
            </li>
            <li className="is-today" style={{ '--cv-h': ".67" } as CSSProperties}>
              <span className="cv-track">
                <span className="cv-bar" />
              </span>
              <span className="cv-day m-text-4">Wed · today</span>
              <span className="cv-name"><b>Intervals</b>50 min</span>
            </li>
            <li className="is-easy" style={{ '--cv-h': ".33" } as CSSProperties}>
              <span className="cv-track">
                <span className="cv-bar" />
              </span>
              <span className="cv-day m-text-4">Thu</span>
              <span className="cv-name"><b>Yoga</b>25 min</span>
            </li>
            <li className="is-rest" style={{ '--cv-h': ".06" } as CSSProperties}>
              <span className="cv-track">
                <span className="cv-bar" />
              </span>
              <span className="cv-day m-text-4">Fri</span>
              <span className="cv-name"><b>Rest</b>0 min</span>
            </li>
            <li style={{ '--cv-h': ".8" } as CSSProperties}>
              <span className="cv-track">
                <span className="cv-bar" />
              </span>
              <span className="cv-day m-text-4">Sat</span>
              <span className="cv-name"><b>Ride</b>60 min</span>
            </li>
            <li style={{ '--cv-h': "1" } as CSSProperties}>
              <span className="cv-track">
                <span className="cv-bar" />
              </span>
              <span className="cv-day m-text-4">Sun</span>
              <span className="cv-name"><b>Long run</b>75 min</span>
            </li>
          </ol>
          {" "}
          <svg className="cv-line" viewBox="0 0 700 400" preserveAspectRatio="none" aria-hidden="true">
            <polyline pathLength="100" points="50,188 150,240 250,132 350,268 450,376 550,80 650,0" />
          </svg>
          {" "}
          <figcaption className="cv-caption m-text-4">This week, bent around a late Tuesday and a long Sunday run. Bar height is minutes.</figcaption>
        </figure>
      </div>
    </section>
  );
}
