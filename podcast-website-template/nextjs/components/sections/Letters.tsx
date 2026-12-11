/** letters: a pinned chat of three voice notes from listeners and three replies from shows (animation: scene:letters) */
export default function Letters() {
  return (
    <section id="letters" data-8b-section="letters">
      <div className="lt-grid">
        <div className="lt-head">
          <h2 className="m-text-3">Ask a show anything</h2>
          <p className="m-text-6">Leave a voice note in the app, up to a minute long. Every Friday the hosts answer the best ones on air, name and city included.</p>
          {" "}
          <a className="m-btn-3" href="/voice-note">
            <span className="m-btn__disc" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </span>
            <span className="m-btn__label">Send a voice note</span>
          </a>
        </div>
        <div className="lt-window">
          <ol className="lt-thread" data-8b-items=":scope > li">
            <li className="lt-msg lt-msg--in">
              <span className="lt-note" aria-hidden="true">
                <span className="lt-play" />
                <span className="lt-wave" />
              </span>
              <p className="m-text">Why do some bridges sing and others don’t?</p>
              <p className="m-text-5 lt-from">Marta, Ghent · 0:14</p>
            </li>
            <li className="lt-msg lt-msg--out">
              <p className="m-text">Shape and wind. Episode 41, minute twelve: we tuned one.</p>
              <p className="m-text-5 lt-from">Small Bridges</p>
            </li>
            <li className="lt-msg lt-msg--in">
              <span className="lt-note" aria-hidden="true">
                <span className="lt-play" />
                <span className="lt-wave" />
              </span>
              <p className="m-text">Can I bake sourdough at night without waking anyone?</p>
              <p className="m-text-5 lt-from">Theo, Leeds · 0:09</p>
            </li>
            <li className="lt-msg lt-msg--out">
              <p className="m-text">Yes. Swap the mixer for your hands and a towel over the bowl.</p>
              <p className="m-text-5 lt-from">Night Kitchen</p>
            </li>
            <li className="lt-msg lt-msg--in">
              <span className="lt-note" aria-hidden="true">
                <span className="lt-play" />
                <span className="lt-wave" />
              </span>
              <p className="m-text">What is the smallest moon we know of?</p>
              <p className="m-text-5 lt-from">Inês, Porto · 0:11</p>
            </li>
            <li className="lt-msg lt-msg--out">
              <p className="m-text">Still argued about. Friday’s episode is the argument.</p>
              <p className="m-text-5 lt-from">Odd Orbits</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
