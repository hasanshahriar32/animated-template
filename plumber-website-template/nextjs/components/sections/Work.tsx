import type { CSSProperties } from 'react';

/** work: four recent jobs as panoramic photo cards that stack as you scroll, each with a title, three tags and a line (animation: scene:work) */
export default function Work() {
  return (
    <section id="work" className="l-clip" data-8b-section="work" aria-labelledby="work-title">
      <div className="wk__head">
        <h2 className="wk__title m-text-2" id="work-title" data-8b-motion="relay" data-8b-items=":scope > span">
          <span style={{ '--len': "6" } as CSSProperties}>Recent</span>
          <span style={{ '--len': "4" } as CSSProperties}>jobs</span>
        </h2>
        <p className="wk__lead m-text-6">Four jobs from the last month, photographed on the day we finished.</p>
      </div>
      <ol className="wk__stack" data-8b-items=":scope > li" data-8b-fixed="4">
        <li className="wk__card">
          <figure className="wk__band m-band">
            <img src="https://images.unsplash.com/photo-1721825157088-1cf9e64ddba5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGJhdGhyb29tJTIwcmVub3ZhdGlvbnxlbnwxfDB8fHwxNzkxNDA1MDkyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1350&q=60" width="1600" height="1067" alt="A finished bathroom with a freestanding bath, a black-framed shower screen and a floating vanity" loading="lazy" />
          </figure>
          <div className="wk__meta">
            <h3 className="m-text-5">Bathroom refit, Nether Edge</h3>
            <ul className="wk__tags">
              <li className="m-badge">Bathrooms</li>
              <li className="m-badge">6 days</li>
              <li className="m-badge">S7</li>
            </ul>
            <p className="m-text-4">Freestanding bath and walk-in shower; old lead pipework replaced back to the stopcock.</p>
          </div>
          <div className="wk__dim" aria-hidden="true" />
        </li>
        <li className="wk__card">
          <figure className="wk__band m-band">
            <img src="https://images.unsplash.com/photo-1650551182991-b07558247564?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Ym9pbGVyJTIwaW5zdGFsbGF0aW9ufGVufDF8MHx8fDE3OTE0MDUwOTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1350&q=60" width="1600" height="1064" alt="A plant room of insulated pipes, valves, gauges and a pump above an orange boiler" loading="lazy" />
          </figure>
          <div className="wk__meta">
            <h3 className="m-text-5">Plant room, Kelham Island</h3>
            <ul className="wk__tags">
              <li className="m-badge">Heating</li>
              <li className="m-badge">9 days</li>
              <li className="m-badge">S3</li>
            </ul>
            <p className="m-text-4">Two boilers on one header for a block of twelve flats, with a pump that turns itself down at night.</p>
          </div>
          <div className="wk__dim" aria-hidden="true" />
        </li>
        <li className="wk__card">
          <figure className="wk__band m-band">
            <img src="https://images.unsplash.com/photo-1596652832618-c1b013dd5cfd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dW5kZXJmbG9vciUyMGhlYXRpbmclMjBwaXBlc3xlbnwxfDB8fHwxNzkxNDA1MDEzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1350&q=60" width="1600" height="1067" alt="Curved rows of underfloor heating pipe laid across a large floor" loading="lazy" />
          </figure>
          <div className="wk__meta">
            <h3 className="m-text-5">Underfloor, Dore</h3>
            <ul className="wk__tags">
              <li className="m-badge">Underfloor</li>
              <li className="m-badge">4 days</li>
              <li className="m-badge">S17</li>
            </ul>
            <p className="m-text-4">An open-plan extension on six zones, laid before the screed and pressure-tested overnight.</p>
          </div>
          <div className="wk__dim" aria-hidden="true" />
        </li>
        <li className="wk__card">
          <figure className="wk__band m-band">
            <img src="https://images.unsplash.com/photo-1646592491489-ebdf758b9d11?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8a2l0Y2hlbiUyMHNpbmslMjBwbHVtYmluZ3xlbnwxfDB8fHwxNzkxNDA1MDk0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1350&q=60" width="1600" height="1067" alt="A white kitchen with a steel sink and a tall chrome tap under the window" loading="lazy" />
          </figure>
          <div className="wk__meta">
            <h3 className="m-text-5">Kitchen move, Walkley</h3>
            <ul className="wk__tags">
              <li className="m-badge">Plumbing</li>
              <li className="m-badge">2 days</li>
              <li className="m-badge">S6</li>
            </ul>
            <p className="m-text-4">Sink, dishwasher and washing machine moved to the other wall, with a new stopcock you can actually reach.</p>
          </div>
          <div className="wk__dim" aria-hidden="true" />
        </li>
      </ol>
    </section>
  );
}
