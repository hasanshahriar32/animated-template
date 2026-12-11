import type { CSSProperties } from 'react';

/** pricing: three timed passes on an 08-22 time axis with a marker that sweeps across and lights the pass it is inside (animation: scene:passes-hours) */
export default function Passes() {
  return (
    <section id="passes" className="l-sec" data-8b-section="pricing" aria-labelledby="passes-title">
      <p className="m-rail">Passes</p>
      <div className="ps-head">
        <h2 id="passes-title" className="m-text-3">
          <span>Choose</span>
          <span>your hours</span>
        </h2>
        <p className="m-text-5" data-8b-motion="steam">Every pass includes a robe, towels, all four saunas, the lake and tea by the stove.</p>
      </div>
      <div className="ps-board">
        <ol className="ps-axis m-text-4" aria-hidden="true">
          <li>08</li>
          <li>10</li>
          <li>12</li>
          <li>14</li>
          <li>16</li>
          <li>18</li>
          <li>20</li>
          <li>22</li>
        </ol>
        <ul className="ps-list" data-8b-items=":scope > .ps-pass" data-8b-fixed="3">
          <li className="ps-pass" data-from="8" data-to="12" style={{ '--from': "0", '--to': "4" } as CSSProperties}>
            <div className="ps-track" aria-hidden="true">
              <span className="ps-band" />
            </div>
            <h3 className="m-text-7">Morning</h3>
            <p className="m-text-6"><time dateTime="08:00">08:00</time>–<time dateTime="12:00">12:00</time>, coffee and rye at the stove</p>
            <p className="ps-price m-text-5">£38</p>
            {" "}
            <a className="m-link" href="#visit">
              <span className="m-link__label">Book a morning</span>
            </a>
          </li>
          <li className="ps-pass" data-from="8" data-to="22" style={{ '--from': "0", '--to': "14" } as CSSProperties}>
            <div className="ps-track" aria-hidden="true">
              <span className="ps-band" />
            </div>
            <h3 className="m-text-7">Full day</h3>
            <p className="m-text-6"><time dateTime="08:00">08:00</time>–<time dateTime="22:00">22:00</time>, lunch at the long table included</p>
            <p className="ps-price m-text-5">£64</p>
            {" "}
            <a className="m-link" href="#visit">
              <span className="m-link__label">Book a full day</span>
            </a>
          </li>
          <li className="ps-pass" data-from="17" data-to="22" style={{ '--from': "9", '--to': "14" } as CSSProperties}>
            <div className="ps-track" aria-hidden="true">
              <span className="ps-band" />
            </div>
            <h3 className="m-text-7">Evening</h3>
            <p className="m-text-6"><time dateTime="17:00">17:00</time>–<time dateTime="22:00">22:00</time>, lanterns on the jetty and the smoke sauna</p>
            <p className="ps-price m-text-5">£42</p>
            {" "}
            <a className="m-link" href="#visit">
              <span className="m-link__label">Book an evening</span>
            </a>
          </li>
        </ul>
        {" "}
        <span className="ps-marker" aria-hidden="true" />
      </div>
      <p className="ps-note m-text-6">Under-16s bathe free with an adult on weekend mornings. Ten-visit cards and gift cards for any pass are sold at the desk and by email.</p>
    </section>
  );
}
