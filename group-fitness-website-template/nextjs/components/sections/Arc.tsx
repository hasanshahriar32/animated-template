/** arc: a held screen where an orange sun rides an intensity curve while four phases light up (animation: scene:arc) */
export default function Arc() {
  return (
    <section id="arc" data-8b-section="arc" aria-labelledby="arc-title">
      <div className="arc__stage">
        <div className="arc__head">
          <h2 className="m-text-2" id="arc-title">The fifty-minute arc</h2>
          <p className="m-text-5">Whatever the class and whatever the music, every hour at Highkick has the same shape, so you always know how much is left in the tank.</p>
        </div>
        <div className="arc__graph" aria-hidden="true">
          <svg viewBox="0 0 1000 360" focusable="false">
            {" "}
            <path className="arc__base" d="M0 340H1000" />
            {" "}
            <path className="arc__line" d="M0 320C80 318 140 270 200 240S380 120 500 92C560 78 600 40 650 58S740 40 800 70C880 110 930 280 1000 312" />
            {" "}
          </svg>
          {" "}
          <span className="arc__sun" />
        </div>
        <ol className="arc__phases" data-8b-items=":scope > .arc__phase" data-8b-fixed="4">
          <li className="arc__phase">
            <p className="m-text-3">0–10 min</p>
            <h3 className="m-text-2">Warm-up</h3>
            <p className="m-text">Marching, step-touches, big arm circles. Your heart rate climbs slowly.</p>
          </li>
          <li className="arc__phase">
            <p className="m-text-3">10–25 min</p>
            <h3 className="m-text-2">Build</h3>
            <p className="m-text">The combinations stack up: four moves, then eight, then the whole routine.</p>
          </li>
          <li className="arc__phase">
            <p className="m-text-3">25–40 min</p>
            <h3 className="m-text-2">Peak</h3>
            <p className="m-text">The chorus: top tempo, biggest moves, the song everyone shouts.</p>
          </li>
          <li className="arc__phase">
            <p className="m-text-3">40–50 min</p>
            <h3 className="m-text-2">Cool-down</h3>
            <p className="m-text">Slow tracks, long stretches and one last big breath together.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
