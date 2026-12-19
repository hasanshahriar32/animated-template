/** prices: five square start lights above three price cards (demo: Arrive and Drive, Grand Prix, Endurance) (animation: scene:prices) */
export default function Prices() {
  return (
    <section id="prices" className="section pr" data-8b-section="prices" aria-labelledby="prices-title">
      <div className="pr__head wrap">
        <h2 className="m-text-2" id="prices-title">Sessions and prices</h2>
        <p className="m-text">Per driver unless it says otherwise. Helmet, race suit, gloves and timing are in every price.</p>
      </div>
      <div className="pr__lights wrap" aria-hidden="true" data-8b-items="">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <ul className="pr__cards wrap" data-8b-items="" data-8b-fixed="3">
        <li className="pr__card m-surface">
          <h3 className="m-text-3">Arrive and Drive</h3>
          <p className="pr__price"><span className="pr__amount">£29</span> <span className="m-text-4">per driver</span></p>
          <p className="m-text">Fifteen minutes on the full circuit, every lap timed. Walk in or book a slot.</p>
          <ul className="m-list">
            <li>15 minutes on track</li>
            <li>Briefing, helmet and suit</li>
            <li>Lap times by email</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a slot</span>
          </a>
        </li>
        <li className="pr__card m-surface">
          <p className="pr__tag">
            <span className="m-badge">Most booked</span>
          </p>
          <h3 className="m-text-3">Grand Prix</h3>
          <p className="pr__price"><span className="pr__amount">£59</span> <span className="m-text-4">per driver</span></p>
          <p className="m-text">Briefing, practice, qualifying and a fifteen-lap race, with a podium for the top three.</p>
          <ul className="m-list">
            <li>Four sessions, 70 minutes</li>
            <li>Grid set by qualifying</li>
            <li>Podium and results sheet</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a race night</span>
          </a>
        </li>
        <li className="pr__card m-surface">
          <h3 className="m-text-3">Endurance</h3>
          <p className="pr__price"><span className="pr__amount">£480</span> <span className="m-text-4">per team</span></p>
          <p className="m-text">Two hours in teams of four, with pit stops, driver changes and a chequered flag at the end.</p>
          <ul className="m-list">
            <li>Teams of three to five</li>
            <li>Live timing screen</li>
            <li>Café platter included</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Ask for a date</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
