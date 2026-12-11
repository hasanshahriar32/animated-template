/** fees: three day patterns as price cards on a lilac tray, with a funded-hours note (animation: scene:fees) */
export default function Fees() {
  return (
    <section id="fees" data-8b-section="fees" aria-labelledby="fees-title">
      <div className="l-wrap">
        <div className="l-head">
          <h2 id="fees-title" className="m-text-3">Fees and funded hours</h2>
          <p className="m-text-6">One simple day, three ways to use it. Meals, snacks, nappies and trips are always included.</p>
        </div>
        <div className="fe-row">
          <span className="fe-tray m-surface-6" aria-hidden="true" />
          {" "}
          <ul className="fe-plans" data-8b-items=":scope > .fe-plan" data-8b-fixed="3">
            <li className="fe-plan m-surface">
              <h3 className="m-text-4">Mornings</h3>
              <p className="m-badge">7:30 to 13:00</p>
              <p className="fe-price">
                <span className="m-text-3">£44</span>
                <span className="m-text-5">a session</span>
              </p>
              <p className="m-text">Breakfast, garden time and lunch before home.</p>
            </li>
            <li className="fe-plan m-surface">
              <h3 className="m-text-4">School day</h3>
              <p className="m-badge">9:00 to 15:00</p>
              <p className="fe-price">
                <span className="m-text-3">£56</span>
                <span className="m-text-5">a session</span>
              </p>
              <p className="m-text">The heart of the day, the same hours as big school.</p>
            </li>
            <li className="fe-plan m-surface">
              <h3 className="m-text-4">Full day</h3>
              <p className="m-badge">7:30 to 18:00</p>
              <p className="fe-price">
                <span className="m-text-3">£72</span>
                <span className="m-text-5">a day</span>
              </p>
              <p className="m-text">Everything, with tea at four and the late story.</p>
            </li>
          </ul>
        </div>
        <div className="fe-foot">
          <p className="m-text">Funded hours, 15 or 30 a week from nine months old, come off the monthly bill. There are no extra charges for meals or nappies on funded hours.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Ask about your hours</span>
            <span className="m-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
