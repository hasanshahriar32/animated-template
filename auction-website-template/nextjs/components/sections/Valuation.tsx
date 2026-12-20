import type { CSSProperties } from 'react';

/** valuation: valuation day: intro and photo on the left, a sticky map with four numbered pins and a magnifying lens on the right, four notes below (animation: scene:valuation) */
export default function Valuation() {
  return (
    <section id="valuation" data-8b-section="valuation">
      <div className="val page-wrap">
        <div className="val__intro">
          <h2 className="val__title m-text-2 ruled" data-8b-motion="set">
            <span className="line">Bring it in</span>
            <span className="line">on a Tuesday</span>
          </h2>
          <p className="m-text-6">Every Tuesday from nine till one our specialists sit at the long table in the front room and look at whatever you bring. No appointment, no charge and no obligation to sell — just an honest opinion and, if you like it, a place in a sale.</p>
          <figure className="val__hands">
            <img src="https://images.unsplash.com/photo-1605363134471-08df20bba070?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aGFuZHMlMjBob2xkaW5nJTIwYW50aXF1ZXxlbnwxfDB8fHwxNzkxNDQ2ODMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" width="1600" height="1067" alt="Weathered hands turning a small engraved silver box" loading="lazy" />
            {" "}
            <figcaption className="m-text-4">A silver snuff box gets its second opinion of the morning.</figcaption>
          </figure>
        </div>
        <div className="val__mapcol">
          <figure className="map">
            <div className="map__plate">
              <img src="https://images.unsplash.com/photo-1717700299849-d93c1e0e2c6a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fG9sZCUyMG1hcCUyMGFudGlxdWV8ZW58MXwwfHx8MTc5MTQ0NjgzM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" width="1600" height="1120" alt="An early eighteenth-century engraved map of Canada and New France with an ornate title cartouche" loading="lazy" data-8b-copies="1" />
              {" "}
              <div className="map__pins" data-8b-items="">
                <span className="map__pin m-text-3" style={{ '--x': "21%", '--y': "22%" } as CSSProperties} aria-hidden="true">1</span>
                {" "}
                <span className="map__pin m-text-3" style={{ '--x': "21%", '--y': "38%" } as CSSProperties} aria-hidden="true">2</span>
                {" "}
                <span className="map__pin m-text-3" style={{ '--x': "47%", '--y': "77%" } as CSSProperties} aria-hidden="true">3</span>
                {" "}
                <span className="map__pin m-text-3" style={{ '--x': "61%", '--y': "15%" } as CSSProperties} aria-hidden="true">4</span>
              </div>
              <div className="map__lens" aria-hidden="true" />
            </div>
            <figcaption className="m-text-4">Map of Canada and New France, Paris, early 1700s. Brought in on a Tuesday, sold in April for £2,900.</figcaption>
          </figure>
        </div>
        <div className="val__notes">
          <p className="m-text-4">What our books specialist read in that map, in the order she read it:</p>
          <ol className="notes" data-8b-items="">
            <li className="note">
              <span className="note__no m-text-3">1</span>
              <h3 className="note__title m-text-3">The cartouche</h3>
              <p className="m-text">Title, maker and Paris address engraved in one carved frame: the first clue to a date.</p>
            </li>
            <li className="note">
              <span className="note__no m-text-3">2</span>
              <h3 className="note__title m-text-3">The scale bars</h3>
              <p className="m-text">Leagues of France and of England side by side — a map made to travel and to be argued over.</p>
            </li>
            <li className="note">
              <span className="note__no m-text-3">3</span>
              <h3 className="note__title m-text-3">The Great Lakes</h3>
              <p className="m-text">Drawn from missionaries' reports before anyone surveyed them, so the shapes date it better than any watermark.</p>
            </li>
            <li className="note">
              <span className="note__no m-text-3">4</span>
              <h3 className="note__title m-text-3">The far north</h3>
              <p className="m-text">Seas still named after their first captains, half of them wrong. Collectors pay for exactly that.</p>
            </li>
          </ol>
          <div className="val__cta">
            <p className="m-text-5">Can't carry it in? We visit houses across Norfolk and north Suffolk.</p>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a visit</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
