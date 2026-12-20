import type { CSSProperties } from 'react';

/** opening: two screens: poster heading WE MOVE with a slash, intro, quote button, phone and a photo, then YOU IN. with a photo, a band and a short paragraph (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op__here" data-8b-box="opening-here@section">
        <div className="op__top" data-8b-box="opening-top@section">
          <p className="op__lead m-text-2">
            <span className="op__in" style={{ '--d': ".05s" } as CSSProperties}>Here/There is an Edinburgh removals crew. We pack, carry and unpack flats, houses and pianos up and down this city’s stairs — every season, since 2011.</span>
          </p>
          <div className="op__actions">
            <span className="op__in" style={{ '--d': ".2s" } as CSSProperties}>
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Get a free quote</span>
              </a>
            </span>
            <span className="op__in" style={{ '--d': ".28s" } as CSSProperties}>
              <a data-8b-placeholder="phone" className="m-link m-text-5" href="tel:+441310000000">0131 000 0000</a>
            </span>
          </div>
        </div>
        <h1 className="op__title m-text-3">
          <span className="op__word op__word--1" style={{ '--len': "2" } as CSSProperties}>
            <span className="op__in" style={{ '--d': ".1s" } as CSSProperties}>We</span>
          </span>
          {" "}
          <span className="op__word op__word--2" style={{ '--len': "4" } as CSSProperties}>
            <span className="op__in" style={{ '--d': ".2s" } as CSSProperties}>Move</span>
          </span>
        </h1>
        <div className="op__slash" aria-hidden="true">
          <div className="op__slash-fill">
            <p className="op__title m-text-3">
              <span className="op__word op__word--1" style={{ '--len': "2" } as CSSProperties}>
                <span className="op__in" style={{ '--d': ".1s" } as CSSProperties}>We</span>
              </span>
              {" "}
              <span className="op__word op__word--2" style={{ '--len': "4" } as CSSProperties}>
                <span className="op__in" style={{ '--d': ".2s" } as CSSProperties}>Move</span>
              </span>
            </p>
          </div>
        </div>
        <figure className="op__photo">
          <div className="op__frame">
            <img src="https://images.unsplash.com/photo-1625843702682-66732d634404?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2FycnlpbmclMjBjYXJkYm9hcmQlMjBib3h8ZW58MXwxfHx8MTc5MTQ0Mzc2N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" alt="A mover in a T-shirt carrying a cardboard box on his shoulder past a parked lorry, in black and white" width="900" height="1200" fetchPriority="high" />
          </div>
        </figure>
      </div>
      <div className="op__there">
        <h2 className="op__there-title m-text-3" style={{ '--len': "7" } as CSSProperties}><span className="op__you">You</span> <span className="op__in2">in.</span></h2>
        <figure className="op__there-photo">
          <div className="op__there-frame">
            <img src="https://images.unsplash.com/photo-1773847469674-189153e5e32d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3VubGl0JTIwbGl2aW5nJTIwcm9vbSUyMG5ldyUyMGhvbWV8ZW58MXwwfHx8MTc5MTQ0Mzc2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A bright sunroom with a round dining table, chairs and plants, ready to live in" width="1200" height="800" loading="lazy" />
          </div>
          {" "}
          <span className="m-band op__there-band">Delivered · unpacked · bed built</span>
        </figure>
        <div className="op__there-copy">
          <p className="m-text-2">From the first box to the last shelf it is one crew.</p>
          <p className="m-text">The people who wrap your glasses in Marchmont are the people who put the bed together in Leith. No subcontractors, no hand-offs between vans, and a fixed price agreed before anyone lifts anything.</p>
          {" "}
          <a className="m-link m-text-5" href="#process">How a move goes</a>
        </div>
      </div>
    </section>
  );
}
