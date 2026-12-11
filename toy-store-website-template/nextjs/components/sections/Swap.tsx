import type { CSSProperties } from 'react';

/** swap: trade-in credit: heading, three rule pills and a ribbon beside a photo of old toys with a magnifying lens (animation: scene:swap) */
export default function Swap() {
  return (
    <section id="swap" data-8b-section="swap" aria-labelledby="swap-title">
      <div className="sw-grid u-wrap">
        <div className="sw-text">
          <h2 id="swap-title" className="m-text-3">The swap box</h2>
          <p className="m-text-4">Outgrown it? Bring it in clean and working and we'll give you credit to spend in the shop. Every toy in the swap box has had a life before.</p>
          <ul className="sw-rules" aria-label="Swap rules" data-8b-items=":scope > li">
            <li>
              <span className="m-badge-2">Clean and working</span>
            </li>
            <li>
              <span className="m-badge-3">All the pieces, or most</span>
            </li>
            <li>
              <span className="m-badge">Credit never expires</span>
            </li>
          </ul>
          {" "}
          <svg className="sw-ribbon" data-8b-motion="wiggle" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true" style={{ '--wiggle-stroke-dashoffset-from': "420px", '--wiggle-stroke-dasharray-from': "420.196px", '--wiggle-stroke-dasharray-to': "420.196px" } as CSSProperties}>
            <path d="M6 30C40 6 70 6 100 30S160 54 200 30 260 6 300 30 360 54 394 30" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <figure className="sw-figure">
          <div className="sw-frame" style={{ '--lx': 46, '--ly': 58 } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1561584297-91718347e42d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Ym94JTIwb2YlMjBvbGQlMjB0b3lzfGVufDF8MHx8fDE3OTE0MTQ1MDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1390&amp;q=60" alt="A table crowded with old toy cars, a pink coach, a tin airliner and small figures" width="5328" height="4000" loading="lazy" />
            {" "}
            <div className="sw-lens" aria-hidden="true">
              <img src="https://images.unsplash.com/photo-1561584297-91718347e42d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Ym94JTIwb2YlMjBvbGQlMjB0b3lzfGVufDF8MHx8fDE3OTE0MTQ1MDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1390&amp;q=60" alt="" width="5328" height="4000" loading="lazy" />
            </div>
          </div>
          <figcaption>
            <ol className="sw-notes" data-8b-items=":scope > li" data-8b-fixed="3">
              <li className="m-text" data-x="31" data-y="40">A pink coach, traded in by twins who now ride a real one to school.</li>
              <li className="m-text" data-x="83" data-y="69">A rubber-headed boy and a green alien. They came in together and leave together.</li>
              <li className="m-text" data-x="46" data-y="58">A tin airliner that flew laps of a living room in Hove for forty years.</li>
            </ol>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
