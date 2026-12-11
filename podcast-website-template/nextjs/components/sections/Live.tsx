/** live: four live show dates in a list beside a photo of an audience */
export default function Live() {
  return (
    <section id="live" data-8b-section="live">
      <div className="lv-head">
        <h2 className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Gabble Live: shows with an audience that laughs back</h2>
        <p className="m-text-6">Four nights this winter. Two hosts, one stage, questions from the room and a recording that goes out the following week.</p>
      </div>
      <div className="lv-stage">
        <figure className="lv-photo">
          <img src="https://images.unsplash.com/photo-1677344297888-81f04aa12a60?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGF1ZGllbmNlJTIwc21hbGwlMjB0aGVhdGVyJTIwc3RhZ2V8ZW58MXwwfHx8MTc5MTMyMTk3OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=890&q=60" alt="A theatre audience laughing in their seats, in black and white" width="1600" height="1067" loading="lazy" />
        </figure>
        <ul className="lv-list" data-8b-items=":scope > li">
          <li className="lv-row" data-8b-motion="echo">
            <time className="lv-date" dateTime="2026-11-14">
              <span className="m-text-4">14</span>
              <span className="m-text-5">Nov</span>
            </time>
            <div className="lv-what">
              <h3 className="m-text-4">Small Bridges + Night Kitchen</h3>
              <p className="m-text-5">Lisbon · The Lantern Room</p>
            </div>
            <a className="m-link" href="/live/lisbon-november">
              <span className="m-link__label">Tickets</span>
              <span className="m-link__disc" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </li>
          <li className="lv-row" data-8b-motion="echo">
            <time className="lv-date" dateTime="2026-11-29">
              <span className="m-text-4">29</span>
              <span className="m-text-5">Nov</span>
            </time>
            <div className="lv-what">
              <h3 className="m-text-4">Odd Orbits, under a real sky</h3>
              <p className="m-text-5">Porto · Garage Nine</p>
            </div>
            <a className="m-link" href="/live/porto-november">
              <span className="m-link__label">Tickets</span>
              <span className="m-link__disc" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </li>
          <li className="lv-row" data-8b-motion="echo">
            <time className="lv-date" dateTime="2026-12-06">
              <span className="m-text-4">6</span>
              <span className="m-text-5">Dec</span>
            </time>
            <div className="lv-what">
              <h3 className="m-text-4">Side B: the vinyl night</h3>
              <p className="m-text-5">Madrid · Sala Norte</p>
            </div>
            <a className="m-link" href="/live/madrid-december">
              <span className="m-link__label">Tickets</span>
              <span className="m-link__disc" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </li>
          <li className="lv-row" data-8b-motion="echo">
            <time className="lv-date" dateTime="2026-12-19">
              <span className="m-text-4">19</span>
              <span className="m-text-5">Dec</span>
            </time>
            <div className="lv-what">
              <h3 className="m-text-4">The year in curiosities</h3>
              <p className="m-text-5">Lisbon · The Lantern Room</p>
            </div>
            <a className="m-link" href="/live/lisbon-december">
              <span className="m-link__label">Tickets</span>
              <span className="m-link__disc" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
