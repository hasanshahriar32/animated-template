/** rooms: "Two rooms, one booth": two photo windows turned in perspective with a description and a row of facts each */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms" aria-labelledby="rooms-title">
      <div className="rooms__head">
        <h2 className="m-text-3" id="rooms-title">Two rooms,<br />one booth</h2>
        <p className="m-text-7">A big hall with a balcony and a small room behind the bar, both fed from the same projection booth.</p>
      </div>
      <div className="m-perf rooms__perf" data-8b-motion="advance" aria-hidden="true">
        <i className="m-perf__track" />
      </div>
      <div className="rooms__grid">
        <article className="rooms__room">
          <div className="m-window rooms__window" data-8b-motion="keystone">
            <div className="m-window__pane">
              <img src="https://images.unsplash.com/photo-1760170437237-a3654545ab4c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNpbmVtYSUyMGF1ZGllbmNlJTIwZGFya3xlbnwxfDB8fHwxNzkxNDA1MDEyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" alt="The big hall: rows of seats under a lit proscenium" width="1600" height="1153" loading="lazy" />
            </div>
          </div>
          <h3 className="m-text-4">Screen One</h3>
          <p className="m-text">A 1938 hall with a raked floor and a balcony, restored in 2019. A nine-metre screen and the original seats, re-sprung.</p>
          <ul className="m-pillrow rooms__facts" data-8b-items=":scope > .m-pillrow__item" data-8b-motion="lift">
            <li className="m-pillrow__item m-text-6">140 seats</li>
            <li className="m-pillrow__sep" aria-hidden="true">//</li>
            <li className="m-pillrow__item m-text-6">35mm</li>
            <li className="m-pillrow__sep" aria-hidden="true">//</li>
            <li className="m-pillrow__item m-text-6">Balcony</li>
          </ul>
        </article>
        <article className="rooms__room">
          <div className="m-window rooms__window" data-8b-motion="keystone">
            <div className="m-window__pane">
              <img src="https://images.unsplash.com/photo-1687773448285-50ee470e5583?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bW92aWUlMjB0aGVhdGVyJTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwxfDB8fHwxNzkxNDA1MDE0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=730&amp;q=60" alt="The small room: a few rows of seats facing a curtained screen" width="1600" height="1067" loading="lazy" />
            </div>
          </div>
          <h3 className="m-text-4">Screen Two</h3>
          <p className="m-text">Our small room behind the bar, with sofas, side tables and a curtain we still open by hand before every film.</p>
          <ul className="m-pillrow rooms__facts" data-8b-items=":scope > .m-pillrow__item" data-8b-motion="lift">
            <li className="m-pillrow__item m-text-6">48 seats</li>
            <li className="m-pillrow__sep" aria-hidden="true">//</li>
            <li className="m-pillrow__item m-text-6">Sofas</li>
            <li className="m-pillrow__sep" aria-hidden="true">//</li>
            <li className="m-pillrow__item m-text-6">Captions</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
