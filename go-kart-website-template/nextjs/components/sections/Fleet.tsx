import type { CSSProperties } from 'react';

/** fleet: four kart cards in two staggered columns, each with a photo, an age badge, a description and a spec line (demo: Cadet 120, Sprint 270, E-Night, Pro 125) */
export default function Fleet() {
  return (
    <section id="fleet" className="section fl" data-8b-section="fleet" aria-labelledby="fleet-title">
      <div className="fl__head wrap">
        <h2 className="m-text-2" id="fleet-title">Pick your kart</h2>
        <p className="m-text">Four karts on one circuit. Choose by age, height and how hard you want the corners to push back.</p>
      </div>
      <ul className="fl__grid wrap" data-8b-items="">
        <li className="fl__card m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0s" } as CSSProperties} data-8b-enter="92%">
          <figure className="fl__photo m-photo" data-8b-motion="wedge">
            <img src="https://images.unsplash.com/photo-1537735107257-b0fec32b0ee2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z28lMjBrYXJ0JTIwaGVsbWV0fGVufDF8MHx8fDE3OTE0NjY1NDN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=540&q=60" alt="A young driver in a white helmet steering a small kart along the track edge" width="6000" height="4000" loading="lazy" />
          </figure>
          <div className="fl__body">
            <span className="m-badge">Ages 8–13</span>
            {" "}
            <h3 className="m-text-3">Cadet 120</h3>
            <p className="m-text">Lighter steering and a governed engine, so young drivers learn the line before the speed.</p>
            <p className="m-text-4">From 1.3 m · 120 cc · up to 30 mph</p>
          </div>
        </li>
        <li className="fl__card m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0.08s" } as CSSProperties} data-8b-enter="92%">
          <figure className="fl__photo m-photo" data-8b-motion="wedge">
            <img src="https://images.unsplash.com/photo-1729536071383-dc36768c0db6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aW5kb29yJTIwZ28lMjBrYXJ0aW5nfGVufDF8MHx8fDE3OTE0NjY1Njh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=540&q=60" alt="A driver in a dark helmet turning an indoor kart past the kerb" width="5168" height="3448" loading="lazy" />
          </figure>
          <div className="fl__body">
            <span className="m-badge">Adults 14+</span>
            {" "}
            <h3 className="m-text-3">Sprint 270</h3>
            <p className="m-text">The house kart: a four-stroke with enough grip to make the chicane a real decision.</p>
            <p className="m-text-4">From 1.5 m · 270 cc · up to 45 mph</p>
          </div>
        </li>
        <li className="fl__card m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0.16s" } as CSSProperties} data-8b-enter="92%">
          <figure className="fl__photo m-photo" data-8b-motion="wedge">
            <img src="https://images.unsplash.com/photo-1729536071388-897eb5f3b111?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aW5kb29yJTIwZ28lMjBrYXJ0aW5nfGVufDF8MHx8fDE3OTE0NjY1Njh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=540&q=60" alt="An electric kart with bright front lights coming out of an indoor bend" width="4509" height="3008" loading="lazy" />
          </figure>
          <div className="fl__body">
            <span className="m-badge">After 9pm</span>
            {" "}
            <h3 className="m-text-3">E-Night</h3>
            <p className="m-text">Silent electric karts for the floodlit late sessions, with instant torque out of every corner.</p>
            <p className="m-text-4">From 1.5 m · 9 kW electric · up to 40 mph</p>
          </div>
        </li>
        <li className="fl__card m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0s" } as CSSProperties} data-8b-enter="92%">
          <figure className="fl__photo m-photo" data-8b-motion="wedge">
            <img src="https://images.unsplash.com/photo-1555349129-d6c70d43cfa9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z28lMjBrYXJ0JTIwcmFjaW5nfGVufDF8MHx8fDE3OTE0NjY1Mzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=540&q=60" alt="A racer in a green helmet seated in a race kart at the paddock fence" width="4024" height="2688" loading="lazy" />
          </figure>
          <div className="fl__body">
            <span className="m-badge">Licence holders</span>
            {" "}
            <h3 className="m-text-3">Pro 125</h3>
            <p className="m-text">Two-stroke race karts for league drivers and academy graduates. Bring a licence, leave the excuses.</p>
            <p className="m-text-4">Race licence · 125 cc two-stroke · up to 60 mph</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
