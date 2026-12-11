import type { CSSProperties } from 'react';

/** ritual: three ordering steps as big words: Pick, Shake, Sip */
export default function Ritual() {
  return (
    <section id="ritual" data-8b-section="ritual" aria-labelledby="ritual-title">
      <div className="ritual__head">
        <h2 className="m-text-2" id="ritual-title">How to order</h2>
        <p className="m-text-6">Three steps, about three minutes, no app needed.</p>
      </div>
      <ol className="ritual__steps" data-8b-items=":scope > li" data-8b-fixed="3">
        <li className="ritual__step" data-8b-motion="swing" style={{ '--swing-rotate-from': "-6deg" } as CSSProperties}>
          <span className="m-text-5">Step 1</span>
          {" "}
          <h3 className="ritual__word m-text-2">Pick</h3>
          <p className="m-text">Choose a signature cup or build your own on the counter screen. Tasters of any tea are free.</p>
        </li>
        <li className="ritual__step" data-8b-motion="swing" style={{ '--swing-rotate-from': "5deg" } as CSSProperties}>
          <span className="m-text-5">Step 2</span>
          {" "}
          <h3 className="ritual__word m-text-2">Shake</h3>
          <p className="m-text">We brew, pour and shake it in front of you, ten seconds by hand, then seal the lid.</p>
        </li>
        <li className="ritual__step" data-8b-motion="swing" style={{ '--swing-rotate-from': "-6deg" } as CSSProperties}>
          <span className="m-text-5">Step 3</span>
          {" "}
          <h3 className="ritual__word m-text-2">Sip</h3>
          <p className="m-text">Stab the lid with the fat straw, give it a swirl and get a pearl in every sip.</p>
        </li>
      </ol>
    </section>
  );
}
