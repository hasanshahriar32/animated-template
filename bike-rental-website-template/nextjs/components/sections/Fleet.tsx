import type { CSSProperties } from 'react';

/** fleet: held stage that steps through four bikes: the next photo wipes in from the right while the name tabs and text change (animation: scene:fleet) */
export default function Fleet() {
  return (
    <section id="fleet" data-8b-section="fleet">
      <header className="l-head l-wrap">
        <span className="m-rule" data-8b-motion="rule" data-8b-enter="90%" />
        {" "}
        <div className="l-head__row">
          <h2 className="m-text-3 l-head__title"><span className="m-mark" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%"><span className="m-mark__plus" /></span>Four bikes, one push</h2>
          <p className="m-text-4 l-head__note" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">Every bike has the same motor rules: assist while you pedal, up to 15.5 mph. What changes is the frame, the load and the range.</p>
        </div>
      </header>
      <div className="fleet__track">
        <div className="fleet__stage">
          <div className="fleet__list" data-8b-items=":scope > .fleet__bike" data-8b-fixed="4">
            <article className="fleet__bike">
              <figure className="fleet__photo">
                <img src="https://images.unsplash.com/photo-1665731734325-2849f05a619e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZWxlY3RyaWMlMjBiaWtlJTIwY2l0eXxlbnwxfDB8fHwxNzkxNTY3NTgxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" width="1600" height="1067" alt="A rider on a teal step-through e-bike with a front basket outside a café" loading="lazy" />
              </figure>
              <div className="fleet__text">
                <p className="m-text-4 fleet__kind">Step-through · 21 kg · riders 150–195 cm</p>
                <h3 className="m-text-6">Town</h3>
                <p className="m-text">The everyday one: a low frame you step through, an upright seat and a front basket that takes a full shopping bag. Most hires go out on a Town.</p>
                <dl className="fleet__specs m-text-4">
                  <dt>Range</dt>
                  <dd>About 80 km</dd>
                  <dt>Gears</dt>
                  <dd>Seven, plus three assist levels</dd>
                  <dt>From</dt>
                  <dd>£9 an hour</dd>
                </dl>
              </div>
            </article>
            <article className="fleet__bike">
              <figure className="fleet__photo">
                <img src="https://images.unsplash.com/photo-1618987688327-dc0b28888fe4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZWxlY3RyaWMlMjBiaWtlJTIwY2l0eXxlbnwxfDB8fHwxNzkxNTY3NTgxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" width="1600" height="1028" alt="A black fat-tyre e-bike standing under white concrete arches" loading="lazy" />
              </figure>
              <div className="fleet__text">
                <p className="m-text-4 fleet__kind">Fat tyres · 85 Nm motor · two batteries</p>
                <h3 className="m-text-6">Climber</h3>
                <p className="m-text">More torque and a second battery for the edges of the Peak: Stanage, Ladybower and back without stopping for a swap. Wide tyres keep it calm on gravel and wet setts.</p>
                <dl className="fleet__specs m-text-4">
                  <dt>Range</dt>
                  <dd>About 140 km</dd>
                  <dt>Gears</dt>
                  <dd>Nine, plus three assist levels</dd>
                  <dt>From</dt>
                  <dd>£14 an hour</dd>
                </dl>
              </div>
            </article>
            <article className="fleet__bike">
              <figure className="fleet__photo">
                <img src="https://images.unsplash.com/flagged/photo-1576934848835-f72df622a04b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2FyZ28lMjBiaWtlfGVufDF8MHx8fDE3OTE1Njc1ODR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" width="1600" height="1200" alt="A parent riding a longtail cargo bike with a child on the back and another on a tag-along" loading="lazy" />
              </figure>
              <div className="fleet__text">
                <p className="m-text-4 fleet__kind">Longtail cargo · two child seats · 60 kg on the deck</p>
                <h3 className="m-text-6">Hauler</h3>
                <p className="m-text">A long rear deck with two seats and footboards, or two big panniers for a market run. A low first gear and the strongest assist for loaded hills.</p>
                <dl className="fleet__specs m-text-4">
                  <dt>Range</dt>
                  <dd>About 70 km loaded</dd>
                  <dt>Seats</dt>
                  <dd>Two, ages one to seven</dd>
                  <dt>From</dt>
                  <dd>£16 an hour</dd>
                </dl>
              </div>
            </article>
            <article className="fleet__bike">
              <figure className="fleet__photo">
                <img src="https://images.unsplash.com/photo-1719885959196-03139e36d22c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Zm9sZGluZyUyMGJpa2V8ZW58MXwwfHx8MTc5MTU2NzU4NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" width="1600" height="1067" alt="A compact folding e-bike against a pale wall and a blue sky" loading="lazy" />
              </figure>
              <div className="fleet__text">
                <p className="m-text-4 fleet__kind">Folding · 17 kg · folds to 80 × 40 cm</p>
                <h3 className="m-text-6">Pocket</h3>
                <p className="m-text">Folds in ten seconds into a car boot or a train's luggage rack. Take it to Hope on the Hope Valley line and ride back over the tops.</p>
                <dl className="fleet__specs m-text-4">
                  <dt>Range</dt>
                  <dd>About 50 km</dd>
                  <dt>Gears</dt>
                  <dd>Three, plus three assist levels</dd>
                  <dt>From</dt>
                  <dd>£11 an hour</dd>
                </dl>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
