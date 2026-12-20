/** opening: a held first screen with the headline, a hub finder strip, two facts and a new-hub card, then an accent screen with a statement and company line (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op__stage">
        <div className="op__media">
          <div className="op__zoom">
            <img fetchPriority="high" src="https://images.unsplash.com/photo-1603716506674-8d602636a230?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fG1vdG9yd2F5JTIwbmlnaHQlMjBsaWdodCUyMHRyYWlsc3xlbnwxfDB8fHwxNzkxNDcwOTkwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1790&q=60" width="1800" height="1350" alt="Long exposure of a road at night, car lights drawn into orange and white streaks" />
          </div>
        </div>
        <div className="op__shade" aria-hidden="true" />
        <div className="op__grid">
          <p className="op__aside">You stop,<br /><b>we charge.</b></p>
          <h1 className="m-text-2 op__title"><span className="op__dash" aria-hidden="true" data-8b-box="opening-dash@section" /><em>Fast charging</em> where you already stop.</h1>
          <div className="op__find">
            <h2>Find a hub near you</h2>
            <p>412 rapid bays at supermarkets, gyms and stations across the North.</p>
            {" "}
            <span className="op__rule" aria-hidden="true" />
            {" "}
            <a className="m-btn" href="#towns">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
                <circle cx="12" cy="10" r="2.3" />
              </svg>
              <span className="m-btn__label">Find a hub</span>
            </a>
          </div>
          <ul className="op__facts">
            <li>
              <strong>Tap to pay</strong>
              <span>Any contactless card. No app, no account.</span>
            </li>
            <li>
              <strong>Up to 300 kW</strong>
              <span>About 100 miles back in ten minutes.</span>
            </li>
          </ul>
          {" "}
          <a className="op__card" href="#hubs">
            {" "}
            <figure>
              <img loading="lazy" src="https://images.unsplash.com/photo-1783413154353-50531d4244e5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZWxlY3RyaWMlMjBjYXIlMjBjaGFyZ2luZyUyMHN0YXRpb24lMjBuaWdodHxlbnwxfDB8fHwxNzkxNDcwOTkxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" width="600" height="400" alt="A charging canopy lit up at night with a car parked under it" />
            </figure>
            <div className="m-surface">
              <h2>Kirkstall Retail Park</h2>
              {" "}
              <span className="m-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12h15m-6-6 6 6-6 6" />
                </svg>
              </span>
              {" "}
              <div className="op__now">
                <p className="m-text-4">New hub · 24 bays · bay 7 charging</p>
                <span className="op__bar" aria-hidden="true">
                  <i />
                </span>
              </div>
            </div>
            {" "}
          </a>
        </div>
        <div className="op__field" aria-hidden="true" />
      </div>
      <div className="op__next">
        <p className="m-text-6 op__statement" data-8b-split="words">We put rapid chargers where you already spend twenty minutes — the supermarket, the gym, the station car park — so charging fits inside your day instead of around it.</p>
        <div className="op__note">
          <p className="m-text">Founded in Leeds, 2021</p>
          <p className="m-text">38 towns, 412 bays, one price per kWh</p>
          {" "}
          <a className="m-btn-2" href="#how">
            <span className="m-btn-2__label">How a charge works</span>
          </a>
        </div>
      </div>
    </section>
  );
}
