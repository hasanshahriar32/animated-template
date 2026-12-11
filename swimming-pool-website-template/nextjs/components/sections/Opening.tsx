import type { CSSProperties } from 'react';

/** opening: one blue screen: headline "Fifty metres of open sky", a paragraph, two buttons, four facts and an aerial photo with a 24 degree sticker (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-water">
        <h1 className="op-water__title m-text-3" id="opening-title"><span className="op-line">Fifty metres</span> <span className="op-line">of open sky</span></h1>
        <p className="op-water__text m-text-7">Hartfield Lido was dug by hand in 1936. Since 2019 a field of solar panels on the changing-room roof keeps the water at 24 degrees from May to September; the rest of the year it follows the weather.</p>
        <div className="op-actions">
          <a className="m-btn" href="#prices">
            <span className="m-btn__label">Book a swim</span>
          </a>
          {" "}
          <a className="m-link" href="#sessions">See today's sessions</a>
        </div>
        <ul className="op-facts m-surface m-text">
          <li>Eight lanes in three speeds, slow to fast</li>
          <li>A shallow end of 90 cm for small swimmers</li>
          <li>A diving pit, open on Saturday afternoons</li>
          <li>Lifeguards on every session, all year</li>
        </ul>
        <figure className="op-water__figure">
          <div className="m-photo op-water__photo">
            <img fetchPriority="high" src="https://images.unsplash.com/photo-1631356552355-08dfe9d8c533?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8b3V0ZG9vciUyMHN3aW1taW5nJTIwcG9vbCUyMGFlcmlhbHxlbnwxfDB8fHwxNzkxNDU0MzE5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;q=60" width="1400" height="803" alt="The lido from above: a long blue pool with swimmers, a paved deck and grass around it" />
          </div>
          {" "}
          <span className="m-badge op-water__badge" data-8b-motion="stick" data-8b-enter="94%" style={{ '--stick-rotate-to': "-9deg" } as CSSProperties}>heated to 24°</span>
        </figure>
      </div>
    </section>
  );
}
