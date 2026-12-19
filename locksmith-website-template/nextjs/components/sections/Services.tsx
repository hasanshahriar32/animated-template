import type { CSSProperties } from 'react';

/** services: five service lines in big capitals, each with a short note and a link, and a yellow line down the left edge (animation: scene:services) */
export default function Services() {
  return (
    <section id="services" data-8b-section="services">
      <div className="wrap sv-head">
        <h2 className="m-text-3">What we open, fix and fit</h2>
        <p className="m-text-6">Five jobs make up most of our week. Each one is priced before we start, and each one ends with a door that locks the way it should.</p>
      </div>
      <div className="wrap sv-board">
        <span className="sv-shear" aria-hidden="true" />
        {" "}
        <ol className="sv-list" data-8b-items="">
          <li className="sv-item" style={{ '--services-depth': "0.62" } as CSSProperties}>
            <h3 className="m-text-3 sv-name">Lockouts</h3>
            <div className="sv-side">
              <p className="m-text">Home, car, shop or office, any hour. We pick first and only drill if you say so.</p>
              <a className="m-link" href="#contact">Book a lockout</a>
            </div>
          </li>
          <li className="sv-item" style={{ '--services-depth': "0.18" } as CSSProperties}>
            <h3 className="m-text-3 sv-name">Rekeying</h3>
            <div className="sv-side">
              <p className="m-text">New pins and new keys in the lock you already have. The cheapest way to make old keys stop working.</p>
              <a className="m-link" href="#rekey">Rekey or replace?</a>
            </div>
          </li>
          <li className="sv-item" style={{ '--services-depth': "0.9" } as CSSProperties}>
            <h3 className="m-text-3 sv-name">Locks fitted</h3>
            <div className="sv-side">
              <p className="m-text">Deadlocks, window locks, sliding and screen-door locks, supplied and fitted to the Australian standard.</p>
              <a className="m-link" href="#contact">Ask for a quote</a>
            </div>
          </li>
          <li className="sv-item" style={{ '--services-depth': "0.38" } as CSSProperties}>
            <h3 className="m-text-3 sv-name">Safes opened</h3>
            <div className="sv-side">
              <p className="m-text">Forgotten codes, flat batteries, jammed bolts. Opened, serviced, or bolted to the floor properly.</p>
              <a className="m-link" href="#contact">Talk to Lucia</a>
            </div>
          </li>
          <li className="sv-item" style={{ '--services-depth': "0.74" } as CSSProperties}>
            <h3 className="m-text-3 sv-name">Keyless entry</h3>
            <div className="sv-side">
              <p className="m-text">Keypads and smart locks set up properly, with a real key override for the day the battery dies.</p>
              <a className="m-link" href="#contact">Plan a set-up</a>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
