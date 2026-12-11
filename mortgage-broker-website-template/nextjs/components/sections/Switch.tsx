/** switch: a held section where a rate-switch timeline of four panels runs sideways while the ground warms from white to amber (animation: scene:switch) */
export default function Switch() {
  return (
    <section id="switch" className="switch" data-8b-section="switch" aria-labelledby="switch-title">
      <div className="switch__track">
        <div className="switch__intro">
          <h2 id="switch-title" className="m-text-3">A fixed rate ends. We're already watching.</h2>
          <p className="m-text">Most people find out their deal has ended from a bigger direct debit. Our clients hear from us six months before, with the next rate already found.</p>
        </div>
        <div className="switch__run">
          <div className="switch__line" aria-hidden="true">
            <span className="switch__fill" />
          </div>
          <ol className="switch__panels" role="list" data-8b-items=":scope > li">
            <li className="switch__panel">
              <span className="switch__dot" aria-hidden="true" />
              {" "}
              <h3 className="m-text-4 switch__when">Today</h3>
              <p className="m-text">You complete on a five-year fix. We put the end date in our diary, not only in yours.</p>
              <p className="switch__card m-surface">
                <span className="m-text-5">Fixed at 4.29% for five years</span>
                <span className="m-text-6">Ends 31 March 2031</span>
              </p>
            </li>
            <li className="switch__panel">
              <span className="switch__dot" aria-hidden="true" />
              {" "}
              <h3 className="m-text-4 switch__when">Year three</h3>
              <p className="m-text">Rates move. If yours could be beaten even after the early repayment charge, we tell you. If not, we leave you in peace.</p>
              <p className="switch__card m-surface">
                <span className="m-text-5">Market check done</span>
                <span className="m-text-6">Your rate is still the better deal</span>
              </p>
            </li>
            <li className="switch__panel">
              <span className="switch__dot" aria-hidden="true" />
              {" "}
              <h3 className="m-text-4 switch__when">Six months to go</h3>
              <p className="m-text">We search the market again and reserve your next rate. If rates fall before you switch, we re-book the lower one.</p>
              <p className="switch__card m-surface">
                <span className="m-text-5">3.94% for five years, reserved</span>
                <span className="m-text-6">Held until your switch date</span>
              </p>
            </li>
            <li className="switch__panel">
              <span className="switch__dot" aria-hidden="true" />
              {" "}
              <h3 className="m-text-4 switch__when">Switch day</h3>
              <p className="m-text">The new deal starts the day the old one ends. Not a single month on the standard variable rate.</p>
              <p className="switch__card m-surface">
                <span className="m-text-5">Standard variable rate avoided</span>
                <span className="m-text-6">7.49% at most lenders this year</span>
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
