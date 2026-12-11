import type { CSSProperties } from 'react';

/** emergency: dark emergency block: heading, the phone number as a giant orange link filling the width, three first steps and a gas flame photo (animation: scene:emergency) */
export default function Emergency() {
  return (
    <section id="emergency" className="l-clip" data-8b-section="emergency" aria-labelledby="emergency-title">
      <div className="em__top">
        <h2 className="em__title m-text-5" id="emergency-title">Burst pipe, no heat, no hot water? Call us, day or night.</h2>
        <p className="em__tag m-text-3">
          <svg className="m-star" viewBox="-60 -60 120 120" aria-hidden="true">
            <path d="M-13 -22.52L-13 -44A13 13 0 0 1 13 -44L13 -22.52L31.61 -33.26A13 13 0 0 1 44.61 -10.74L26 0L44.61 10.74A13 13 0 0 1 31.61 33.26L13 22.52L13 44A13 13 0 0 1 -13 44L-13 22.52L-31.61 33.26A13 13 0 0 1 -44.61 10.74L-26 0L-44.61 -10.74A13 13 0 0 1 -31.61 -33.26Z" />
          </svg>
          <span>Every hour of every day</span>
        </p>
      </div>
      {" "}
      <a data-8b-placeholder="phone" className="em__number m-text-2" href="tel:+441140000000">
        <span style={{ '--len': "13" } as CSSProperties}>0114 000 0000</span>
      </a>
      {" "}
      <div className="em__foot">
        <p className="m-text-6">An engineer at most Sheffield postcodes within 90 minutes, at the same hourly rate at 3 a.m. as at 3 p.m.</p>
        <ol className="em__tips" data-8b-items=":scope > li">
          <li>
            <span className="m-badge">1</span>
            <p className="m-text">Turn the stopcock clockwise until it stops. It's usually under the kitchen sink.</p>
          </li>
          <li>
            <span className="m-badge">2</span>
            <p className="m-text">Switch the boiler off at its fused spur and leave any lights off that water has reached.</p>
          </li>
          <li>
            <span className="m-badge">3</span>
            <p className="m-text">Lift what you can off the floor, put towels down and call us. We'll talk you through the rest.</p>
          </li>
        </ol>
        <figure className="em__pic m-band">
          <img src="https://images.unsplash.com/photo-1622308023558-2130696ec5cd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Ymx1ZSUyMGdhcyUyMGZsYW1lfGVufDF8MHx8fDE3OTE0MDUwMTJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" width="1600" height="1067" alt="A ring of blue gas flames in the dark" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
