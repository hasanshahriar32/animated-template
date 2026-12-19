/** rules: four rules written as sentences with chips for lanes and amounts, beside a heading and a button (animation: scene:rules) */
export default function Rules() {
  return (
    <section id="rules" data-8b-section="rules">
      <div className="rules__grid">
        <div className="rules__head">
          <h2 className="m-text-3">Write the rules once. Allot keeps them.</h2>
          <p className="m-text-6">Plain sentences, not spreadsheets. Change a number and every payday after follows it.</p>
          {" "}
          <a className="m-btn-2" href="#faq">
            <span className="m-btn-2__label">How rules work</span>
          </a>
        </div>
        <ul className="rules__list" data-8b-items="" data-8b-fixed="4">
          <li className="rule">
            <p className="rule__text m-text-7">When my paycheck lands, send <span className="rule__slot"><span className="m-chip-2"><span className="m-chip-2__label">$1,555</span></span></span> to <span className="rule__slot"><span className="m-chip"><span className="m-chip__label">Bills</span></span></span>.</p>
            <p className="rule__meta m-text-5">Payday rule · runs on every paycheck</p>
          </li>
          <li className="rule">
            <p className="rule__text m-text-7">Every Friday, top up <span className="rule__slot"><span className="m-chip"><span className="m-chip__label">Everyday</span></span></span> to <span className="rule__slot"><span className="m-chip-2"><span className="m-chip-2__label">$220</span></span></span>.</p>
            <p className="rule__meta m-text-5">Weekly rule · Fridays at 6 am</p>
          </li>
          <li className="rule">
            <p className="rule__text m-text-7">Round up each purchase and drop the change into <span className="rule__slot"><span className="m-chip-2"><span className="m-chip-2__label">Lisbon in May</span></span></span>.</p>
            <p className="rule__meta m-text-5">Round-up rule · about $38 a month</p>
          </li>
          <li className="rule">
            <p className="rule__text m-text-7">If <span className="rule__slot"><span className="m-chip"><span className="m-chip__label">Everyday</span></span></span> runs dry, borrow from <span className="rule__slot"><span className="m-chip"><span className="m-chip__label">Free</span></span></span>, never from <span className="rule__slot"><span className="m-chip"><span className="m-chip__label">Goals</span></span></span>.</p>
            <p className="rule__meta m-text-5">Safety rule · asks you first</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
