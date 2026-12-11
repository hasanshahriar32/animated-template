import type { CSSProperties } from 'react';

/** zones: a huge lowercase heading that pool-blue water rises through, a lead, three zone rows with ride lists and a closing serif line with two links (animation: scene:zones) */
export default function Zones() {
  return (
    <section id="zones" data-8b-section="zones">
      <div className="zones__head">
        <div className="zones__water">
          <h2 className="m-text-2 zones__title wrap" style={{ '--len': "19" } as CSSProperties}>what's in the water</h2>
        </div>
      </div>
      <div className="zones__body wrap">
        <p className="m-text-6 zones__lead" data-8b-motion="surface" data-8b-enter="90%">Three zones and one current running through all of them, from a nine-storey drop to a pool you can stand up in.</p>
        <ul className="zones__list" data-8b-items=":scope > li">
          <li className="zones__row" data-8b-motion="surface" data-8b-enter="90%">
            <span className="zones__rule" aria-hidden="true" data-8b-motion="ripple" data-8b-enter="90%" />
            {" "}
            <h3 className="m-text-3 zones__name">Thrill Tower —</h3>
            <p className="m-text zones__text">Nine storeys of tube and trapdoor. Clear the height sign at the bottom of the stairs and you can ride every one.</p>
            <ul className="zones__rides m-text" data-8b-items=":scope > li">
              <li>The Kraken</li>
              <li>Corkscrew</li>
              <li>Black Hole</li>
              <li>Free Fall</li>
              <li>Twin Racer</li>
              <li>The Boomerang</li>
            </ul>
          </li>
          <li className="zones__row" data-8b-motion="surface" data-8b-enter="90%">
            <span className="zones__rule" aria-hidden="true" data-8b-motion="ripple" data-8b-enter="90%" />
            {" "}
            <h3 className="m-text-3 zones__name">The Lagoon —</h3>
            <p className="m-text zones__text">A wave pool, a lazy river and a heated beach of real sand, with a hot pool for the in-between.</p>
            <ul className="zones__rides m-text" data-8b-items=":scope > li">
              <li>Big Swell</li>
              <li>The Long Way Round</li>
              <li>Rapids Run</li>
              <li>Hot Pool</li>
              <li>Sandbank Beach</li>
              <li>Cabanas</li>
            </ul>
          </li>
          <li className="zones__row" data-8b-motion="surface" data-8b-enter="90%">
            <span className="zones__rule" aria-hidden="true" data-8b-motion="ripple" data-8b-enter="90%" />
            {" "}
            <h3 className="m-text-3 zones__name">Shallows —</h3>
            <p className="m-text zones__text">Knee-deep water, small slides and a giant tipping bucket, built for anyone under 1.2 metres and their grown-ups.</p>
            <ul className="zones__rides m-text" data-8b-items=":scope > li">
              <li>Tipping Bucket</li>
              <li>Little Kraken</li>
              <li>Splash Pad</li>
              <li>Toddler Cove</li>
              <li>Duck Race</li>
              <li>Baby Slides</li>
            </ul>
          </li>
        </ul>
        <div className="zones__cta" data-8b-motion="surface" data-8b-enter="90%">
          <p className="m-text-4">Ready to get wet?</p>
          {" "}
          <span className="zones__divider" aria-hidden="true" />
          {" "}
          <a className="m-link" href="#passes">buy a band</a>
          {" "}
          <a className="m-link" href="#visit">plan the trip</a>
        </div>
      </div>
    </section>
  );
}
