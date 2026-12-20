import type { CSSProperties } from 'react';

/** opening: two screens: a dark doorway photo with a large wordmark, a tagline and two buttons, then a grey screen with a definition, a lake photo and a closing word (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" className="opening" data-8b-section="opening">
      <div className="opening__back">
        <div className="opening__stage">
          <div className="opening__door">
            <div className="opening__dim">
              <div className="opening__intro">
                <img className="opening__photo" src="https://images.unsplash.com/photo-1779268460391-16f45078855c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWVkaXRhdGlvbiUyMHJvb20lMjBsYXJnZSUyMHdpbmRvd3xlbnwxfDB8fHwxNzkxNDYyNzc1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A man sits cross-legged on the floor of a dark timber hall, facing an open doorway full of green light" width="1600" height="900" fetchPriority="high" />
              </div>
            </div>
          </div>
          {" "}
          <span className="opening__line" aria-hidden="true" data-8b-box="opening-line@section" />
        </div>
      </div>
      <div className="opening__first">
        <h1 className="m-text-7 opening__title" style={{ '--len': "4" } as CSSProperties}>Tarn</h1>
        <div className="opening__tag">
          <span className="opening__ring" aria-hidden="true" />
          {" "}
          <p className="m-text-2">A house for sitting still</p>
        </div>
        <p className="m-text-2 opening__place">Hollin Fell, Cumbria</p>
        <div className="opening__actions">
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Book a retreat</span>
          </a>
          {" "}
          <a className="m-link" href="#retreats">See the year's retreats</a>
        </div>
      </div>
      <div className="opening__second" data-8b-box="opening-second@section">
        <div className="opening__def">
          <p className="m-text-2">tarn, noun</p>
          <p className="m-text-4">A small mountain lake, held in the hollow a glacier left behind. When the wind drops, it holds the whole sky.</p>
        </div>
        <p className="m-text-2 opening__since">Sitting together<br />since 2009</p>
        <figure className="opening__water" data-8b-box="opening-water@section">
          <img src="https://images.unsplash.com/photo-1630697251837-96ed086961fa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2FiaW4lMjB3aW5kb3clMjBtb3VudGFpbiUyMGxha2UlMjBkYXJrfGVufDF8MHx8fDE3OTE0NjI3NTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=830&q=60" alt="A still mountain lake under a grey sky, forested slopes reflected in the water" width="1600" height="810" loading="lazy" />
        </figure>
        <div className="opening__about">
          <h2 className="m-text-5">We keep silence for a living</h2>
          <p className="m-text">Tarn is a meditation and retreat house on the shore of Hollin Tarn, three hundred metres above the nearest road. We teach sitting and walking meditation in plain language, keep the house quiet and cook simple food. Nothing here asks you to believe anything.</p>
        </div>
        <div className="opening__still">
          <p className="m-text-7 opening__word" style={{ '--len': "6" } as CSSProperties}>Still.</p>
          <ul className="m-text-2 opening__phrases" data-8b-items="">
            <li>the wind drops</li>
            <li>the water settles</li>
            <li>the sky arrives</li>
          </ul>
        </div>
      </div>
      <div className="opening__hold" aria-hidden="true" />
      {" "}
      <span className="mark opening-mark-1" data-8b-motion="mark" data-8b-enter="0% toggle" style={{ top: "88svh" }} aria-hidden="true" hidden />
    </section>
  );
}
