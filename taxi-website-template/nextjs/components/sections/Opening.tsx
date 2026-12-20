import type { CSSProperties } from 'react';

/** opening: headline over a taxi photo with a lead and two buttons, then "Met at Every Stage of the Trip" and four numbered steps (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op-head">
        <h1 className="m-text-2 op-title">Taxis and Airport Transfers Timed to Your Flight</h1>
      </div>
      <div className="op-hold" data-8b-box="opening-hold">
        <div className="op-photo">
          <div className="op-photo__media">
            <img src="https://images.unsplash.com/photo-1788434532579-fed3051ad3ea?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8dGF4aSUyMGFlcmlhbHxlbnwxfDB8fHwxNzkxNTcwNjIzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1340&amp;q=60" width="1600" height="900" alt="Taxis queued nose to tail around a curved kerb, seen from above" fetchPriority="high" />
          </div>
          {" "}
          <span className="op-notch" style={{ '--x': "0", '--y': "0", '--w': "1.5", '--h': "1" } as CSSProperties} aria-hidden="true" />
          {" "}
          <span className="op-notch" style={{ '--x': "5", '--y': "0", '--w': "3", '--h': "1" } as CSSProperties} aria-hidden="true" />
          {" "}
          <span className="op-notch" style={{ '--x': "4", '--y': "1", '--w': "1", '--h': "1" } as CSSProperties} aria-hidden="true" />
          {" "}
          <span className="op-notch" style={{ '--x': "6", '--y': "1", '--w': "2", '--h': "2" } as CSSProperties} aria-hidden="true" />
          {" "}
          <span className="op-notch" style={{ '--x': "0", '--y': "5", '--w': "1", '--h': "2" } as CSSProperties} aria-hidden="true" data-side="r" />
          {" "}
          <span className="op-notch" style={{ '--x': "1", '--y': "7", '--w': "2", '--h': "2" } as CSSProperties} aria-hidden="true" data-side="r" />
          {" "}
          <span className="op-notch" style={{ '--x': "0", '--y': "0", '--w': "1.5", '--h': "2.5" } as CSSProperties} aria-hidden="true" data-side="r b" />
          {" "}
          <div className="op-copy">
            <p className="m-text-3">Fixed-fare cars to and from Tullamarine and Avalon, met at arrivals with your name on a red square, and taxis across Melbourne around the clock.</p>
            <div className="op-actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a car</span>
              </a>
              {" "}
              <a className="m-btn-2" href="#fares">
                <span className="m-btn__label">See fares</span>
              </a>
            </div>
          </div>
          <div className="op-cluster" aria-hidden="true">
            <i className="op-hop" style={{ '--x': "0", '--y': "2", '--s': "1", '--i': "0" } as CSSProperties} />
            {" "}
            <i style={{ '--x': "1", '--y': "3", '--s': "2.5", '--i': "1" } as CSSProperties} />
            {" "}
            <i style={{ '--x': "3.5", '--y': "0", '--s': "3", '--i': "2" } as CSSProperties} />
            {" "}
            <i style={{ '--x': "3.5", '--y': "5.5", '--s': "2", '--i': "3" } as CSSProperties} />
          </div>
          <div className="op-tide" aria-hidden="true">
            <i data-8b-copies="131" />
          </div>
        </div>
        <div className="op-stages">
          <div className="op-stages__head">
            <h2 className="m-text-2">Met at Every Stage of the Trip</h2>
            <p className="m-text-4 op-label">_Door to door</p>
          </div>
        </div>
      </div>
      <ol className="op-steps" data-8b-items="" data-8b-fixed="4">
        <li className="op-step">
          <div className="op-step__top">
            <span className="op-step__mark" data-8b-motion="markerPop" data-8b-enter="86% toggle" aria-hidden="true" />
            <span className="m-text-4">01</span>
          </div>
          <h3 className="m-text-5">Booked</h3>
          <p className="m-text-6">A fixed fare in writing before you fly, with free changes up to two hours before pickup.</p>
        </li>
        <li className="op-step">
          <div className="op-step__top">
            <span className="op-step__mark" data-8b-motion="markerPop" data-8b-enter="86% toggle" aria-hidden="true" />
            <span className="m-text-4">02</span>
          </div>
          <h3 className="m-text-5">Tracked</h3>
          <p className="m-text-6">We follow your flight number, not the clock. Land early or an hour late and the car moves with you.</p>
        </li>
        <li className="op-step">
          <div className="op-step__top">
            <span className="op-step__mark" data-8b-motion="markerPop" data-8b-enter="86% toggle" aria-hidden="true" />
            <span className="m-text-4">03</span>
          </div>
          <h3 className="m-text-5">Met</h3>
          <p className="m-text-6">Your driver waits past the arrivals doors with your name on a red square. The first hour is free.</p>
        </li>
        <li className="op-step">
          <div className="op-step__top">
            <span className="op-step__mark" data-8b-motion="markerPop" data-8b-enter="86% toggle" aria-hidden="true" />
            <span className="m-text-4">04</span>
          </div>
          <h3 className="m-text-5">Home</h3>
          <p className="m-text-6">Bags loaded, child seats fitted, and a receipt in your inbox before you reach your front door.</p>
        </li>
      </ol>
    </section>
  );
}
