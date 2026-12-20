import type { CSSProperties } from 'react';

/** hubs: four hub types as photo tiles in a bento, plus an accent tile with a bay matrix (animation: scene:hubs) */
export default function Hubs() {
  return (
    <section id="hubs" data-8b-section="hubs">
      <div className="l-wrap">
        <div className="hb__head">
          <h2 className="m-text-2" data-8b-motion="rise">Four kinds of hub</h2>
          <p className="m-text-5">Every hub is built from the same modules — canopy, bays, cabinet, reader — and sized to the place it serves.</p>
        </div>
        <div className="l-bento hb__grid" data-8b-items="" data-8b-fixed="4" data-8b-box="hubs-grid@section">
          <article className="m-surface hb__hub hb__hub--big" data-8b-box="hubs-mod">
            <img src="https://images.unsplash.com/photo-1767042286073-8b87bbbe68ff?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZWxlY3RyaWMlMjBjYXIlMjBjaGFyZ2luZyUyMHN0YXRpb24lMjBuaWdodHxlbnwxfDB8fHwxNzkxNDcwOTkxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1150&q=60" width="1400" height="889" alt="A row of charging bays under lights in an open car park at night" loading="lazy" />
            {" "}
            <h3 className="m-text-3">Forecourt</h3>
            <p className="m-text">Retail parks and supermarkets. Canopied, lit all night, a help button that reaches a person.</p>
            {" "}
            <span className="m-badge">8–24 bays · up to 300 kW</span>
            {" "}
            <a className="m-icon" href="#towns" aria-label="Find a forecourt hub">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            </a>
          </article>
          <article className="m-surface hb__hub hb__hub--kerb" data-8b-box="hubs-mod">
            <img src="https://images.unsplash.com/photo-1717349607557-16057e6fd882?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c3RyZWV0JTIwY2hhcmdpbmclMjBlbGVjdHJpYyUyMGNhciUyMGtlcmJ8ZW58MXwwfHx8MTc5MTQ3MTAxNXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=60" width="800" height="450" alt="An electric car plugged into a charging post on a city street" loading="lazy" />
            {" "}
            <h3 className="m-text-3">Kerbside</h3>
            <p className="m-text">Terraced streets and station car parks, bookable overnight.</p>
            {" "}
            <span className="m-badge">2–4 bays · 50 kW</span>
            {" "}
            <a className="m-icon" href="#towns" aria-label="Find a kerbside hub">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            </a>
          </article>
          <article className="m-surface hb__hub hb__hub--depot" data-8b-box="hubs-mod">
            <img src="https://images.unsplash.com/photo-1732193933911-78eda28a50ce?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZWxlY3RyaWMlMjB2YW58ZW58MXwwfHx8MTc5MTQ3MTA4OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=60" width="800" height="533" alt="A small black vehicle parked in a marked bay in front of a garage" loading="lazy" />
            {" "}
            <h3 className="m-text-3">Depot</h3>
            <p className="m-text">Yards for vans, taxis and car clubs. One invoice per fleet.</p>
            {" "}
            <span className="m-badge">10–40 bays · overnight</span>
            {" "}
            <a className="m-icon" href="#plans" aria-label="See fleet plans">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            </a>
          </article>
          <article className="m-surface hb__hub hb__hub--dest" data-8b-box="hubs-mod">
            <img src="https://images.unsplash.com/photo-1748843765943-27ef9aad505d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGVsZWN0cmljJTIwY2FyJTIwY2hhcmdpbmclMjBzdGF0aW9uJTIwbmlnaHR8ZW58MXwwfHx8MTc5MTQ3MDk5MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=980&q=60" width="1400" height="806" alt="An electric car charging beside a wooden shelter at a roadside stop" loading="lazy" />
            {" "}
            <h3 className="m-text-3">Destination</h3>
            <p className="m-text">Hotels, gyms and days out: charge for as long as you stay.</p>
            {" "}
            <span className="m-badge">4–12 bays · 22–150 kW</span>
            {" "}
            <a className="m-icon" href="#towns" aria-label="Find a destination hub">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            </a>
          </article>
          <aside className="m-surface-2 hb__net" data-8b-box="hubs-mod">
            <h3 className="m-text-3">One network, one price</h3>
            <p className="m-text">The same tap-to-pay reader and the same price per kWh at every format, every hour.</p>
            <div className="m-dots" data-8b-copies="39 children" style={{ '--share': ".45", '--seed': "17" } as CSSProperties} role="img" aria-label="Forty bays drawn as dots, nearly half of them in use">
              <i className="m-dots__dot" />
            </div>
            {" "}
            <a className="m-link" href="#hosts">Host a hub on your site</a>
          </aside>
        </div>
      </div>
    </section>
  );
}
