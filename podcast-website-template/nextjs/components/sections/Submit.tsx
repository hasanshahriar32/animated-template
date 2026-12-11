/** submit: three numbered steps along a looped line; an orange chevron disc rides the line as you scroll (animation: scene:submit) */
export default function Submit() {
  return (
    <section id="submit" data-8b-section="submit">
      <div className="sb-head">
        <h2 className="m-text-3">Add your podcast in three steps</h2>
        <p className="m-text-6">We take about one show in five. Not for polish: for curiosity you can hear.</p>
        {" "}
        <a data-8b-placeholder="email" className="m-btn" href="mailto:pitch@gabble.example">
          <span className="m-btn__disc" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </span>
          <span className="m-btn__label">Send a pilot</span>
        </a>
      </div>
      <div className="sb-path">
        <svg className="sb-line" viewBox="0 0 1200 160" aria-hidden="true">
          <path pathLength="1" d="M-20 80C80 80 140 80 200 80C320 80 440 80 445 50C450 20 395 15 385 40C375 65 410 90 460 85C520 80 560 80 600 80C720 80 840 80 845 50C850 20 795 15 785 40C775 65 810 90 860 85C920 80 960 80 1000 80C1080 80 1160 80 1220 80" />
        </svg>
        {" "}
        <span className="sb-rail" aria-hidden="true" />
        {" "}
        <span className="sb-marker" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M6 6l6 6-6 6M12 6l6 6-6 6" />
          </svg>
        </span>
        {" "}
        <ol className="sb-steps" data-8b-items=":scope > li" data-8b-fixed="3">
          <li className="sb-step">
            <span className="sb-num" aria-hidden="true">
              <span className="sb-fill" />
              <span className="m-text-7 sb-digit">1</span>
            </span>
            <div className="sb-text">
              <h3 className="m-text-7">Send a pilot</h3>
              <p className="m-text">One episode, any length, recorded on whatever you have. A phone is fine.</p>
            </div>
          </li>
          <li className="sb-step">
            <span className="sb-num" aria-hidden="true">
              <span className="sb-fill" />
              <span className="m-text-7 sb-digit">2</span>
            </span>
            <div className="sb-text">
              <h3 className="m-text-7">We listen to all of it</h3>
              <p className="m-text">Two editors listen within ten days and write back either way, with notes.</p>
            </div>
          </li>
          <li className="sb-step">
            <span className="sb-num" aria-hidden="true">
              <span className="sb-fill" />
              <span className="m-text-7 sb-digit">3</span>
            </span>
            <div className="sb-text">
              <h3 className="m-text-7">Launch together</h3>
              <p className="m-text">Studio time, artwork, a producer for the first season and 70% of Plus income.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
