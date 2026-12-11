import type { CSSProperties } from 'react';

/** monthly-challenge: a monthly 100 km challenge: a route with five checkpoints and rewards, a photo with an arched top and a lime join button (animation: scene:challenge) */
export default function Challenge() {
  return (
    <section id="challenge" className="l-panel m-surface-4" data-8b-section="monthly-challenge">
      <div className="m-notch">
        <h2 className="m-text-2" data-8b-motion="stretch">The October<br />hundred</h2>
      </div>
      <div className="ch-grid l-panel__body">
        <div className="ch-main">
          <p className="ch-lead m-text-5">Run, ride or walk 100 km this month with 18,000 members. Every checkpoint unlocks something you can actually use.</p>
          <div className="ch-map">
            <svg className="ch-svg--wide" viewBox="0 0 700 360" aria-hidden="true">
              <path className="ch-ghost" d="M30,300 C51.7,271.7 115,138.3 160,130 C205,121.7 253.3,255 300,250 C346.7,245 395,103.3 440,100 C485,96.7 530,235 570,230 C610,225 661.7,96.7 680,70" />
              <path className="ch-route" pathLength="100" d="M30,300 C51.7,271.7 115,138.3 160,130 C205,121.7 253.3,255 300,250 C346.7,245 395,103.3 440,100 C485,96.7 530,235 570,230 C610,225 661.7,96.7 680,70" />
            </svg>
            {" "}
            <svg className="ch-svg--tall" viewBox="0 0 64 600" preserveAspectRatio="none" aria-hidden="true">
              <path className="ch-ghost" d="M32,10 C35.3,30 55.3,90 52,130 C48.7,170 12,210 12,250 C12,290 52,330 52,370 C52,410 15.3,453.3 12,490 C8.7,526.7 28.7,573.3 32,590" />
              <path className="ch-route" pathLength="100" d="M32,10 C35.3,30 55.3,90 52,130 C48.7,170 12,210 12,250 C12,290 52,330 52,370 C52,410 15.3,453.3 12,490 C8.7,526.7 28.7,573.3 32,590" />
            </svg>
            {" "}
            <ol className="ch-points" data-8b-items=":scope > li" data-8b-fixed="5">
              <li className="is-up" style={{ '--ch-x': "22.86%", '--ch-y': "36.11%" } as CSSProperties}>
                <b>20 km</b>
                <span>Finisher badge on your profile</span>
              </li>
              <li style={{ '--ch-x': "42.86%", '--ch-y': "69.44%" } as CSSProperties}>
                <b>40 km</b>
                <span>A free live class pass</span>
              </li>
              <li className="is-up" style={{ '--ch-x': "62.86%", '--ch-y': "27.78%" } as CSSProperties}>
                <b>60 km</b>
                <span>Form review from a coach</span>
              </li>
              <li style={{ '--ch-x': "81.43%", '--ch-y': "63.89%" } as CSSProperties}>
                <b>80 km</b>
                <span>20% off running shoes</span>
              </li>
              <li className="is-end" style={{ '--ch-x': "97.14%", '--ch-y': "19.44%" } as CSSProperties}>
                <b>100 km</b>
                <span>The October tee, posted free</span>
              </li>
            </ol>
            {" "}
            <span className="ch-dot" aria-hidden="true" />
          </div>
        </div>
        <div className="ch-side">
          <figure className="ch-photo">
            <img src="https://images.unsplash.com/photo-1726195221456-7e104a23bbff?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHJ1bm5pbmclMjB0cmFjayUyMGF0aGxldGV8ZW58MXwwfHx8MTc5MTIzMjM3M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="Runner in mid-stride on a track at night" width="6000" height="4000" loading="lazy" />
          </figure>
          {" "}
          <a className="m-btn-2" href="#get-app">
            <span className="m-btn__label">Join the hundred</span>
          </a>
        </div>
      </div>
    </section>
  );
}
