import type { CSSProperties } from 'react';

/** conditions: a building specification label: six rows of conditions and a corridor photo */
export default function Conditions() {
  return (
    <section id="conditions" data-8b-section="conditions">
      <div className="cd__label m-surface m-surface--paper">
        <div className="cd__head">
          <h2 className="m-text-6" data-8b-motion="roll">Kept dry, lit and watched</h2>
          <p className="m-text-7">Building specification · Example Wharf, floors 0–3</p>
        </div>
        <dl className="cd__rows" data-8b-items=":scope > .cd__row">
          <div className="cd__row" data-8b-motion="roll" style={{ '--roll-delay': "0.08s" } as CSSProperties}>
            <dt className="m-text-7">Temperature</dt>
            <dd className="m-text">Held between 16 and 20 °C on the climate floor, all year round.</dd>
          </div>
          <div className="cd__row" data-8b-motion="roll" style={{ '--roll-delay': "0.16s" } as CSSProperties}>
            <dt className="m-text-7">Air</dt>
            <dd className="m-text">Humidity under 55%, read every ten minutes, so damp never reaches a box.</dd>
          </div>
          <div className="cd__row" data-8b-motion="roll">
            <dt className="m-text-7">Doors</dt>
            <dd className="m-text">Every unit alarmed on its own and opened only by your phone.</dd>
          </div>
          <div className="cd__row" data-8b-motion="roll" style={{ '--roll-delay': "0.08s" } as CSSProperties}>
            <dt className="m-text-7">Cameras</dt>
            <dd className="m-text">On every corridor, lift and the yard, recordings kept for thirty days.</dd>
          </div>
          <div className="cd__row" data-8b-motion="roll" style={{ '--roll-delay': "0.16s" } as CSSProperties}>
            <dt className="m-text-7">People</dt>
            <dd className="m-text">Staff on site from 7:00 to 21:00 and a guard walking the floors at night.</dd>
          </div>
          <div className="cd__row" data-8b-motion="roll">
            <dt className="m-text-7">Cover</dt>
            <dd className="m-text">Contents insured up to £2,000 in the price; more from £1 a week.</dd>
          </div>
        </dl>
        <figure className="cd__photo" data-8b-motion="paste">
          <img src="https://images.unsplash.com/photo-1786306781460-3d2171115b5d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHN0b3JhZ2UlMjB1bml0fGVufDF8MHx8fDE3OTE0NDM2OTl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1030&q=60" alt="A long corridor of green metal unit doors, each with its own padlock" width="1600" height="1067" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
