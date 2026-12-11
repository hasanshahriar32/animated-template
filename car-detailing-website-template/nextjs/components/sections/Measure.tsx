import type { CSSProperties } from 'react';

/** measure: a sheet of twelve panels with paint depth in microns and a bar for each; one flagged as resprayed (animation: scene:measure-scan) */
export default function Measure() {
  return (
    <section id="measure" className="measure" data-8b-section="measure">
      <div className="measure__grid">
        <div className="measure__head">
          <p className="m-cap" data-8b-motion="bracket" data-8b-enter="90%">
            <span className="m-cap__bracket" aria-hidden="true">[</span>
            <span className="m-cap__label">Paint readings</span>
            <span className="m-cap__bracket" aria-hidden="true">]</span>
          </p>
          <h2 className="m-text-2">We read the paint before we cut it.</h2>
          <p className="m-text">Clear coat is thinner than a sheet of paper. Before a polisher touches the car we take a gauge reading on every panel, so correction stops where the clear coat says stop. The readings go home with you — these are from an estate that came in last month.</p>
        </div>
        <div className="measure__sheet">
          <p className="m-text-3 measure__legend">
            <span>Panel</span>
            <span>Paint depth</span>
            <span>Microns</span>
          </p>
          <ol className="measure__rows" data-8b-items=":scope > .measure__row" data-8b-fixed="12">
            <li className="measure__row" style={{ '--measure-v': "118" } as CSSProperties}>
              <span className="m-text">Bonnet</span>
              <span className="measure__bar" aria-hidden="true">
                <span className="measure__fill" />
              </span>
              <data className="m-text measure__value" value="118">118 µm</data>
            </li>
            <li className="measure__row" style={{ '--measure-v': "124" } as CSSProperties}>
              <span className="m-text">Roof</span>
              <span className="measure__bar" aria-hidden="true">
                <span className="measure__fill" />
              </span>
              <data className="m-text measure__value" value="124">124 µm</data>
            </li>
            <li className="measure__row" style={{ '--measure-v': "112" } as CSSProperties}>
              <span className="m-text">Tailgate</span>
              <span className="measure__bar" aria-hidden="true">
                <span className="measure__fill" />
              </span>
              <data className="m-text measure__value" value="112">112 µm</data>
            </li>
            <li className="measure__row" style={{ '--measure-v': "121" } as CSSProperties}>
              <span className="m-text">Front left wing</span>
              <span className="measure__bar" aria-hidden="true">
                <span className="measure__fill" />
              </span>
              <data className="m-text measure__value" value="121">121 µm</data>
            </li>
            <li className="measure__row" style={{ '--measure-v': "117" } as CSSProperties}>
              <span className="m-text">Front right wing</span>
              <span className="measure__bar" aria-hidden="true">
                <span className="measure__fill" />
              </span>
              <data className="m-text measure__value" value="117">117 µm</data>
            </li>
            <li className="measure__row" style={{ '--measure-v': "126" } as CSSProperties}>
              <span className="m-text">Front left door</span>
              <span className="measure__bar" aria-hidden="true">
                <span className="measure__fill" />
              </span>
              <data className="m-text measure__value" value="126">126 µm</data>
            </li>
            <li className="measure__row" style={{ '--measure-v': "119" } as CSSProperties}>
              <span className="m-text">Front right door</span>
              <span className="measure__bar" aria-hidden="true">
                <span className="measure__fill" />
              </span>
              <data className="m-text measure__value" value="119">119 µm</data>
            </li>
            <li className="measure__row measure__row--flag" style={{ '--measure-v': "214" } as CSSProperties}>
              <span className="m-text">Rear left door</span>
              <span className="measure__bar" aria-hidden="true">
                <span className="measure__fill" />
              </span>
              <data className="m-text measure__value" value="214">214 µm</data>
              <span className="m-text-3 measure__flag">Resprayed panel — refined by hand only</span>
            </li>
            <li className="measure__row" style={{ '--measure-v': "122" } as CSSProperties}>
              <span className="m-text">Rear right door</span>
              <span className="measure__bar" aria-hidden="true">
                <span className="measure__fill" />
              </span>
              <data className="m-text measure__value" value="122">122 µm</data>
            </li>
            <li className="measure__row" style={{ '--measure-v': "109" } as CSSProperties}>
              <span className="m-text">Rear left quarter</span>
              <span className="measure__bar" aria-hidden="true">
                <span className="measure__fill" />
              </span>
              <data className="m-text measure__value" value="109">109 µm</data>
            </li>
            <li className="measure__row" style={{ '--measure-v': "113" } as CSSProperties}>
              <span className="m-text">Rear right quarter</span>
              <span className="measure__bar" aria-hidden="true">
                <span className="measure__fill" />
              </span>
              <data className="m-text measure__value" value="113">113 µm</data>
            </li>
            <li className="measure__row" style={{ '--measure-v': "98" } as CSSProperties}>
              <span className="m-text">Rear bumper</span>
              <span className="measure__bar" aria-hidden="true">
                <span className="measure__fill" />
              </span>
              <data className="m-text measure__value" value="98">98 µm</data>
            </li>
          </ol>
          <p className="m-text measure__foot">Factory paint on this car: 95–130 µm. Bars to 240 µm.</p>
          {" "}
          <span className="measure__scan" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
