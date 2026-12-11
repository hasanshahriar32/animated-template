import ArrivalSection from '@/components/ui/ArrivalSection';

/** opening: two screens: a lake under fog with the headline, intro, two actions and live-looking readings; then a warm rest room, a three-line heading and three floating photos (animation: scene:arrival) */
export default function Arrival() {
  return (
    <ArrivalSection>
      <div className="op-stage-wrap">
        <div className="op-stage">
          <img className="op-room" src="https://images.unsplash.com/photo-1758861356142-546a3822ab1a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHNhdW5hJTIwaW50ZXJpb3IlMjB3aW5kb3d8ZW58MXwwfHx8MTc5MTM4NDEwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A wood stove burning in the rest room, with a glass wall onto the lake and the pines" width="1600" height="1200" fetchPriority="low" />
          {" "}
          <div className="op-room-shade" />
          <div className="op-room-dark" />
        </div>
      </div>
      <div className="op-first">
        <div className="op-hold">
          <div className="op-lake-wrap">
            <img className="op-lake" src="https://images.unsplash.com/photo-1781883377971-0984fccbbaa7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZvZ2d5JTIwcGluZSUyMGZvcmVzdCUyMGxha2V8ZW58MXwwfHx8MTc5MTM4NDEyN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="Mist lying on the dark water of Ellery Water below a pine forest" width="1600" height="857" fetchPriority="high" />
          </div>
          <div className="op-veil" aria-hidden="true">
            <span className="op-fog op-fog--1" />
            <span className="op-fog op-fog--2" />
            <span className="op-fog op-fog--3" />
          </div>
        </div>
        <div className="op-hero">
          <h1 className="m-text-2">Heat, cold, and the quiet after.</h1>
          <p className="m-text-5">A sauna and bathing house on the north shore of Ellery Water. Four saunas, a lake that stays cold all year, and nothing you need to bring.</p>
          <div className="op-actions">
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Book a day</span>
            </a>
            {" "}
            <a className="m-link" href="#round">
              <span className="m-link__label">Walk the round</span>
            </a>
          </div>
        </div>
        <dl className="op-readings">
          <div>
            <dt className="m-text-4">Sauna</dt>
            <dd className="is-hot">86°</dd>
          </div>
          <div>
            <dt className="m-text-4">Lake</dt>
            <dd className="is-cold">7°</dd>
          </div>
          <div>
            <dt className="m-text-4">Open today</dt>
            <dd>08:00–22:00</dd>
          </div>
        </dl>
      </div>
      <div className="op-second">
        <p className="m-rail">The house</p>
        <div className="op-copy">
          <h2 className="m-text-3 op-title">
            <span className="op-line">Leave the city</span>
            <span className="op-line">at the shore,</span>
            <span className="op-line">come back slower</span>
          </h2>
          <p className="m-text">Brume began with a smoke sauna, a jetty and one rule: no phones past the changing room. Ten years on the rule has not changed. You move between heat and cold water until your head goes quiet, then rest by the stove and watch the mist lift off the lake.</p>
          {" "}
          <a className="m-link" href="#house">
            <span className="m-link__label">How the house was built</span>
          </a>
        </div>
        <div className="op-floats">
          <figure className="m-photo op-float op-float--1" data-depth="160">
            <img src="https://images.unsplash.com/photo-1749561532113-80b8e0f918bd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d2F0ZXIlMjBwb3VyZWQlMjBzYXVuYSUyMHN0b25lc3xlbnwxfDF8fHwxNzkxMzg0MTg5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Steam rising from hot stones as water is poured from a ladle" width="1600" height="2400" loading="lazy" />
          </figure>
          <figure className="m-photo op-float op-float--2" data-depth="300">
            <img src="https://images.unsplash.com/photo-1625774725140-39e0ab1358f6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHdhdGVyJTIwcmlwcGxlJTIwZGFya3xlbnwxfDF8fHwxNzkxMzg0MTkyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=210&q=60" alt="Rings spreading on still lake water at dusk" width="1600" height="2844" loading="lazy" />
          </figure>
          <figure className="m-photo op-float op-float--3" data-depth="220">
            <img src="https://images.unsplash.com/photo-1770625467797-e1945217b73a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3RlYW0lMjByb29tJTIwdGlsZXN8ZW58MXwxfHx8MTc5MTM4NDIxMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=320&q=60" alt="Low light along the benches of the window sauna" width="1600" height="2400" loading="lazy" />
          </figure>
        </div>
      </div>
    </ArrivalSection>
  );
}
