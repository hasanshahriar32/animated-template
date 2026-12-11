import type { CSSProperties } from 'react';

/** facilities: big "Under one roof" headline, a lead line with a button, and three tiles for lanes, kitchen and bar (animation: scene:roof) */
export default function Roof() {
  return (
    <section id="roof" data-8b-section="facilities">
      <div className="rf-head">
        <h1 className="m-text rf-title" data-8b-motion="rise" data-8b-enter="90%">Under<br />one roof</h1>
        <div className="rf-side">
          <p className="m-text-3 rf-lead">Roll in, rack up, stay late. Sixteen lanes, a kitchen and a bar until 1am, and glow bowling every Friday.</p>
          {" "}
          <a className="m-btn-3" href="#contact">
            <span className="m-btn-3__label">Book a lane</span>
          </a>
        </div>
      </div>
      <div className="rf-tiles" data-8b-items=":scope > .rf-tile" data-8b-fixed="3">
        <article className="rf-tile">
          <svg className="rf-icon" viewBox="0 0 26 26" aria-hidden="true">
            <path d="M5 2v22M13 2v22M21 2v22" />
          </svg>
          {" "}
          <h3 className="m-text rf-word" data-8b-motion="stamp" style={{ '--stamp-delay': "0s" } as CSSProperties}>Lanes</h3>
          <div className="rf-facts">
            <p className="m-text-2">Sixteen lanes, eight with bumpers that pop up at a button and ramps for small bowlers.</p>
            <p className="m-text-4">From £6.50 a game, shoes included</p>
          </div>
        </article>
        <article className="rf-tile">
          <svg className="rf-icon" viewBox="0 0 26 26" aria-hidden="true">
            <path d="M7 2v8a3 3 0 0 0 6 0V2M10 13v11M19 24V2c-3 2-4 6-4 10h4" />
          </svg>
          {" "}
          <h3 className="m-text rf-word" data-8b-motion="stamp" style={{ '--stamp-delay': "0.08s" } as CSSProperties}>Kitchen</h3>
          <div className="rf-facts">
            <p className="m-text-2">Smash burgers, loaded fries and thick shakes, ordered from the lane screen and brought to your seat.</p>
            <p className="m-text-4">Served until 11pm, every day</p>
          </div>
        </article>
        <article className="rf-tile">
          <svg className="rf-icon" viewBox="0 0 26 26" aria-hidden="true">
            <path d="M4 3h18l-9 11zM13 14v9M8 23h10" />
          </svg>
          {" "}
          <h3 className="m-text rf-word" data-8b-motion="stamp" style={{ '--stamp-delay': "0.16s" } as CSSProperties}>Bar</h3>
          <div className="rf-facts">
            <p className="m-text-2">Sheffield beers on tap, slushy cocktails and a jukebox that every lane gets to feed.</p>
            <p className="m-text-4">Open until 1am Friday and Saturday</p>
          </div>
        </article>
      </div>
    </section>
  );
}
