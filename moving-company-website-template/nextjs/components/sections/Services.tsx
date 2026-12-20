import type { CSSProperties } from 'react';

/** services: six service rows with a giant word each, a lead line and a starting price (flats, houses, offices, pianos, studios, students) (animation: scene:services-travel) */
export default function Services() {
  return (
    <section id="services" data-8b-section="services">
      <div className="sv__head">
        <h2 className="m-text-4" data-8b-motion="carry">What we move</h2>
        <p className="sv__lead m-text-2" data-8b-motion="carry">Six kinds of move, one crew. Every quote is a fixed price, and every one includes blankets, wrapping and the stair kit.</p>
      </div>
      <ul className="sv__list" data-8b-items="" data-8b-fixed="6">
        <li className="sv__row">
          <p className="sv__word m-text-3" style={{ '--len': "5" } as CSSProperties}>Flats</p>
          <div className="sv__info">
            <p className="m-text-5">Tenements, top floors, no lift</p>
            <p className="m-text">Two to four of us, straps and a banister guard. From £340.</p>
          </div>
        </li>
        <li className="sv__row">
          <p className="sv__word m-text-3" style={{ '--len': "6" } as CSSProperties}>Houses</p>
          <div className="sv__info">
            <p className="m-text-5">Three bedrooms in one day</p>
            <p className="m-text">Two crews, two vans, beds rebuilt by teatime. From £780.</p>
          </div>
        </li>
        <li className="sv__row">
          <p className="sv__word m-text-3" style={{ '--len': "7" } as CSSProperties}>Offices</p>
          <div className="sv__info">
            <p className="m-text-5">Over one weekend</p>
            <p className="m-text">Desks labelled, screens crated, cables bagged, open on Monday. Quoted per desk.</p>
          </div>
        </li>
        <li className="sv__row">
          <p className="sv__word m-text-3" style={{ '--len': "6" } as CSSProperties}>Pianos</p>
          <div className="sv__info">
            <p className="m-text-5">Uprights and grands</p>
            <p className="m-text">Skid board, piano trolley and six careful hands. From £220.</p>
          </div>
        </li>
        <li className="sv__row">
          <p className="sv__word m-text-3" style={{ '--len': "7" } as CSSProperties}>Studios</p>
          <div className="sv__info">
            <p className="m-text-5">Artists, makers, galleries</p>
            <p className="m-text">Crated work, a padded van and condition notes at both ends. Quoted per piece.</p>
          </div>
        </li>
        <li className="sv__row">
          <p className="sv__word m-text-3" style={{ '--len': "8" } as CSSProperties}>Students</p>
          <div className="sv__info">
            <p className="m-text-5">A van, two of us, an hour</p>
            <p className="m-text">Halls to flat, flat to home, bikes included. From £95.</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
