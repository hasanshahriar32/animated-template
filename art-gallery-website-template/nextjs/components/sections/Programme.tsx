/** programme: ledger of six nights with dates, titles, formats and rooms, beside a sticky arch window that shows a photo per night (animation: scene:programme) */
export default function Programme() {
  return (
    <section id="programme" data-8b-section="programme" aria-labelledby="programme-title">
      <div className="pg-head">
        <div className="pg-head__label">
          <p className="m-text-5">October – December 2026</p>
        </div>
        <div className="pg-head__main">
          <h2 className="m-text-4" id="programme-title" data-8b-motion="rise"><span className="m-text-4__ln">Six nights</span> <span className="m-text-4__ln m-text-4__b">to stay up for</span></h2>
          <p className="m-text">The rooms are open on every other night as well. These are the ones that change them: a film, two bodies on the floor, a garden of glass, a walk with the lights off.</p>
        </div>
      </div>
      <div className="pg-body">
        <div className="pg-window">
          <div className="pg-window__in">
            <div className="m-arch pg-arch" data-8b-items=":scope > img" data-8b-fixed="6">
              <img src="https://images.unsplash.com/photo-1707008441301-bc50ee81509c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2luZW1hdGljJTIwZmlsbSUyMHN0aWxsJTIwbmlnaHR8ZW58MXwwfHx8MTc5MTIzNjM5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" alt="A man walking out of a lit cinema entrance at night" width="900" height="600" loading="lazy" />
              {" "}
              <img src="https://images.unsplash.com/photo-1651329893470-aa2708fccb33?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y29udGVtcG9yYXJ5JTIwZGFuY2UlMjBwZXJmb3JtYW5jZSUyMHN0YWdlJTIwZGFya3xlbnwxfDF8fHwxNzkxMjM2MzgxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="A dancer kneeling on a dark stage in blue light" width="600" height="900" loading="lazy" />
              {" "}
              <img src="https://images.unsplash.com/photo-1786333654579-9db283fc3935?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bXVzZXVtJTIwZXhoaWJpdGlvbiUyMGRhcmslMjByb29tJTIwbGlnaHQlMjBpbnN0YWxsYXRpb258ZW58MXwwfHx8MTc5MTIzNjM3OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" alt="Glowing glass spheres hanging in the dark" width="900" height="600" loading="lazy" />
              {" "}
              <img src="https://images.unsplash.com/photo-1787661403706-3a5569d30c79?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29udGVtcG9yYXJ5JTIwZGFuY2UlMjBwZXJmb3JtYW5jZSUyMHN0YWdlJTIwZGFya3xlbnwxfDF8fHwxNzkxMjM2MzgxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="An aerial performer wrapped in red silk above a dark stage" width="600" height="900" loading="lazy" />
              {" "}
              <img src="https://images.unsplash.com/photo-1760662400269-e7161cb48edf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c2N1bHB0dXJlJTIwZ2FsbGVyeSUyMGRyYW1hdGljJTIwbGlnaHR8ZW58MXwxfHx8MTc5MTIzNjM4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="Silhouettes of visitors walking through a dim museum room" width="600" height="900" loading="lazy" />
              {" "}
              <img src="https://images.unsplash.com/photo-1585439196022-d84c935c137f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29udGVtcG9yYXJ5JTIwZGFuY2UlMjBwZXJmb3JtYW5jZSUyMHN0YWdlJTIwZGFya3xlbnwxfDF8fHwxNzkxMjM2MzgxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="Two dancers lifting each other on a dark stage" width="600" height="900" loading="lazy" />
            </div>
            <p className="m-text-2">Photographs from earlier seasons</p>
          </div>
        </div>
        <ol className="pg-list" data-8b-items=":scope > .pg-row">
          <li className="pg-row" data-8b-motion="rule">
            <p className="m-text-5">
              <time dateTime="2026-10-16T00:00">Fri 16 Oct · 00:00</time>
            </p>
            <h3 className="m-text-8">Headlights</h3>
            <p className="m-text-2">Midnight screening · Projection Hall</p>
            <a className="m-link" href="#screening">
              <span className="m-link__label">Details</span>
              <svg className="m-link__icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 3 3 13M3 5.5V13h7.5" />
              </svg>
            </a>
          </li>
          <li className="pg-row" data-8b-motion="rule">
            <p className="m-text-5">
              <time dateTime="2026-10-24T22:00">Sat 24 Oct · 22:00</time>
            </p>
            <h3 className="m-text-8">Floorwork</h3>
            <p className="m-text-2">Performance by Ruben Hale · The Long Hall</p>
            <a className="m-link" href="#pass">
              <span className="m-link__label">Book</span>
              <svg className="m-link__icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 3 3 13M3 5.5V13h7.5" />
              </svg>
            </a>
          </li>
          <li className="pg-row" data-8b-motion="rule">
            <p className="m-text-5">
              <time dateTime="2026-11-05T21:00">Thu 5 Nov · 21:00</time>
            </p>
            <h3 className="m-text-8">Glass Garden</h3>
            <p className="m-text-2">Installation opening · Amber Hall</p>
            <a className="m-link" href="#pass">
              <span className="m-link__label">Book</span>
              <svg className="m-link__icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 3 3 13M3 5.5V13h7.5" />
              </svg>
            </a>
          </li>
          <li className="pg-row" data-8b-motion="rule">
            <p className="m-text-5">
              <time dateTime="2026-11-13T23:00">Fri 13 Nov · 23:00</time>
            </p>
            <h3 className="m-text-8">Red Silk</h3>
            <p className="m-text-2">Aerial performance · The Red Room</p>
            <a className="m-link" href="#pass">
              <span className="m-link__label">Book</span>
              <svg className="m-link__icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 3 3 13M3 5.5V13h7.5" />
              </svg>
            </a>
          </li>
          <li className="pg-row" data-8b-motion="rule">
            <p className="m-text-5">
              <time dateTime="2026-11-28T21:30">Sat 28 Nov · 21:30</time>
            </p>
            <h3 className="m-text-8">Walk in the Dark</h3>
            <p className="m-text-2">Torch-lit late view · The Stone Corridor</p>
            <a className="m-link" href="#pass">
              <span className="m-link__label">Book</span>
              <svg className="m-link__icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 3 3 13M3 5.5V13h7.5" />
              </svg>
            </a>
          </li>
          <li className="pg-row" data-8b-motion="rule">
            <p className="m-text-5">
              <time dateTime="2026-12-11T22:00">Fri 11 Dec · 22:00</time>
            </p>
            <h3 className="m-text-8">Duet for Two Lamps</h3>
            <p className="m-text-2">Dance · The Long Hall</p>
            <a className="m-link" href="#pass">
              <span className="m-link__label">Book</span>
              <svg className="m-link__icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 3 3 13M3 5.5V13h7.5" />
              </svg>
            </a>
          </li>
        </ol>
        {" "}
        <span className="pg-dot" aria-hidden="true" />
      </div>
    </section>
  );
}
