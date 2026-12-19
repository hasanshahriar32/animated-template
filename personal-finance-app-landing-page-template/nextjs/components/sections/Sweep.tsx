/** sweep: ledger of nine repeating charges; a scan line strikes the idle ones and the monthly total drops (demo: $118.93 to $46.95) (animation: scene:sweep) */
export default function Sweep() {
  return (
    <section id="sweep" data-8b-section="sweep">
      <div className="sweep__stage">
        <div className="sweep__head">
          <h2 className="m-text-3">The subscription sweep</h2>
          <p className="m-text-6">Allot lists every charge that repeats and flags the ones you haven’t touched in 60 days. Cancel them straight from the list.</p>
          <p className="sweep__note m-text">Four charges you’d stopped using: $863 a year, back in your Free lane.</p>
        </div>
        <div className="sweep__ledger">
          <div className="sweep__rows">
            <ul className="sweep__list" data-8b-items="" data-8b-fixed="9" data-8b-box="sweep-list@section">
              <li className="charge" data-8b-box="sweep-row">
                <div className="charge__row">
                  <span className="charge__name">Flick+</span>
                  <span className="charge__kind m-text-5">Streaming</span>
                  <span className="charge__used">Watched yesterday</span>
                  <span className="charge__price">$15.49</span>
                </div>
                <span className="charge__strike" aria-hidden="true" />
              </li>
              <li className="charge" data-8b-box="sweep-row">
                <div className="charge__row">
                  <span className="charge__name">Tunebox</span>
                  <span className="charge__kind m-text-5">Music</span>
                  <span className="charge__used">Played today</span>
                  <span className="charge__price">$10.99</span>
                </div>
                <span className="charge__strike" aria-hidden="true" />
              </li>
              <li className="charge charge--idle" data-8b-box="sweep-row">
                <div className="charge__row">
                  <span className="charge__name">Northside Fitness</span>
                  <span className="charge__kind m-text-5">Gym</span>
                  <span className="charge__used">Last visit 74 days ago</span>
                  <span className="charge__flag m-text-5">Idle</span>
                  <span className="charge__price">$39.00</span>
                </div>
                <span className="charge__strike" aria-hidden="true" />
              </li>
              <li className="charge" data-8b-box="sweep-row">
                <div className="charge__row">
                  <span className="charge__name">Driftbox 2 TB</span>
                  <span className="charge__kind m-text-5">Storage</span>
                  <span className="charge__used">Synced 3 days ago</span>
                  <span className="charge__price">$9.99</span>
                </div>
                <span className="charge__strike" aria-hidden="true" />
              </li>
              <li className="charge charge--idle" data-8b-box="sweep-row">
                <div className="charge__row">
                  <span className="charge__name">Parla</span>
                  <span className="charge__kind m-text-5">Languages</span>
                  <span className="charge__used">Last lesson 112 days ago</span>
                  <span className="charge__flag m-text-5">Idle</span>
                  <span className="charge__price">$12.99</span>
                </div>
                <span className="charge__strike" aria-hidden="true" />
              </li>
              <li className="charge" data-8b-box="sweep-row">
                <div className="charge__row">
                  <span className="charge__name">Keyring</span>
                  <span className="charge__kind m-text-5">Passwords</span>
                  <span className="charge__used">Used today</span>
                  <span className="charge__price">$2.99</span>
                </div>
                <span className="charge__strike" aria-hidden="true" />
              </li>
              <li className="charge charge--idle" data-8b-box="sweep-row">
                <div className="charge__row">
                  <span className="charge__name">The Daily Ledger</span>
                  <span className="charge__kind m-text-5">News</span>
                  <span className="charge__used">Last read 66 days ago</span>
                  <span className="charge__flag m-text-5">Idle</span>
                  <span className="charge__price">$8.00</span>
                </div>
                <span className="charge__strike" aria-hidden="true" />
              </li>
              <li className="charge" data-8b-box="sweep-row">
                <div className="charge__row">
                  <span className="charge__name">PhoneCare</span>
                  <span className="charge__kind m-text-5">Insurance</span>
                  <span className="charge__used">Covers your phone</span>
                  <span className="charge__price">$7.49</span>
                </div>
                <span className="charge__strike" aria-hidden="true" />
              </li>
              <li className="charge charge--idle" data-8b-box="sweep-row">
                <div className="charge__row">
                  <span className="charge__name">Lumen Pro</span>
                  <span className="charge__kind m-text-5">Photo editor</span>
                  <span className="charge__used">Last opened 140 days ago</span>
                  <span className="charge__flag m-text-5">Idle</span>
                  <span className="charge__price">$11.99</span>
                </div>
                <span className="charge__strike" aria-hidden="true" />
              </li>
            </ul>
            {" "}
            <span className="sweep__scan" aria-hidden="true" />
          </div>
          <div className="sweep__total">
            <p className="m-text-5">Repeating charges, every month</p>
            <p className="sweep__sum">
              <del><span className="visually-hidden">Before the sweep: </span>$118.93<span className="sweep__before-strike" aria-hidden="true" /></del>
              <ins><span className="visually-hidden">After the sweep: </span>$46.95</ins>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
