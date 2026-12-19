/** events: held night photo with a yellow wedge behind a sticky heading and four scrolling event cards (demo: birthdays, team races, stag and hen heats, league nights) (animation: scene:events) */
export default function Events() {
  return (
    <section id="events" className="ev" data-8b-section="events" aria-labelledby="events-title">
      <div className="ev__layer" aria-hidden="true">
        <div className="ev__bg">
          <div className="ev__photo">
            <img src="https://images.unsplash.com/photo-1753480864732-4f496e49720a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8a2FydCUyMHJhY2UlMjBuaWdodHxlbnwxfDB8fHwxNzkxNDY2NTM5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="" width="4514" height="2539" loading="lazy" />
          </div>
          <div className="ev__wedgewrap">
            <div className="ev__wedge" />
          </div>
          <div className="ev__shade" />
        </div>
      </div>
      <div className="ev__content wrap">
        <div className="ev__head">
          <h2 className="m-text-2" id="events-title">Book the whole grid</h2>
          <p className="m-text-3">Birthdays, team days, stag heats and league nights: the circuit is yours for the evening.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Plan an event</span>
          </a>
        </div>
        <ul className="ev__cards" data-8b-items="">
          <li className="ev__card m-surface">
            <h3 className="m-text-3">Birthday grids</h3>
            <p className="m-text">Cadet karts, a private briefing, a mini Grand Prix and the top step of the podium for the birthday driver.</p>
            <ul className="m-list">
              <li>Private session</li>
              <li>Podium and trophy</li>
              <li>Party room for an hour</li>
            </ul>
            <p className="m-text-4">8–16 drivers · ages 8+ · from £34 each</p>
          </li>
          <li className="ev__card m-surface">
            <h3 className="m-text-3">Team races</h3>
            <p className="m-text">Company endurance races in teams of four, with pit stops, driver changes and live timing on the big screen.</p>
            <ul className="m-list">
              <li>Teams of three to five</li>
              <li>Live timing screen</li>
              <li>Meeting room and lunch</li>
            </ul>
            <p className="m-text-4">16–48 drivers · quoted per team</p>
          </li>
          <li className="ev__card m-surface">
            <h3 className="m-text-3">Stag and hen heats</h3>
            <p className="m-text">Two heats and a final, a marshal who keeps it fair and a table in the café for the stories afterwards.</p>
            <ul className="m-list">
              <li>Heats and a final</li>
              <li>Café table reserved</li>
              <li>Photo on the podium</li>
            </ul>
            <p className="m-text-4">8–20 drivers · from £62 each</p>
          </li>
          <li className="ev__card m-surface">
            <h3 className="m-text-3">League nights</h3>
            <p className="m-text">A championship on the first Tuesday of the month: one kart class, points every round, a trophy in December.</p>
            <ul className="m-list">
              <li>Ten rounds a year</li>
              <li>Points table online</li>
              <li>Season trophy</li>
            </ul>
            <p className="m-text-4">Sprint 270 · £45 a round</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
