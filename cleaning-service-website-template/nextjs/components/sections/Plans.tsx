/** plans: four plan rows with a week strip, price per visit and a button each (demo: weekly, every two weeks, monthly, just once) */
export default function Plans() {
  return (
    <section id="plans" data-8b-section="plans">
      <div className="wrap">
        <div className="plans__head">
          <h2 className="m-text-3">Pick your rhythm.</h2>
          <p className="m-text-4">Prices for a two-bedroom home with one bathroom, all five rooms, about three hours. The more often we come, the less each visit costs.</p>
        </div>
        <ul className="plans__list" data-8b-items="" data-8b-motion="rise">
          <li className="plans__row">
            <div className="plans__name">
              <h3 className="m-text-5">Weekly</h3>
              <p className="m-text">For busy households and pets.</p>
            </div>
            <div className="plans__weeks-wrap">
              <div className="plans__weeks" aria-hidden="true">
                <span data-on="" />
                <span data-on="" />
                <span data-on="" />
                <span data-on="" />
                <span data-on="" />
                <span data-on="" />
                <span data-on="" />
                <span data-on="" />
              </div>
              <span className="plans__weeks-label m-text-6">Every week, same day</span>
            </div>
            <p className="plans__price">
              <span className="m-text-5">$118</span>
              <span className="m-text-6">per visit</span>
            </p>
            <div className="plans__act">
              <a className="m-btn-2" href="#contact">
                <span className="m-btn__label">Choose weekly</span>
              </a>
            </div>
          </li>
          <li className="plans__row">
            <div className="plans__name">
              <h3 className="m-text-5">Every two weeks</h3>
              <p className="m-text">Our most booked rhythm.</p>
            </div>
            <div className="plans__weeks-wrap">
              <div className="plans__weeks" aria-hidden="true">
                <span data-on="" />
                <span />
                <span data-on="" />
                <span />
                <span data-on="" />
                <span />
                <span data-on="" />
                <span />
              </div>
              <span className="plans__weeks-label m-text-6">Every other week</span>
            </div>
            <p className="plans__price">
              <span className="m-text-5">$128</span>
              <span className="m-text-6">per visit</span>
            </p>
            <div className="plans__act">
              <a className="m-btn-2" href="#contact">
                <span className="m-btn__label">Choose fortnightly</span>
              </a>
            </div>
          </li>
          <li className="plans__row">
            <div className="plans__name">
              <h3 className="m-text-5">Monthly</h3>
              <p className="m-text">A reset between your own tidy-ups.</p>
            </div>
            <div className="plans__weeks-wrap">
              <div className="plans__weeks" aria-hidden="true">
                <span data-on="" />
                <span />
                <span />
                <span />
                <span data-on="" />
                <span />
                <span />
                <span />
              </div>
              <span className="plans__weeks-label m-text-6">Every four weeks</span>
            </div>
            <p className="plans__price">
              <span className="m-text-5">$142</span>
              <span className="m-text-6">per visit</span>
            </p>
            <div className="plans__act">
              <a className="m-btn-2" href="#contact">
                <span className="m-btn__label">Choose monthly</span>
              </a>
            </div>
          </li>
          <li className="plans__row">
            <div className="plans__name">
              <h3 className="m-text-5">Just once</h3>
              <p className="m-text">Moving out, moving in, or guests coming.</p>
            </div>
            <div className="plans__weeks-wrap">
              <div className="plans__weeks" aria-hidden="true">
                <span data-on="" />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <span className="plans__weeks-label m-text-6">One deep clean</span>
            </div>
            <p className="plans__price">
              <span className="m-text-5">$165</span>
              <span className="m-text-6">per visit</span>
            </p>
            <div className="plans__act">
              <a className="m-btn-2" href="#contact">
                <span className="m-btn__label">Book once</span>
              </a>
            </div>
          </li>
        </ul>
        <p className="plans__foot m-text-6">No contracts. Pause or change your rhythm in the app up to 24 hours before a visit.</p>
      </div>
    </section>
  );
}
