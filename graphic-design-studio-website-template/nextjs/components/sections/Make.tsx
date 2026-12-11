import type { CSSProperties } from 'react';

/** make: five discipline words in a justified column, each with a one-line note (animation: scene:make) */
export default function Make() {
  return (
    <section id="make" data-8b-section="make" className="make">
      <div className="make__head">
        <h2 className="m-text-2" data-8b-motion="register">what leaves the room</h2>
        <p className="m-text">Five kinds of work, all of them made to be printed, held in a hand or read from across the street.</p>
      </div>
      <ul className="make__rows" data-8b-items=":scope > .make__row">
        <li className="make__row">
          <h3 className="m-text-2 make__word" style={{ '--len': "10" } as CSSProperties}>identities</h3>
          <p className="m-text make__note">Marks, typefaces and rules a whole team can actually use.</p>
        </li>
        <li className="make__row">
          <h3 className="m-text-2 make__word" style={{ '--len': "7" } as CSSProperties}>posters</h3>
          <p className="m-text make__note">Single sheets and season series, pulled on our own drums.</p>
        </li>
        <li className="make__row">
          <h3 className="m-text-2 make__word" style={{ '--len': "5" } as CSSProperties}>books</h3>
          <p className="m-text make__note">Catalogues, monographs and zines, from the grid to the binding.</p>
        </li>
        <li className="make__row">
          <h3 className="m-text-2 make__word" style={{ '--len': "9" } as CSSProperties}>packaging</h3>
          <p className="m-text make__note">Labels, bags and boxes that hold their own on a crowded shelf.</p>
        </li>
        <li className="make__row">
          <h3 className="m-text-2 make__word" style={{ '--len': "7" } as CSSProperties}>signage</h3>
          <p className="m-text make__note">Storefronts and wayfinding readable from the other side of the road.</p>
        </li>
      </ul>
    </section>
  );
}
