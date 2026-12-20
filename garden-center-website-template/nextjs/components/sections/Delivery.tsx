/** delivery: three delivery tiers; the green of the middle tier starts as one field over the row and contracts onto it (animation: scene:delivery) */
export default function Delivery() {
  return (
    <section id="delivery" className="dl" data-8b-section="delivery">
      <div className="dl__head">
        <h2 className="m-text-3">We'll Bring It Home. We'll Plant It Too.</h2>
        <p className="m-text-6">Bought more than fits in the car? We deliver within fifteen miles of the gate, six days a week, and our planting team can finish the job.</p>
      </div>
      <div className="dl__row" data-8b-box="delivery-row@section">
        <span className="dl__field" aria-hidden="true" />
        {" "}
        <ul className="dl__tiers" data-8b-items="" data-8b-fixed="3">
          <li className="m-surface dl__tier">
            <div className="dl__top">
              <h3 className="m-text-4">Kerbside</h3>
            </div>
            <p className="m-text-5">Left safely at your gate or front door.</p>
            <p className="dl__price">
              <strong>£12</strong>
              <span className="m-text-5">per delivery</span>
            </p>
            <ul className="dl__list">
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                <span>Within fifteen miles</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                <span>Next-day slots, Monday to Saturday</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                <span>Up to twenty pots or bags</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                <span>A text when we are on our way</span>
              </li>
            </ul>
            {" "}
            <a className="m-btn-3" href="#visit">
              <span className="m-btn-3__label">Book kerbside</span>
              <svg className="m-btn-3__icon" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10h11m-4-4 4 4-4 4" />
              </svg>
            </a>
          </li>
          <li className="m-surface dl__tier dl__tier--chosen" data-8b-box="delivery-chosen@section">
            <div className="dl__top">
              <h3 className="m-text-4">Carried in</h3>
              <span className="m-badge-2">Most chosen</span>
            </div>
            <p className="m-text-5">Placed exactly where you want it.</p>
            <p className="dl__price">
              <strong>£28</strong>
              <span className="m-text-5">per delivery</span>
            </p>
            <ul className="dl__list">
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                <span>Everything in Kerbside</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                <span>Carried to garden, patio or room</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                <span>Heavy pots set in position</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                <span>Packaging taken away</span>
              </li>
            </ul>
            {" "}
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Book carried in</span>
              <svg className="m-btn__icon" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10h11m-4-4 4 4-4 4" />
              </svg>
            </a>
          </li>
          <li className="m-surface dl__tier">
            <div className="dl__top">
              <h3 className="m-text-4">Planted</h3>
            </div>
            <p className="m-text-5">Dug in, planted and watered.</p>
            <p className="dl__price">
              <strong>£65</strong>
              <span className="m-text-5">per delivery</span>
            </p>
            <ul className="dl__list">
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                <span>Everything in Carried in</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                <span>Up to three trees or fifteen shrubs</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                <span>Staked, watered and mulched</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
                <span>A care card for every plant</span>
              </li>
            </ul>
            {" "}
            <a className="m-btn-3" href="#visit">
              <span className="m-btn-3__label">Book planted</span>
              <svg className="m-btn-3__icon" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10h11m-4-4 4 4-4 4" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
