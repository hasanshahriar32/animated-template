/** course: black column with the numeral 2, a stepped heading, a six-row weekly ledger, price and a Reserve a seat button (animation: scene:ledger) */
export default function Course() {
  return (
    <section id="course" className="cr" data-8b-section="course">
      <div className="cr-num">
        <p className="cr-num__n m-text-6">2.</p>
      </div>
      <div className="cr-main">
        <h2 className="m-text-2 cr-h2" data-8b-motion="step"><span className="m-text-2__line">Six weeks,</span> <span className="m-text-2__line">one feeling a week</span></h2>
        <p className="m-text cr-lead">A group of twelve, one evening a week, ninety minutes each. You leave every session with a drill for the next seven days.</p>
        <ol className="cr-ledger" data-8b-items=":scope > li">
          <li className="cr-row">
            <span className="cr-row__wk m-text-5">Week 1</span>
            <h3 className="m-text-4">Anger</h3>
            <p className="m-text-5 cr-row__txt">Where it sits in the body, and the useful message folded inside it.</p>
          </li>
          <li className="cr-row">
            <span className="cr-row__wk m-text-5">Week 2</span>
            <h3 className="m-text-4">Fear</h3>
            <p className="m-text-5 cr-row__txt">Telling a warning from a habit, and what to do with each.</p>
          </li>
          <li className="cr-row">
            <span className="cr-row__wk m-text-5">Week 3</span>
            <h3 className="m-text-4">Sadness</h3>
            <p className="m-text-5 cr-row__txt">Letting it finish instead of scrolling past it.</p>
          </li>
          <li className="cr-row">
            <span className="cr-row__wk m-text-5">Week 4</span>
            <h3 className="m-text-4">Shame</h3>
            <p className="m-text-5 cr-row__txt">The quiet one. Saying it out loud is half the work.</p>
          </li>
          <li className="cr-row">
            <span className="cr-row__wk m-text-5">Week 5</span>
            <h3 className="m-text-4">Joy</h3>
            <p className="m-text-5 cr-row__txt">Noticing it while it happens, not three days later.</p>
          </li>
          <li className="cr-row">
            <span className="cr-row__wk m-text-5">Week 6</span>
            <h3 className="m-text-4">All of them</h3>
            <p className="m-text-5 cr-row__txt">Mixed feelings, real conversations and your own weekly routine.</p>
          </li>
        </ol>
        <div className="cr-foot">
          <p className="cr-price"><span className="m-text-4">$240</span> <span className="m-text-5">for six evenings. The next group starts on 3 November.</span></p>
          {" "}
          <a className="m-btn-2" href="#contact">
            <svg className="m-btn-2__icon" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="5" width="17" height="15.5" />
              <path d="M3.5 10h17M8 3v4M16 3v4" />
            </svg>
            <span className="m-btn-2__label">Reserve a seat</span>
          </a>
        </div>
      </div>
    </section>
  );
}
