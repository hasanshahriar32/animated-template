import type { CSSProperties } from 'react';

/** hospital: the toy repair counter: a coloured card with five tilted price tags beside two photos */
export default function Hospital() {
  return (
    <section id="hospital" data-8b-section="hospital" aria-labelledby="hospital-title">
      <div className="ho-grid u-wrap">
        <div className="ho-card m-surface-4">
          <svg className="ho-burst" data-8b-motion="spin" viewBox="0 0 200 200" aria-hidden="true">
            <polygon fill="currentColor" points="100.0,0.0 117.9,44.8 158.8,19.1 146.9,65.9 195.1,69.1 158.0,100.0 195.1,130.9 146.9,134.1 158.8,180.9 117.9,155.2 100.0,200.0 82.1,155.2 41.2,180.9 53.1,134.1 4.9,130.9 42.0,100.0 4.9,69.1 53.1,65.9 41.2,19.1 82.1,44.8" />
          </svg>
          {" "}
          <h2 id="hospital-title" className="m-text-3 ho-title" data-8b-motion="slide">The toy hospital</h2>
          <p className="m-text-4 ho-lead">Bring us the bear with the loose eye, the train that stopped, the doll who lost her stuffing. Saturday mornings at the counter by the window.</p>
          <ul className="ho-tags" aria-label="Treatments and prices" data-8b-items=":scope > li">
            <li data-8b-motion="tumble" style={{ '--r': "-5deg", '--tumble-rotate-from': "-5deg" } as CSSProperties} data-8b-enter="90%">
              <span className="m-badge-3">Re-stuffing · £8</span>
            </li>
            <li data-8b-motion="tumble" style={{ '--r': "4deg", '--tumble-rotate-from': "11deg" } as CSSProperties} data-8b-enter="90%">
              <span className="m-badge">New eyes or buttons · £5</span>
            </li>
            <li data-8b-motion="tumble" style={{ '--r': "-3deg", '--tumble-rotate-from': "-11deg" } as CSSProperties} data-8b-enter="90%">
              <span className="m-badge-2">Torn seams · from £6</span>
            </li>
            <li data-8b-motion="tumble" style={{ '--r': "6deg", '--tumble-rotate-from': "17deg" } as CSSProperties} data-8b-enter="90%">
              <span className="m-badge-4">Wind-up repairs · from £10</span>
            </li>
            <li data-8b-motion="tumble" style={{ '--r': "-6deg", '--tumble-rotate-from': "-6deg" } as CSSProperties} data-8b-enter="90%">
              <span className="m-badge">Wheels and axles · £6</span>
            </li>
          </ul>
          <p className="m-text-6 ho-note">Most patients go home within a week, with a discharge note for their owner.</p>
        </div>
        <figure className="ho-photo">
          <img src="https://images.unsplash.com/photo-1769107294962-df3b0af7e782?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dGVkZHklMjBiZWFyJTIwcmVwYWlyJTIwc2V3aW5nfGVufDF8MHx8fDE3OTE0MTQ1MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="Hands re-stuffing a red teddy bear with fresh cotton" width="4608" height="3072" loading="lazy" />
        </figure>
        <figure className="ho-photo">
          <img src="https://images.unsplash.com/photo-1767777230445-3ba39170835c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dGVkZHklMjBiZWFyJTIwcmVwYWlyJTIwc2V3aW5nfGVufDF8MHx8fDE3OTE0MTQ1MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A worn corduroy teddy bear lying on a table, waiting for repair" width="3984" height="2656" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
