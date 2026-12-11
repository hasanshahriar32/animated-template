import type { CSSProperties } from 'react';

/** treatments: three tall rows: treatment name in the wide face, lead, text, time in the studio, price from, and a photo (animation: scene:treatments-focus) */
export default function Treatments() {
  return (
    <section id="treatments" className="treat" data-8b-section="treatments">
      <div className="treat__head">
        <p className="m-cap" data-8b-motion="bracket" data-8b-enter="90%">
          <span className="m-cap__bracket" aria-hidden="true">[</span>
          <span className="m-cap__label">Treatments</span>
          <span className="m-cap__bracket" aria-hidden="true">]</span>
        </p>
        <h2 className="m-text-2 treat__title">Three treatments, one standard of light.</h2>
        <p className="m-text treat__intro">Every car starts with an inspection under daylight lamps. From there we agree one treatment or a combination, and a price that does not move once the car is in.</p>
      </div>
      <ol className="treat__list" data-8b-items=":scope > .treat__row" data-8b-fixed="3">
        <li className="treat__row">
          <div className="treat__name-box">
            <h3 className="m-text-6 treat__name" style={{ '--len': "16" } as CSSProperties}>Paint correction</h3>
          </div>
          <div className="treat__body">
            <p className="m-text-4 treat__lead">Swirls, holograms and wash marring polished out in two or three stages.</p>
            <p className="m-text treat__text">We work panel by panel under inspection lamps, compounding only as deep as the readings allow, then refining until no haze is left in the reflection.</p>
            <dl className="treat__spec">
              <div>
                <dt className="m-text-3">In the studio</dt>
                <dd className="m-text">2–3 days</dd>
              </div>
              <div>
                <dt className="m-text-3">From</dt>
                <dd className="m-text">£680</dd>
              </div>
            </dl>
          </div>
          <figure className="treat__photo">
            <img src="https://images.unsplash.com/photo-1780558852671-e47265577239?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2FyJTIwcG9saXNoaW5nJTIwbWFjaGluZSUyMGRldGFpbGluZ3xlbnwxfDB8fHwxNzkxMzgxMDE4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=740&amp;q=60" alt="A rotary polisher working across the dark bonnet of a car" width="1600" height="900" loading="lazy" />
          </figure>
        </li>
        <li className="treat__row">
          <div className="treat__name-box">
            <h3 className="m-text-6 treat__name" style={{ '--len': "15" } as CSSProperties}>Ceramic coating</h3>
          </div>
          <div className="treat__body">
            <p className="m-text-4 treat__lead">Two layers of glass-hard coating that make the gloss last and the washing easy.</p>
            <p className="m-text treat__text">Applied after correction, levelled by hand and cured under infrared. Water beads and rolls off; road film lets go with a rinse. Five-year warranty with a yearly check.</p>
            <dl className="treat__spec">
              <div>
                <dt className="m-text-3">In the studio</dt>
                <dd className="m-text">1–2 days</dd>
              </div>
              <div>
                <dt className="m-text-3">From</dt>
                <dd className="m-text">£890</dd>
              </div>
            </dl>
          </div>
          <figure className="treat__photo">
            <img src="https://images.unsplash.com/photo-1734557280462-26eb09e1f6ea?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHdhdGVyJTIwYmVhZGluZyUyMGNhciUyMHBhaW50fGVufDF8MHx8fDE3OTEzODEwMTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="Round water beads standing on a coated grey panel" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
        <li className="treat__row">
          <div className="treat__name-box">
            <h3 className="m-text-6 treat__name" style={{ '--len': "13" } as CSSProperties}>Interior care</h3>
          </div>
          <div className="treat__body">
            <p className="m-text-4 treat__lead">Leather cleaned and fed, fabrics extracted, every vent and seam brushed out.</p>
            <p className="m-text treat__text">Matte stays matte: no silicone shine on the dash, no perfume in the cabin. Only the smell of clean leather and a car that feels newer than its mileage.</p>
            <dl className="treat__spec">
              <div>
                <dt className="m-text-3">In the studio</dt>
                <dd className="m-text">1 day</dd>
              </div>
              <div>
                <dt className="m-text-3">From</dt>
                <dd className="m-text">£240</dd>
              </div>
            </dl>
          </div>
          <figure className="treat__photo">
            <img src="https://images.unsplash.com/photo-1691157415383-9e85455a0f9e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FyJTIwbGVhdGhlciUyMGludGVyaW9yJTIwc2VhdHMlMjBkZXRhaWx8ZW58MXwwfHx8MTc5MTM4MTAyMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="Cognac leather seats in a classic car, cleaned and fed" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
      </ol>
    </section>
  );
}
