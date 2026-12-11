/** opening: one screen: tonight's film title with three pills, a wide photo window, door and show times, credits, ticket price and Book a seat button (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-label="Halide cinema">
      <div className="opening__tonight">
        <div className="opening__tonight-head">
          <h1 className="m-text-3" id="opening-title">Waltz for an Empty Flat</h1>
          <ul className="opening__meta m-text-5" data-8b-items=":scope > li">
            <li>Tonight</li>
            <li>Screen One</li>
            <li>35mm print</li>
          </ul>
        </div>
        <div className="m-window opening__screen">
          <div className="m-window__pane">
            <img fetchPriority="high" srcSet="https://images.unsplash.com/photo-1652108993448-f37712676589?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHdvbWFuJTIwd2luZG93JTIwbGlnaHR8ZW58MXwwfHx8MTc5MTQwNTA1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60 570w, https://images.unsplash.com/photo-1652108993448-f37712676589?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHdvbWFuJTIwd2luZG93JTIwbGlnaHR8ZW58MXwwfHx8MTc5MTQwNTA1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60 1200w" sizes="(max-width: 767px) 190px, 94vw" src="https://images.unsplash.com/photo-1652108993448-f37712676589?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHdvbWFuJTIwd2luZG93JTIwbGlnaHR8ZW58MXwwfHx8MTc5MTQwNTA1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" alt="A woman dances alone in front of a tall window in an empty flat" width="1600" height="1280" />
            {" "}
            <i className="m-window__shade" aria-hidden="true" />
          </div>
        </div>
        <div className="opening__tonight-tiles">
          <div className="m-surface-2">
            <p className="m-text-4">Doors 19:00</p>
            <p className="m-text-5">Film at 19:30, no adverts first</p>
          </div>
          <div className="m-surface">
            <p className="m-text-4">Ines Halloran, 2025</p>
            <p className="m-text-5">98 min · 12A · in French with subtitles</p>
          </div>
          <div className="m-surface-4 opening__book">
            <div>
              <p className="m-text-4">£11</p>
              <p className="m-text-5">Members £6</p>
            </div>
            {" "}
            <a className="m-btn-2" href="#programme">
              <span className="m-btn-2__label">Book a seat</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
