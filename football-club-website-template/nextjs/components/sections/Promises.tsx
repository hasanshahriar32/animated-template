import type { CSSProperties } from 'react';

/** promises: four club promises, each a big line that a black field sweeps across, with a sentence (animation: scene:promises) */
export default function Promises() {
  return (
    <section id="promises" data-8b-section="promises" aria-labelledby="promises-title">
      <div className="promises__head">
        <h2 className="m-text-2" id="promises-title" data-8b-motion="shift"><span className="line">Four</span> <span className="line">promises</span></h2>
        <p className="m-text promises__intro">Written by parents in 1987 and still pinned to the clubhouse door. Every coach signs them before their first session.</p>
      </div>
      <ol className="promises__list" data-8b-items=":scope > .promises__item" data-8b-fixed="4">
        <li className="promises__item">
          <div className="promises__band">
            <span className="promises__field" aria-hidden="true" />
            <p className="promises__line" style={{ '--len': "16" } as CSSProperties}>Everybody plays.</p>
          </div>
          <p className="m-text promises__text">Up to under 12, every child gets equal minutes. After that, nobody plays less than half a match.</p>
        </li>
        <li className="promises__item">
          <div className="promises__band">
            <span className="promises__field" aria-hidden="true" />
            <p className="promises__line" style={{ '--len': "19" } as CSSProperties}>No trials under 13.</p>
          </div>
          <p className="m-text promises__text">You don’t earn a place in a squad. You turn up, you train, and you’re in the team.</p>
        </li>
        <li className="promises__item">
          <div className="promises__band">
            <span className="promises__field" aria-hidden="true" />
            <p className="promises__line" style={{ '--len': "18" } as CSSProperties}>First kit is free.</p>
          </div>
          <p className="m-text promises__text">Shirt, shorts and socks are on us for the first season. Boots come from the Thursday swap.</p>
        </li>
        <li className="promises__item">
          <div className="promises__band">
            <span className="promises__field" aria-hidden="true" />
            <p className="promises__line" style={{ '--len': "17" } as CSSProperties}>Coaches who stay.</p>
          </div>
          <p className="m-text promises__text">Our coaches stay with their squad for at least two seasons, and most stay a lot longer.</p>
        </li>
      </ol>
    </section>
  );
}
