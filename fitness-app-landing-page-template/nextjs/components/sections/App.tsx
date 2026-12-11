/** app: a phone drawn in CSS with three app views (today's session, recovery score, coach chat) beside three notes on a timeline (animation: scene:app) */
export default function App() {
  return (
    <section id="app" className="l-panel m-surface" data-8b-section="app">
      <div className="m-notch">
        <h2 className="m-text-2" data-8b-motion="stretch">One screen,<br />whole week</h2>
      </div>
      <div className="ap-grid l-panel__body">
        <div className="ap-stage">
          <div className="ap-phone">
            <div className="ap-screen">
              <div className="ap-strip">
                <div className="ap-view">
                  <header>
                    <span className="m-text-4">Wednesday</span>
                    <span className="m-badge-3">Today</span>
                  </header>
                  <div className="ap-card">
                    <span className="m-text-4">Intervals</span>
                    <strong className="m-text-3">6 × 800 m</strong>
                    <span className="m-text">50 min · moderate</span>
                  </div>
                  <ol className="ap-steps">
                    <li>
                      <span>Warm-up jog</span>
                      <span>10 min</span>
                    </li>
                    <li>
                      <span>800 m fast, 400 m easy</span>
                      <span>×6</span>
                    </li>
                    <li>
                      <span>Cool-down</span>
                      <span>10 min</span>
                    </li>
                  </ol>
                  {" "}
                  <span className="m-btn ap-start">
                    <span className="m-btn__label">Start session</span>
                  </span>
                </div>
                <div className="ap-view">
                  <header>
                    <span className="m-text-4">This morning</span>
                    <span className="m-badge-3">Ready</span>
                  </header>
                  <div className="ap-ring">
                    <svg viewBox="0 0 120 120" aria-hidden="true">
                      <circle className="ap-ring__track" cx="60" cy="60" r="50" />
                      <circle className="ap-ring__value" cx="60" cy="60" r="50" pathLength="100" strokeDasharray="82 100" />
                    </svg>
                    <strong>82<small>Recovery</small></strong>
                  </div>
                  <ul className="ap-facts">
                    <li>
                      <span>Sleep</span>
                      <span>7 h 40</span>
                    </li>
                    <li>
                      <span>Resting heart rate</span>
                      <span>52 bpm</span>
                    </li>
                    <li>
                      <span>Legs</span>
                      <span>Fresh</span>
                    </li>
                  </ul>
                </div>
                <div className="ap-view">
                  <header>
                    <span className="ap-who">
                      <img className="m-avatar" src="https://images.unsplash.com/photo-1635862649934-4d7f4e46742b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZmVtYWxlJTIwcnVubmVyJTIwcG9ydHJhaXQlMjBzdHVkaW8lMjBsaWdodCUyMGJhY2tncm91bmR8ZW58MXwxfHx8MTc5MTIzMjE1Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" alt="" width="3827" height="4949" loading="lazy" />
                      <span className="m-text-4">Coach Ama</span>
                    </span>
                  </header>
                  <p className="ap-bubble">Rain all Saturday, so I moved your long run to Sunday morning.</p>
                  <p className="ap-bubble ap-bubble--me">Perfect. Can Friday be yoga instead of rest?</p>
                  <p className="ap-bubble">Done: 25 minutes, slow flow. Sleep well!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="ap-notes">
          <p className="ap-lead m-text-5">Everything Kurvo knows about your week fits on one screen, and it changes when you do.</p>
          <div className="ap-note is-on">
            <h3 className="m-text-3">Today's session</h3>
            <p className="m-text">Open the app and the session is already there, sized to the time you have, with every block explained.</p>
          </div>
          <div className="ap-note">
            <h3 className="m-text-3">Recovery score</h3>
            <p className="m-text">Sleep, resting heart rate and how your legs feel become one number that decides how hard today can be.</p>
          </div>
          <div className="ap-note">
            <h3 className="m-text-3">A coach in the chat</h3>
            <p className="m-text">A real coach reads your week and answers within hours, not a bot reciting tips.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
