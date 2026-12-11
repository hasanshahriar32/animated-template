/** studio: a photo of a car in a white room beside a short text and three facts with square markers */
export default function Studio() {
  return (
    <section id="studio" className="studio" data-8b-section="studio">
      <div className="studio__grid">
        <figure className="studio__photo" data-8b-motion="clarify" data-8b-enter="78%">
          <img src="https://images.unsplash.com/photo-1692260122105-28c26fc3c882?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2luZ2xlJTIwY2FyJTIwc3R1ZGlvJTIwbGlnaHRpbmd8ZW58MXwwfHx8MTc5MTM4MTA3NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=750&amp;q=60" alt="An orange coupé standing alone in a white room lit by ceiling panels" width="1600" height="900" loading="lazy" />
        </figure>
        <div className="studio__text">
          <p className="m-cap" data-8b-motion="bracket" data-8b-enter="90%">
            <span className="m-cap__bracket" aria-hidden="true">[</span>
            <span className="m-cap__label">The studio</span>
            <span className="m-cap__bracket" aria-hidden="true">]</span>
          </p>
          <h2 className="m-text-2">One car in the studio at a time.</h2>
          <p className="m-text studio__body">The bay at Example Works holds one car. Nothing else is sanded, polished or sprayed in the room while yours is there; the air is filtered, the floor is heated, and the lamps are the colour of a clear afternoon.</p>
          <ul className="studio__facts" data-8b-items=":scope > li">
            <li>
              <span className="studio__marker" aria-hidden="true" />
              <span className="m-text">Daylight lamps on three sides of the car</span>
            </li>
            <li>
              <span className="studio__marker" aria-hidden="true" />
              <span className="m-text">Coatings cure at a steady 20 °C</span>
            </li>
            <li>
              <span className="studio__marker" aria-hidden="true" />
              <span className="m-text">Collection and return within 30 miles</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
