/** opening: one statement as the h1 over a full-screen field photo, with a short paragraph, a button and a link on a card (animation: scene:opening-turn) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-ground" aria-hidden="true">
        <div className="op-ground__hold">
          <img className="op-ground__img" src="https://images.unsplash.com/photo-1785125048359-c7d4ea464c2e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZmFybSUyMGZpZWxkJTIwcm93cyUyMHNreXxlbnwxfDB8fHwxNzkxNDEwNzA4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" fetchPriority="low" decoding="async" />
        </div>
      </div>
      <div className="op-second">
        <h1 className="m-text-3 op-second__title" id="opening-title">Every box starts as a row in somebody's field.</h1>
        <div className="op-slip m-surface">
          <p className="m-text">We keep no warehouse. We keep a list of growers, a few electric vans and a timetable that starts at five in the morning.</p>
          <div className="op-actions">
            <a className="m-btn-2" href="#boxes">
              <span className="m-btn-2__label">Build your box</span>
              <svg className="m-btn-2__star" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
                <g fill="currentColor">
                  <rect x="-100" y="-19" width="200" height="38" />
                  <rect x="-100" y="-19" width="200" height="38" transform="rotate(60)" />
                  <rect x="-100" y="-19" width="200" height="38" transform="rotate(120)" />
                </g>
              </svg>
            </a>
            <a className="m-link" href="#growers">Meet the growers</a>
          </div>
        </div>
      </div>
    </section>
  );
}
