/** opening: first screen: dark ground with two hairline rules, the headline, a Shop lamps button, a photo of a glowing lamp and three service columns (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-night">
        <span className="op-night__ring" aria-hidden="true" />
        {" "}
        <span className="op-night__dome" aria-hidden="true" />
        {" "}
        <div className="op-night__lanes" aria-hidden="true">
          <span className="op-night__rule" />
          <span className="op-night__rule" />
        </div>
        <h1 id="opening-title" className="m-text-2 op-night__title">Daylight sets the room. Lamps finish it.</h1>
        <div className="op-night__cta">
          <a className="m-btn" href="#collection">
            <span className="m-btn__label">Shop lamps</span>
          </a>
        </div>
        <figure className="op-night__media">
          <span className="op-night__pool" aria-hidden="true" />
          {" "}
          <img fetchPriority="high" src="https://images.unsplash.com/photo-1717944443951-b5086c3fc417?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bGFtcCUyMGdsb3dpbmclMjBkYXJrJTIwcm9vbXxlbnwxfDB8fHwxNzkxNDA3ODc4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=750&amp;q=60" width="7483" height="4989" alt="A yellow lamp shade glowing beside a dark curtain at night" />
        </figure>
        <ul className="op-night__list" data-8b-items=":scope > li" data-8b-fixed="3">
          <li className="op-night__item">
            <h3 className="m-text-4">Lamps</h3>
            <p className="m-text">Pendants, table, floor and wall lights from small studios, in the showroom and online.</p>
            {" "}
            <a className="m-link-2 m-text" href="#collection">Browse the lamps →</a>
          </li>
          <li className="op-night__item">
            <h3 className="m-text-4">Lighting plans</h3>
            <p className="m-text">Send a floor plan and two photos. We draw where every light goes, free with orders over £600.</p>
            {" "}
            <a className="m-link-2 m-text" href="#plans">Start a plan →</a>
          </li>
          <li className="op-night__item">
            <h3 className="m-text-4">Repairs</h3>
            <p className="m-text">Old lamps rewired, re-switched and made safe in our workshop, usually within ten days.</p>
            {" "}
            <a className="m-link-2 m-text" href="#repairs">Book a repair →</a>
          </li>
        </ul>
      </div>
    </section>
  );
}
