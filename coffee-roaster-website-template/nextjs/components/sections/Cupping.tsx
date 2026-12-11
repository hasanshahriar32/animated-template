import type { CSSProperties } from 'react';

/** cupping: a round photo with a Free stamp and four monthly tasting dates */
export default function Cupping() {
  return (
    <section id="cupping" data-8b-section="cupping" className="cupping">
      <div className="cupping__visual">
        <div className="cupping__round">
          <img src="https://images.unsplash.com/photo-1595950206454-9e2d02a2848d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGNvZmZlZSUyMGN1cHBpbmd8ZW58MXwwfHx8MTc5MTU2Nzc4Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=710&q=60" alt="A cupping spoon lifting coffee from a white bowl" width="1600" height="1067" loading="lazy" />
        </div>
        <div className="cupping__free" data-8b-motion="stamp" style={{ '--stamp-rotate-from': "-48deg", '--stamp-rotate-at0_002': "-36deg", '--stamp-rotate-to': "-12deg" } as CSSProperties}>
          <div className="m-stamp">
            <svg className="m-stamp__ring" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="ring-free" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
              </defs>
              <text>
                <textPath href="#ring-free" textLength="490">Eight seats · bring a friend · spoons provided ·</textPath>
              </text>
            </svg>
            <span className="m-stamp__word m-text-7">Free</span>
          </div>
        </div>
      </div>
      <div className="cupping__text">
        <h2 className="lockup lockup--flood" data-8b-motion="lockup" data-8b-items=":scope > *">
          <span className="m-text-4">First Saturday</span>
          <span className="m-text-2">Cupping</span>
          <span className="m-text-4">Ten till half eleven</span>
        </h2>
        <p className="cupping__intro m-text">Once a month we set out every coffee on the shelf, side by side, and taste them the way we choose them: slurped from a spoon. No experience needed, just a free morning.</p>
        <ul className="cupping__dates" data-8b-items=":scope > li">
          <li>
            <span className="m-text-6">Sat 7 Nov</span>
            <span className="m-text-4">The new Guji against last year's</span>
            <a data-8b-placeholder="email" className="m-link m-text-4" href="mailto:counter@little-drum.example?subject=Cupping%207%20November">Book a seat</a>
          </li>
          <li>
            <span className="m-text-6">Sat 5 Dec</span>
            <span className="m-text-4">Three washed coffees</span>
            <a data-8b-placeholder="email" className="m-link m-text-4" href="mailto:counter@little-drum.example?subject=Cupping%205%20December">Book a seat</a>
          </li>
          <li>
            <span className="m-text-6">Sat 2 Jan</span>
            <span className="m-text-4">Espresso blends, no milk</span>
            <a data-8b-placeholder="email" className="m-link m-text-4" href="mailto:counter@little-drum.example?subject=Cupping%202%20January">Book a seat</a>
          </li>
          <li>
            <span className="m-text-6">Sat 6 Feb</span>
            <span className="m-text-4">Decaf, honestly</span>
            <a data-8b-placeholder="email" className="m-link m-text-4" href="mailto:counter@little-drum.example?subject=Cupping%206%20February">Book a seat</a>
          </li>
        </ul>
      </div>
    </section>
  );
}
