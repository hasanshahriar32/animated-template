import type { CSSProperties } from 'react';

/** opening: two screens: the wordmark over a held frame of a paint strip, then a dark statement with a link to the stages (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op__stage">
        <figure className="op__frame">
          <img className="op__rust" src="https://images.unsplash.com/photo-1753723886196-1d67d377709e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cnVzdHklMjBjYXIlMjBib2R5JTIwcGFuZWx8ZW58MXwwfHx8MTc5MTU1NjgyN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=610&q=60" alt="A neglected grille under the paint: pitted chrome and bare, rusted steel" width="5866" height="3911" />
          {" "}
          <div className="op__primer" />
          <div className="op__paint">
            <img src="https://images.unsplash.com/photo-1581139196920-aaafdf048ee8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y2xhc3NpYyUyMGNhciUyMGNocm9tZSUyMGhlYWRsaWdodHxlbnwxfDF8fHwxNzkxNTU2NzQwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=350&q=60" alt="Chrome grille and headlamp of a restored blue classic car" width="4000" height="5356" fetchPriority="high" />
          </div>
        </figure>
      </div>
      <div className="op__first">
        <h1 className="op__title">
          <span className="op__title-line op__we m-text-3" style={{ '--len': "6" } as CSSProperties}>We are</span>
          {" "}
          <span className="op__title-line op__name m-text-3" style={{ '--len': "10" } as CSSProperties}>Brightwork</span>
        </h1>
        <div className="op__lede">
          <p className="m-text-5">A restoration workshop in Ludlow for British and European classics built between 1948 and 1979. Eleven people, six bays, and one car on each bench until it is right.</p>
          <div className="op__actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book an assessment</span>
            </a>
            {" "}
            <a className="m-link" href="#restorations">See recent cars</a>
          </div>
        </div>
      </div>
      <div className="op__second" data-ground="dark">
        <p className="op__statement m-text-3">
          <span className="op__ink">We never paint over a problem. Every car goes back to bare metal, and we fix what we find.</span>
        </p>
        <div className="op__aside">
          <p className="m-text">Under forty years of paint there is always a story: filler, a bodged sill, a repair someone hoped nobody would see. We strip it, photograph it and tell you what is there before a single panel is cut.</p>
          {" "}
          <a className="m-link" href="#stages">How a restoration runs</a>
        </div>
      </div>
    </section>
  );
}
