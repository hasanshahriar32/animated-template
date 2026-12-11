/** membership: "Become a member": one ticket with a benefits sheet of five points and a stub with the price that tears off along a perforation (animation: scene:membership) */
export default function Membership() {
  return (
    <section id="membership" data-8b-section="membership" aria-labelledby="membership-title">
      <div className="membership__head">
        <h2 className="m-text-3" id="membership-title">Become<br />a member</h2>
        <p className="m-text-7">One card for the whole year, and a free ticket every month.</p>
      </div>
      <div className="membership__ticket">
        <div className="m-surface membership__sheet">
          <h3 className="m-text-4">What you get</h3>
          <ul className="membership__perks" data-8b-items=":scope > li">
            <li className="m-text">One free ticket every month, any film, either screen</li>
            <li className="m-text">Every other ticket £6, and £4 for a friend on Tuesdays</li>
            <li className="m-text">Booking a week before everyone else</li>
            <li className="m-text">Members' screenings and a vote on one film each season</li>
            <li className="m-text">Ten per cent off at the bar</li>
          </ul>
          <div className="m-perf-2 membership__perf" aria-hidden="true">
            <i className="m-perf-2__track" />
          </div>
          <div className="m-perf membership__perf-row" aria-hidden="true">
            <i className="m-perf__track" />
          </div>
        </div>
        <div className="m-surface-4 membership__stub">
          <p className="membership__price">
            <span className="membership__amount">£9</span>
            <span className="m-text-5">a month, or £96 a year</span>
          </p>
          {" "}
          <a className="m-btn-2" href="#visit">
            <span className="m-btn-2__label">Join Halide</span>
          </a>
          {" "}
          <p className="m-text-5">£6 a month for students and over-65s.</p>
        </div>
      </div>
    </section>
  );
}
