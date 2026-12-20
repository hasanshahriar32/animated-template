import type { CSSProperties } from 'react';

/** letters: four reader letters on paper coupons, dealt out from a pile (animation: scene:letters) */
export default function Letters() {
  return (
    <section id="letters" data-8b-section="letters">
      <div className="page-wrap">
        <div className="letters__head">
          <h2 className="letters__title m-text-2 fill-head">
            <span className="line" style={{ '--len': "10" } as CSSProperties}>Letters to</span>
            <span className="line" style={{ '--len': "9" } as CSSProperties}>the rooms</span>
          </h2>
          <p className="letters__lead m-text-5">We print the kind ones. The others we answer by hand.</p>
        </div>
        <div className="letters__grid" data-8b-items="" data-8b-box="letters-grid@section">
          <article className="letter m-surface" style={{ '--letters-tilt': "-7deg" } as CSSProperties} data-8b-box="letters-item">
            <p className="m-text">"My late aunt's teapot sold for more than her car. She would have been delighted, and slightly cross. Thank you for the care you took with all of it."</p>
            <p className="letter__sign">
              <span className="m-text-3">Margaret Hollis</span>
              <span className="m-text-4">Cromer</span>
            </p>
          </article>
          <article className="letter m-surface" style={{ '--letters-tilt': "5deg" } as CSSProperties} data-8b-box="letters-item">
            <p className="m-text">"I bid on the telephone from a hospital bed and won the clock I'd wanted since I was nine. The young man on the line made it feel like being in the room."</p>
            <p className="letter__sign">
              <span className="m-text-3">David Arkwright</span>
              <span className="m-text-4">Diss</span>
            </p>
          </article>
          <article className="letter m-surface" style={{ '--letters-tilt': "-3deg" } as CSSProperties} data-8b-box="letters-item">
            <p className="m-text">"I brought in a box of books expecting nothing. Imogen found a first edition at the bottom of it, and a pressed rose inside the first edition."</p>
            <p className="letter__sign">
              <span className="m-text-3">Priya Nandakumar</span>
              <span className="m-text-4">Norwich</span>
            </p>
          </article>
          <article className="letter m-surface" style={{ '--letters-tilt': "8deg" } as CSSProperties} data-8b-box="letters-item">
            <p className="m-text">"Fifty years of buying here and the coffee has never improved. The auctioneering has. Long may both continue."</p>
            <p className="letter__sign">
              <span className="m-text-3">Ted Greaves</span>
              <span className="m-text-4">Wymondham</span>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
