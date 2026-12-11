/** table: four grilling steps in a 2×2 grid read clockwise, a dark card moving from step to step, beside a quote from the head butcher (animation: scene:table) */
export default function Table() {
  return (
    <section id="table" data-8b-section="table" className="l-rules" aria-labelledby="table-title">
      <div className="l-wrap tb-grid">
        <div className="tb-side">
          <h2 id="table-title" className="m-text-2">Raw to ready <span className="m-ko" lang="ko">굽는 법</span></h2>
          <p className="m-text">Four steps around one fire, clockwise. We start you off; after that the tongs are yours.</p>
          <blockquote className="tb-quote">
            <p className="m-text-3">“We turn the first round with you. After that, nobody touches your grill unless you ask.”</p>
            <footer className="m-text-7">
              <strong>Dae-ho Park</strong>
              <span>Head butcher, Hwaro</span>
            </footer>
          </blockquote>
        </div>
        <div className="tb-stage">
          <div className="tb-sticky">
            <ol className="tb-steps" data-8b-items=":scope > .tb-step" data-8b-fixed="4">
              <li className="tb-step">
                <div className="tb-top">
                  <span className="tb-num m-text-4">01</span>
                  <span className="m-text-4">Choose</span>
                </div>
                <h3 className="m-text-3">Pick your cuts at the counter</h3>
                <p className="m-text-7">Point at the meat, or tell us how hungry you are. Two plates of meat between two people is plenty; we will say so if you over-order.</p>
              </li>
              <li className="tb-step">
                <div className="tb-top">
                  <span className="tb-num m-text-4">02</span>
                  <span className="m-text-4">Light</span>
                </div>
                <h3 className="m-text-3">The coals arrive glowing</h3>
                <p className="m-text-7">Lump charcoal, lit in the yard for forty minutes and carried to your table in a steel pot. The grill goes on when the coals stop spitting.</p>
              </li>
              <li className="tb-step">
                <div className="tb-top">
                  <span className="tb-num m-text-4">03</span>
                  <span className="m-text-4">Grill</span>
                </div>
                <h3 className="m-text-3">We turn the first round</h3>
                <p className="m-text-7">A cook lays the first plate, flips it once and cuts it with scissors so you can see how long it wants. Then you take over.</p>
              </li>
              <li className="tb-step">
                <div className="tb-top">
                  <span className="tb-num m-text-4">04</span>
                  <span className="m-text-4">Finish</span>
                </div>
                <h3 className="m-text-3">Fried rice in the last fat</h3>
                <p className="m-text-7">Rice, kimchi and seaweed pressed onto the hot plate until it crackles. Or a stew set over what is left of the fire.</p>
              </li>
            </ol>
            <div className="tb-heat" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
