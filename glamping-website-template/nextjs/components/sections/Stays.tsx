/** stays: four stay windows, each with a frosted spec card gliding across the photo (animation: scene:stays) */
export default function Stays() {
  return (
    <section id="stays" data-8b-section="stays" aria-labelledby="stays-title">
      <div className="stays__head">
        <h2 className="m-text-3" id="stays-title" data-8b-motion="rise" data-8b-enter="86%" data-8b-split="lines">Four Ways To<br /> Sleep Outside</h2>
        <p className="m-text-6">Every roof is built to be looked through. Beds face the glass, lamps sit low, and the heating works on the coldest night of the year.</p>
      </div>
      <ul className="stays__list" data-8b-items=":scope > li">
        <li className="stay">
          <div className="m-frame stay__frame">
            <img src="https://images.unsplash.com/photo-1549278347-3bad8ad0c29b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fG1vZGVybiUyMGNhYmluJTIwbmlnaHQlMjBsaWdodHN8ZW58MXwwfHx8MTc5MTQxMzI3OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60" alt="A black cabin with a lit glass corner among snowy pines at night" width="1600" height="1067" loading="lazy" />
          </div>
          <article className="m-surface-2 stay__card">
            <div className="stay__top">
              <h3 className="stay__name">Rim Cabin</h3>
              <p className="stay__price"><strong>$310</strong> <span className="m-text-5">a night</span></p>
            </div>
            <p className="m-text-5">Black timber, one wall of glass</p>
            <p className="m-text">Long and low against the snow, with the bed facing the glass. Wood stove, rain shower and a deep bath by the window.</p>
            <ul className="stay__specs" data-8b-items=":scope > li">
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
                </svg>
                <span>34 m² inside</span>
              </li>
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3 19c0-3.3 2.7-5 6-5s6 1.7 6 5M16 5.5a3 3 0 0 1 0 5M18 14c2 .6 3 2.2 3 5" />
                </svg>
                <span>Sleeps 2</span>
              </li>
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21c-3.3 0-6-2.4-6-5.6 0-3.6 3.4-5.2 3.4-9.4 2.8 1.6 4.2 3.8 4.2 6 1-.6 1.6-1.6 1.8-2.8 1.6 1.6 2.6 3.6 2.6 6.2 0 3.2-2.7 5.6-6 5.6z" />
                </svg>
                <span>Wood stove</span>
              </li>
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 4 0" />
                </svg>
                <span>Deep bath</span>
              </li>
            </ul>
            {" "}
            <a className="m-link" href="#contact">Ask for dates</a>
          </article>
        </li>
        <li className="stay">
          <div className="m-frame stay__frame">
            <img srcSet="https://images.unsplash.com/photo-1783696521772-e3ba2c4ef0b5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60 1020w, https://images.unsplash.com/photo-1783696521772-e3ba2c4ef0b5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60 1290w" sizes="(max-width: 767px) 340px, 101vw" src="https://images.unsplash.com/photo-1783696521772-e3ba2c4ef0b5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60" alt="A geodesic glass dome with a bed inside, glowing at night" width="1600" height="1067" loading="lazy" />
          </div>
          <article className="m-surface-2 stay__card">
            <div className="stay__top">
              <h3 className="stay__name">Glass Dome</h3>
              <p className="stay__price"><strong>$260</strong> <span className="m-text-5">a night</span></p>
            </div>
            <p className="m-text-5">Geodesic frame, clear roof panels</p>
            <p className="m-text">The sky is the ceiling. Curtains close the lower panels for privacy; the upper ones stay open all night, right above the pillow.</p>
            <ul className="stay__specs" data-8b-items=":scope > li">
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
                </svg>
                <span>28 m² inside</span>
              </li>
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3 19c0-3.3 2.7-5 6-5s6 1.7 6 5M16 5.5a3 3 0 0 1 0 5M18 14c2 .6 3 2.2 3 5" />
                </svg>
                <span>Sleeps 2</span>
              </li>
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
                </svg>
                <span>Telescope</span>
              </li>
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" />
                </svg>
                <span>King bed</span>
              </li>
            </ul>
            {" "}
            <a className="m-link" href="#contact">Ask for dates</a>
          </article>
        </li>
        <li className="stay">
          <div className="m-frame stay__frame">
            <img srcSet="https://images.unsplash.com/photo-1762255126293-7bd86413780d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60 1020w, https://images.unsplash.com/photo-1762255126293-7bd86413780d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60 1290w" sizes="(max-width: 767px) 340px, 101vw" src="https://images.unsplash.com/photo-1762255126293-7bd86413780d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60" alt="Inside a curved shell pod, a red sofa facing a long panoramic window" width="1600" height="1067" loading="lazy" />
          </div>
          <article className="m-surface-2 stay__card">
            <div className="stay__top">
              <h3 className="stay__name">Shell Pod</h3>
              <p className="stay__price"><strong>$240</strong> <span className="m-text-5">a night</span></p>
            </div>
            <p className="m-text-5">A curved shell with one long window</p>
            <p className="m-text">A smooth white shell turned to the flattest horizon we could find. The window wraps the whole front, so the bed sees from edge to edge.</p>
            <ul className="stay__specs" data-8b-items=":scope > li">
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
                </svg>
                <span>22 m² inside</span>
              </li>
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3 19c0-3.3 2.7-5 6-5s6 1.7 6 5M16 5.5a3 3 0 0 1 0 5M18 14c2 .6 3 2.2 3 5" />
                </svg>
                <span>Sleeps 2</span>
              </li>
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12c3-4 6-6 9-6s6 2 9 6c-3 4-6 6-9 6s-6-2-9-6z" />
                </svg>
                <span>180° window</span>
              </li>
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 16h18M5 16V9h14v7M3 16v3M21 16v3" />
                </svg>
                <span>Terrace</span>
              </li>
            </ul>
            {" "}
            <a className="m-link" href="#contact">Ask for dates</a>
          </article>
        </li>
        <li className="stay">
          <div className="m-frame stay__frame">
            <img srcSet="https://images.unsplash.com/photo-1774013710285-1456e49581f7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60 1020w, https://images.unsplash.com/photo-1774013710285-1456e49581f7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60 1290w" sizes="(max-width: 767px) 340px, 101vw" src="https://images.unsplash.com/photo-1774013710285-1456e49581f7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60" alt="A canvas suite at night, a lamp and a bottle on the bedside table" width="1600" height="1067" loading="lazy" />
          </div>
          <article className="m-surface-2 stay__card">
            <div className="stay__top">
              <h3 className="stay__name">Canvas Suite</h3>
              <p className="stay__price"><strong>$190</strong> <span className="m-text-5">a night</span></p>
            </div>
            <p className="m-text-5">Heavy canvas on a timber deck</p>
            <p className="m-text">The warmest way to sleep in a tent: a real bed, a stove, thick rugs and a second room for children. The flap rolls up towards the rim.</p>
            <ul className="stay__specs" data-8b-items=":scope > li">
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
                </svg>
                <span>40 m² inside</span>
              </li>
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3 19c0-3.3 2.7-5 6-5s6 1.7 6 5M16 5.5a3 3 0 0 1 0 5M18 14c2 .6 3 2.2 3 5" />
                </svg>
                <span>Sleeps 4</span>
              </li>
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21c-3.3 0-6-2.4-6-5.6 0-3.6 3.4-5.2 3.4-9.4 2.8 1.6 4.2 3.8 4.2 6 1-.6 1.6-1.6 1.8-2.8 1.6 1.6 2.6 3.6 2.6 6.2 0 3.2-2.7 5.6-6 5.6z" />
                </svg>
                <span>Tent stove</span>
              </li>
              <li className="m-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" />
                </svg>
                <span>Two rooms</span>
              </li>
            </ul>
            {" "}
            <a className="m-link" href="#contact">Ask for dates</a>
          </article>
        </li>
      </ul>
    </section>
  );
}
