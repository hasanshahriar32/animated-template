import type { CSSProperties } from 'react';

/** heat: boiler or heat pump advice: a blue card and an orange card that part to reveal a heat pump photo between them (animation: scene:heat) */
export default function Heat() {
  return (
    <section id="heat" className="l-clip" data-8b-section="heat" aria-labelledby="heat-title">
      <div className="ht__head">
        <h2 className="ht__title m-text-2" id="heat-title" data-8b-motion="relay" data-8b-items=":scope > span">
          <span style={{ '--len': "9" } as CSSProperties}>Boiler or</span>
          <span style={{ '--len': "10" } as CSSProperties}>heat pump?</span>
        </h2>
        <p className="ht__lead m-text-6">We fit both, so we can tell you straight which one suits your house.</p>
      </div>
      <div className="ht__stage">
        <div className="ht__half ht__half--cold">
          <div>
            <span className="m-badge">Keep a boiler</span>
            <h3 className="m-text-5">If the house leaks heat faster than it holds it</h3>
          </div>
          <ul className="ht__list m-text" data-8b-items=":scope > li">
            <li>Solid walls, single glazing or a loft you can't insulate yet.</li>
            <li>Small radiators you'd rather not change.</li>
            <li>Nowhere outside for a unit the size of a washing machine.</li>
          </ul>
        </div>
        <figure className="ht__pic m-band">
          <img src="https://images.unsplash.com/photo-1776860150305-108ed577d7d4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aGVhdCUyMHB1bXAlMjBvdXRkb29yJTIwdW5pdHxlbnwxfDB8fHwxNzkxNDA0OTk0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1160&q=60" width="1600" height="1067" alt="An air source heat pump between shrubs beside a brick house" loading="lazy" />
        </figure>
        <div className="ht__half ht__half--hot">
          <div>
            <span className="m-badge">Switch to a heat pump</span>
            <h3 className="m-text-5">If the house is snug and you want gas gone</h3>
          </div>
          <ul className="ht__list m-text" data-8b-items=":scope > li">
            <li>Cavity walls filled, a loft with a thick blanket of insulation.</li>
            <li>Room for a hot water cylinder and a unit outside.</li>
            <li>You qualify for the £7,500 grant; we check and apply for you.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
