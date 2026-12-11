import type { CSSProperties } from 'react';

/** routes: four ride panels that slide sideways past a held stage while a lime line fills and a disc rolls along it (animation: scene:routes) */
export default function Routes() {
  return (
    <section id="routes" data-8b-section="routes">
      <header className="l-head l-wrap">
        <span className="m-rule" data-8b-motion="rule" data-8b-enter="90%" />
        {" "}
        <div className="l-head__row">
          <h2 className="m-text-3 l-head__title"><span className="m-mark" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%"><span className="m-mark__plus" /></span>Four rides from the stands</h2>
          <p className="m-text-4 l-head__note" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">All four are loaded on the bike's screen. Distance, climb and time are at an easy pace on the middle assist level.</p>
        </div>
      </header>
      <div className="routes__track">
        <div className="routes__stage">
          <div className="routes__rail l-wrap" aria-hidden="true">
            <span className="m-rule routes__rule" />
            <span className="routes__fill" />
            <span className="routes__wheel" />
          </div>
          <div className="routes__row" data-8b-items=":scope > .routes__panel">
            <article className="routes__panel">
              <figure className="routes__photo">
                <img src="https://images.unsplash.com/photo-1755005616177-90761b770659?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y2FuYWwlMjB0b3dwYXRoJTIwYmljeWNsZXxlbnwxfDB8fHwxNzkxNTY3NjAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" width="1600" height="1067" alt="A river running between trees and brick buildings in the city" loading="lazy" />
              </figure>
              <div className="routes__text">
                <h3 className="m-text-6">Five Weirs</h3>
                <p className="m-text-4 routes__facts">From stand B · 11 km · 40 m of climb · about an hour</p>
                <p className="m-text">Down the River Don past the old steelworks and five weirs to Meadowhall, back on the other bank. Flat enough for a first ride.</p>
              </div>
            </article>
            <article className="routes__panel">
              <figure className="routes__photo">
                <img src="https://images.unsplash.com/photo-1779447326844-9f8cb91c81d0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2FuYWwlMjB0b3dwYXRoJTIwYmljeWNsZXxlbnwxfDB8fHwxNzkxNTY3NjAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" width="1600" height="900" alt="Narrowboats moored along a canal towpath beside new flats" loading="lazy" />
              </figure>
              <div className="routes__text">
                <h3 className="m-text-6">Canal basin</h3>
                <p className="m-text-4 routes__facts">From stand A · 9 km · 20 m of climb · 50 minutes</p>
                <p className="m-text">From the station to Victoria Quays, then the towpath east to the Tinsley locks. Narrowboats, herons and one café barge.</p>
              </div>
            </article>
            <article className="routes__panel">
              <figure className="routes__photo">
                <img src="https://images.unsplash.com/photo-1789952309869-4b1da44b82a9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bW9vcmxhbmQlMjByb2FkJTIwY3ljbGluZ3xlbnwxfDB8fHwxNzkxNTY3NjAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" width="1600" height="1065" alt="A cyclist with an orange backpack riding across misty moorland" loading="lazy" />
              </figure>
              <div className="routes__text">
                <h3 className="m-text-6">The Edge</h3>
                <p className="m-text-4 routes__facts">From stand D · 32 km · 480 m of climb · three hours</p>
                <p className="m-text">Up the Porter valley and out of the city onto the moor below Stanage Edge. The one climb people come back to brag about.</p>
              </div>
            </article>
            <article className="routes__panel">
              <figure className="routes__photo">
                <img src="https://images.unsplash.com/photo-1762199339651-32bb7c984903?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cmVzZXJ2b2lyJTIwaGlsbHMlMjByb2FkfGVufDF8MHx8fDE3OTE1Njc2MDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" width="1600" height="929" alt="An autumn reservoir between wooded hills under a wide sky" loading="lazy" />
              </figure>
              <div className="routes__text">
                <h3 className="m-text-6">Ladybower</h3>
                <p className="m-text-4 routes__facts">From stand E · 46 km · 620 m of climb · four hours</p>
                <p className="m-text">Out along the Loxley valley, round the reservoirs and back. Take a Climber: two batteries cover it with room to spare.</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
