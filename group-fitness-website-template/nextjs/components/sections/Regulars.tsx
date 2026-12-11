import type { CSSProperties } from 'react';

/** regulars: five member quotes on cards that stand up from a flat board (animation: scene:regulars) */
export default function Regulars() {
  return (
    <section id="regulars" data-8b-section="regulars" aria-labelledby="regulars-title">
      <div className="rg__head">
        <h2 className="m-text-2" id="regulars-title">The regulars</h2>
        <p className="m-text-5">Some of them came for one free class. Some of them now have keys. What they tell us at the desk:</p>
      </div>
      <div className="rg__stage">
        <ul className="rg__board" data-8b-items=":scope > .rg__quote">
          <li className="rg__quote m-surface" style={{ '--regulars-li-rg-quote-rotate-from': "-9deg", '--regulars-li-rg-quote-rotate-to': "-1.5deg" } as CSSProperties}>
            <blockquote>
              <p className="m-text-5">“I came for the free class in 2019 and I haven’t missed a Tuesday since.”</p>
            </blockquote>
            <p className="m-text-3">Priya · Skate Fit</p>
          </li>
          <li className="rg__quote m-surface-2" style={{ '--regulars-li-rg-quote-rotate-from': "9deg", '--regulars-li-rg-quote-rotate-to': "1.5deg" } as CSSProperties}>
            <blockquote>
              <p className="m-text-5">“The only gym where I laugh more than I swear.”</p>
            </blockquote>
            <p className="m-text-3">Joe · Box Burn</p>
          </li>
          <li className="rg__quote m-surface" style={{ '--regulars-li-rg-quote-rotate-from': "-9deg", '--regulars-li-rg-quote-rotate-to': "-1.5deg" } as CSSProperties}>
            <blockquote>
              <p className="m-text-5">“Bev’s warm-up is harder than most people’s whole workout.”</p>
            </blockquote>
            <p className="m-text-3">Hannah · Step &amp; Sweat</p>
          </li>
          <li className="rg__quote m-surface-3" style={{ '--regulars-li-rg-quote-rotate-from': "9deg", '--regulars-li-rg-quote-rotate-to': "1.5deg" } as CSSProperties}>
            <blockquote>
              <p className="m-text-5">“I’m sixty-one and I bought leg warmers. No regrets at all.”</p>
            </blockquote>
            <p className="m-text-3">Carol · Stretch &amp; Unwind</p>
          </li>
          <li className="rg__quote m-surface" style={{ '--regulars-li-rg-quote-rotate-from': "-9deg", '--regulars-li-rg-quote-rotate-to': "-1.5deg" } as CSSProperties}>
            <blockquote>
              <p className="m-text-5">“Loud, friendly and very sweaty. Exactly what it says on the door.”</p>
            </blockquote>
            <p className="m-text-3">Sam · Dance Cardio</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
