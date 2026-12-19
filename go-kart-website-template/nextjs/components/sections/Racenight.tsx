/** racenight: a yellow stadium ring with a marker lapping it while a four sided cube in the centre turns through the four sessions of a race night (demo: Briefing, Practice, Qualifying, Race) (animation: scene:racenight) */
export default function Racenight() {
  return (
    <section id="racenight" className="rn" data-8b-section="racenight" aria-labelledby="racenight-title">
      <div className="rn__head wrap">
        <h2 className="m-text-2" id="racenight-title">A race night in four sessions</h2>
        <div className="rn__aside">
          <p className="m-text">Grand Prix nights run every Friday and Saturday from 7pm: twelve drivers, one grid, a podium at the end.</p>
          {" "}
          <a className="m-btn" href="#prices">
            <span className="m-btn__label">See Grand Prix</span>
          </a>
        </div>
      </div>
      <div className="rn__track">
        <div className="rn__stage">
          <div className="rn__ring">
            <span className="rn__marker" aria-hidden="true" />
            {" "}
            <ol className="rn__cube" data-8b-items="" data-8b-fixed="4">
              <li className="rn__face m-surface">
                <p className="m-text-4">Session 1 · 15 minutes</p>
                <h3 className="rn__title m-text-2">Briefing</h3>
                <p className="m-text">Flags, the racing line and the one rule of the chicane: brake in a straight line.</p>
              </li>
              <li className="rn__face m-surface">
                <p className="m-text-4">Session 2 · 10 minutes</p>
                <h3 className="rn__title m-text-2">Practice</h3>
                <p className="m-text">Learn the circuit at your own pace. Times count for nothing yet; mistakes are free.</p>
              </li>
              <li className="rn__face m-surface">
                <p className="m-text-4">Session 3 · 10 minutes</p>
                <h3 className="rn__title m-text-2">Qualifying</h3>
                <p className="m-text">One fast lap sets your place on the grid. The board shows it the moment you cross the line.</p>
              </li>
              <li className="rn__face m-surface">
                <p className="m-text-4">Session 4 · 15 laps</p>
                <h3 className="rn__title m-text-2">Race</h3>
                <p className="m-text">Rolling start, lights out, fifteen laps. Podium and a results sheet for every driver.</p>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
