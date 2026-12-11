import type { CSSProperties } from 'react';

/** exhibition: the main exhibition: a plate printed in three colour layers that slide into register, with title lines and facts (animation: scene:exhibition) */
export default function Exhibition() {
  return (
    <section id="exhibition" data-8b-section="exhibition">
      <svg className="ex-defs" aria-hidden="true" focusable="false" width="0" height="0">
        {" "}
        <filter id="ex-sep-c" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="1.1 0 0 0 0  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" />
        </filter>
        {" "}
        <filter id="ex-sep-m" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 1.1 0 0 0  0 0 0 0 1  0 0 0 1 0" />
        </filter>
        {" "}
        <filter id="ex-sep-y" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 1.1 0 0  0 0 0 1 0" />
        </filter>
        {" "}
      </svg>
      {" "}
      <h2 className="ex-title m-text-3"><span className="ex-w ex-w--1" style={{ '--len': "10" } as CSSProperties}>The Colour</span> <span className="ex-w ex-w--2" style={{ '--len': "9" } as CSSProperties}>of Flight</span><span className="m-stroke s1" aria-hidden="true" data-8b-motion="stroke" /><span className="m-stroke s2" aria-hidden="true" data-8b-motion="stroke" /></h2>
      <div className="ex-body">
        <figure className="ex-sheet">
          <div className="ex-print">
            <img className="ex-sep ex-sep--c" src="https://images.unsplash.com/photo-1724881875066-867b28651e4c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjN8fGJpcmQlMjBlbmdyYXZpbmclMjBpbGx1c3RyYXRpb258ZW58MXwwfHx8MTc5MTQ1NTM5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="" width="1600" height="1064" loading="lazy" />
            {" "}
            <img className="ex-sep ex-sep--m" src="https://images.unsplash.com/photo-1724881875066-867b28651e4c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjN8fGJpcmQlMjBlbmdyYXZpbmclMjBpbGx1c3RyYXRpb258ZW58MXwwfHx8MTc5MTQ1NTM5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="" width="1600" height="1064" loading="lazy" />
            {" "}
            <img className="ex-sep ex-sep--y" src="https://images.unsplash.com/photo-1724881875066-867b28651e4c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjN8fGJpcmQlMjBlbmdyYXZpbmclMjBpbGx1c3RyYXRpb258ZW58MXwwfHx8MTc5MTQ1NTM5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="" width="1600" height="1064" loading="lazy" />
            {" "}
            <img className="ex-true" src="https://images.unsplash.com/photo-1724881875066-867b28651e4c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjN8fGJpcmQlMjBlbmdyYXZpbmclMjBpbGx1c3RyYXRpb258ZW58MXwwfHx8MTc5MTQ1NTM5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="Hand-coloured plate of a Nepal kalij pheasant with a red face, a white crest and a teal wing" width="1600" height="1064" loading="lazy" />
          </div>
          <figcaption className="m-text-2">Plate 14 · The Nepal pheasant, coloured by hand in 1833</figcaption>
        </figure>
        <div className="ex-info">
          <p className="m-text-5">Before photography, every bird in a book was engraved in black and coloured by hand, one wash at a time.</p>
          <p className="m-text">A hundred and twenty plates from 1790 to 1890, lent by eight libraries, show how colour learned to fly: the first blues that faded, the reds that never did, and the colourists whose names nobody wrote down.</p>
          <dl className="m-surface">
            <div className="m-surface__row">
              <dt className="m-text-2">Dates</dt>
              <dd className="m-text">14 November 2026 to 26 April 2027</dd>
              <span className="m-surface__rule" aria-hidden="true" />
            </div>
            <div className="m-surface__row">
              <dt className="m-text-2">Where</dt>
              <dd className="m-text">Hall of Prints, first floor</dd>
              <span className="m-surface__rule" aria-hidden="true" />
            </div>
            <div className="m-surface__row">
              <dt className="m-text-2">Tickets</dt>
              <dd className="m-text">£9; under-16s and members free</dd>
              <span className="m-surface__rule" aria-hidden="true" />
            </div>
          </dl>
          <p>
            <a className="m-btn-2" href="#visit">
              <span className="m-btn-2__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M8 3v10M3 8h10" />
                </svg>
              </span>
              <span className="m-btn-2__label">Book the exhibition</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
