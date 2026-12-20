/** club: lime panel with four member perks and an email sign-up form */
export default function Club() {
  return (
    <section id="club" className="cb" data-8b-section="club">
      <div className="m-surface-4 cb__panel">
        <span className="cb__ring cb__ring--1" aria-hidden="true" />
        {" "}
        <span className="cb__ring cb__ring--2" aria-hidden="true" />
        {" "}
        <div className="cb__text">
          <h2 className="m-text-3">Join the Growers' Club.</h2>
          <p className="m-text-6">Free to join, and it pays for itself by your second visit.</p>
          <ul className="m-text cb__perks" data-8b-motion="rise" data-8b-items="" data-8b-enter="86%">
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m5 12.5 4.2 4.2L19 7" />
              </svg>
              <span>Ten per cent off plants on the first weekend of every month</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m5 12.5 4.2 4.2L19 7" />
              </svg>
              <span>A bag of our own peat-free compost when you join</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m5 12.5 4.2 4.2L19 7" />
              </svg>
              <span>First tickets to the plant fair and the wreath workshops</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m5 12.5 4.2 4.2L19 7" />
              </svg>
              <span>An autumn members' evening with bulbs at grower prices</span>
            </li>
          </ul>
        </div>
        <form data-8b-placeholder="form" className="cb__form" action="#" method="post">
          <p className="m-text-4">One email a month: what's on the benches and what to do in the garden.</p>
          <div className="cb__row">
            <label className="m-field">
              <span className="m-field__label">Email address</span>
              <input className="m-field__input" type="email" name="email" autoComplete="email" required />
            </label>
            {" "}
            <button className="m-btn-3" type="submit">
              <span className="m-btn-3__label">Join free</span>
              <svg className="m-btn-3__icon" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10h11m-4-4 4 4-4 4" />
              </svg>
            </button>
          </div>
          <p className="m-text-5 cb__note">Unsubscribe from any email in one click.</p>
          <p className="m-text-7 cb__status" role="status" data-done="Welcome to the club. Your compost voucher is on its way." data-error="Please enter an email address so we can send your voucher." />
        </form>
      </div>
    </section>
  );
}
