/** visits: five trunk-show cities with dates; a gold stamp rolls down beside the list and stamps each city (animation: scene:visits-stamp) */
export default function Visits() {
  return (
    <section id="visits" className="vs" data-8b-section="visits">
      <div className="u-head vs-head">
        <h2 className="m-text-5" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">We travel with the cloth</h2>
        <div>
          <p className="m-text">Twice a year we pack the bunches and bring the fittings to you. Book an hour: the first measure happens on the spot, and later fittings follow on our next visit or in Edinburgh.</p>
        </div>
      </div>
      <div className="vs-body">
        <ol className="vs-list" data-8b-items=":scope > .vs-item">
          <li className="vs-item">
            <span className="m-spark vs-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <h3 className="m-text-5 vs-city">London</h3>
            <p className="m-text-7 vs-when">Mayfair · 4–6 November</p>
            <a className="m-link vs-book" href="#contact">Book a slot<span className="u-sr"> in London</span></a>
          </li>
          <li className="vs-item">
            <span className="m-spark vs-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <h3 className="m-text-5 vs-city">Manchester</h3>
            <p className="m-text-7 vs-when">Spinningfields · 13–14 November</p>
            <a className="m-link vs-book" href="#contact">Book a slot<span className="u-sr"> in Manchester</span></a>
          </li>
          <li className="vs-item">
            <span className="m-spark vs-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <h3 className="m-text-5 vs-city">Copenhagen</h3>
            <p className="m-text-7 vs-when">Indre By · 21–22 November</p>
            <a className="m-link vs-book" href="#contact">Book a slot<span className="u-sr"> in Copenhagen</span></a>
          </li>
          <li className="vs-item">
            <span className="m-spark vs-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <h3 className="m-text-5 vs-city">New York</h3>
            <p className="m-text-7 vs-when">Upper East Side · 2–5 December</p>
            <a className="m-link vs-book" href="#contact">Book a slot<span className="u-sr"> in New York</span></a>
          </li>
          <li className="vs-item">
            <span className="m-spark vs-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <h3 className="m-text-5 vs-city">Glasgow</h3>
            <p className="m-text-7 vs-when">Merchant City · 15–16 January</p>
            <a className="m-link vs-book" href="#contact">Book a slot<span className="u-sr"> in Glasgow</span></a>
          </li>
        </ol>
        <div className="vs-roller">
          <div className="m-stamp" aria-hidden="true">
            <span className="m-stamp__face" />
            <svg className="m-stamp__ring" viewBox="0 0 120 120">
              <path id="stamp-ring-2" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0" fill="none" />
              <text>
                <textPath href="#stamp-ring-2" textLength="268" lengthAdjust="spacing">Haldane · On tour · Haldane ·</textPath>
              </text>
            </svg>
            <span className="m-spark m-stamp__mark">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
