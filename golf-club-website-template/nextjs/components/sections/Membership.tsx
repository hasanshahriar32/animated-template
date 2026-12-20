/** membership: a ledger of five membership categories as striped rows with the yearly fee, and a Join button (animation: scene:membership) */
export default function Membership() {
  return (
    <section id="membership" data-8b-section="membership">
      <div className="mb-head grid12 wrap">
        <h2 className="mb-label m-text-2">Membership</h2>
        <p className="mb-lead m-text-3" data-8b-motion="rise" data-8b-split="lines">No joining fee and no waiting list. Play three rounds with a member, then write to the secretary.</p>
      </div>
      <ol className="mb-rows" data-8b-items="">
        <li className="mb-row">
          <span className="mb-band" aria-hidden="true" />
          <h3 className="mb-name m-text-4">Full</h3>
          <p className="mb-who m-text-2">Seven days, every competition, two guest rounds a month at the member rate</p>
          <p className="mb-fee m-text-3">£1,480</p>
        </li>
        <li className="mb-row">
          <span className="mb-band" aria-hidden="true" />
          <h3 className="mb-name m-text-4">Five-day</h3>
          <p className="mb-who m-text-2">Monday to Friday, weekday competitions and the winter league</p>
          <p className="mb-fee m-text-3">£1,050</p>
        </li>
        <li className="mb-row">
          <span className="mb-band" aria-hidden="true" />
          <h3 className="mb-name m-text-4">Country</h3>
          <p className="mb-who m-text-2">For golfers living fifty miles away or more, all days</p>
          <p className="mb-fee m-text-3">£690</p>
        </li>
        <li className="mb-row">
          <span className="mb-band" aria-hidden="true" />
          <h3 className="mb-name m-text-4">Under 30</h3>
          <p className="mb-who m-text-2">Full playing rights, paid monthly if you like</p>
          <p className="mb-fee m-text-3">£520</p>
        </li>
        <li className="mb-row">
          <span className="mb-band" aria-hidden="true" />
          <h3 className="mb-name m-text-4">Junior</h3>
          <p className="mb-who m-text-2">Under 18, with Junior Saturdays included</p>
          <p className="mb-fee m-text-3">£95</p>
        </li>
      </ol>
      <div className="mb-foot wrap">
        <p className="m-text-2">Fees are per year and include the county union levy. Family discounts on request.</p>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Ask about joining</span>
        </a>
      </div>
    </section>
  );
}
