import type { CSSProperties } from 'react';

/** services: black panel with six dark service tiles (access scaffolds, temporary roofs, chimneys and roofs, facade retention, fans and gantries, stairs and loading bays) and a yellow rule under them (animation: scene:level) */
export default function Services() {
  return (
    <section id="services" className="m-surface-3 is-dark" data-8b-section="services" aria-labelledby="services-title">
      <div className="sv-head">
        <h2 className="m-text-3" id="services-title"><span className="is-muted">What we</span> put up.</h2>
        <p className="m-text">Six kinds of access from our own stock: tube and fittings where the building is awkward, system scaffold where speed and repetition pay.</p>
      </div>
      <ul className="sv-bays" data-8b-items="">
        <li className="sv-bay m-surface-4" style={{ '--services-li-sv-bay-translate-from-2': "-32.016%", '--services-li-sv-bay-translate-from-2-t': "-32.016%", '--services-li-sv-bay-translate-from': "-16%" } as CSSProperties}>
          <span className="sv-use m-text-6">Houses to high-rise</span>
          <div>
            <h3 className="m-text-5">Access scaffolds</h3>
            <p className="m-text-7">Independent and putlog scaffolds for brickwork, render, windows and roofs, boarded at every lift you work from.</p>
          </div>
        </li>
        <li className="sv-bay m-surface-4" style={{ '--services-li-sv-bay-translate-from-2': "18.009%", '--services-li-sv-bay-translate-from-2-t': "18.009%", '--services-li-sv-bay-translate-from': "9%" } as CSSProperties}>
          <span className="sv-use m-text-6">Open buildings</span>
          <div>
            <h3 className="m-text-5">Temporary roofs</h3>
            <p className="m-text-7">Sheeted roofs over a stripped building, so the work carries on through a Yorkshire winter.</p>
          </div>
        </li>
        <li className="sv-bay m-surface-4" style={{ '--services-li-sv-bay-translate-from-2': "-47.64px", '--services-li-sv-bay-translate-from-2-t': "-33.6px", '--services-li-sv-bay-translate-from': "-6%" } as CSSProperties}>
          <span className="sv-use m-text-6">Often in a day</span>
          <div>
            <h3 className="m-text-5">Chimneys and roofs</h3>
            <p className="m-text-7">Chimney stacks, gutters, ridges and dormers, put up and struck around the trades who need them.</p>
          </div>
        </li>
        <li className="sv-bay m-surface-4" style={{ '--services-li-sv-bay-translate-from-2': "36.018%", '--services-li-sv-bay-translate-from-2-t': "36.018%", '--services-li-sv-bay-translate-from': "18%" } as CSSProperties}>
          <span className="sv-use m-text-6">Engineered</span>
          <div>
            <h3 className="m-text-5">Façade retention</h3>
            <p className="m-text-7">Frames that hold a historic front upright while the building behind it is taken down and rebuilt.</p>
          </div>
        </li>
        <li className="sv-bay m-surface-4" style={{ '--services-li-sv-bay-translate-from-2': "-22.011%", '--services-li-sv-bay-translate-from-2-t': "-22.011%", '--services-li-sv-bay-translate-from': "-11%" } as CSSProperties}>
          <span className="sv-use m-text-6">Beside the public</span>
          <div>
            <h3 className="m-text-5">Fans and gantries</h3>
            <p className="m-text-7">Debris fans, pavement gantries and crash decks that keep the street open underneath the work.</p>
          </div>
        </li>
        <li className="sv-bay m-surface-4" style={{ '--services-li-sv-bay-translate-from-2': "31.76px", '--services-li-sv-bay-translate-from-2-t': "22.4px", '--services-li-sv-bay-translate-from': "4%" } as CSSProperties}>
          <span className="sv-use m-text-6">Materials in, people up</span>
          <div>
            <h3 className="m-text-5">Stairs and loading bays</h3>
            <p className="m-text-7">Stair towers, hoist runs and loading bays sized to what your trades lift and how often.</p>
          </div>
        </li>
      </ul>
      <div className="sv-datum" aria-hidden="true" />
    </section>
  );
}
