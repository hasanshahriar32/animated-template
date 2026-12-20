/** find-the-gate: directions, a gate photo that opens to full width, address, opening hours and a slot booking form (animation: scene:visit-gate) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="find-the-gate">
      <div className="visit__head">
        <h2 className="visit__title m-text-3">Find the gate</h2>
        <p className="visit__lead m-text-5">Ten minutes off the M2 at junction 5, down a lane of plum hedges. Follow the red flags from the A2.</p>
      </div>
      <figure className="visit__photo">
        <div className="visit__zoom">
          <img src="https://images.unsplash.com/photo-1786563174951-e874f2717b3c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8b3JjaGFyZCUyMHN1bW1lciUyMGV2ZW5pbmd8ZW58MXwwfHx8MTc5MTU1NjUyMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60" alt="A wooden field gate in front of old fruit trees on a summer evening" width="1600" height="1200" loading="lazy" />
        </div>
      </figure>
      <div className="visit__grid">
        <div className="visit__block">
          <h3 className="m-text-2">Where</h3>
          <address className="m-text-5">Pippin Row Farm<br />1 Example Lane, Lynsted<br />Kent ME9 0ZZ</address>
          <p className="m-text">Teynham station is a twenty-minute walk along the field footpath.</p>
          {" "}
          <a data-8b-placeholder="map" className="m-link" href="https://www.google.com/maps/search/?api=1&amp;query=Lynsted%2C%20Kent">Open in maps</a>
        </div>
        <div className="visit__block">
          <h3 className="m-text-2">Opening hours</h3>
          <dl className="visit__hours">
            <div>
              <dt className="m-text-2">Monday to Thursday</dt>
              <dd className="m-text">9am to 6pm</dd>
            </div>
            <div>
              <dt className="m-text-2">Friday</dt>
              <dd className="m-text">9am to 6pm, until 9pm in June and July</dd>
            </div>
            <div>
              <dt className="m-text-2">Saturday and Sunday</dt>
              <dd className="m-text">8.30am to 6pm</dd>
            </div>
            <div>
              <dt className="m-text-2">November to April</dt>
              <dd className="m-text">Closed, except the honesty shelf</dd>
            </div>
          </dl>
        </div>
        <form data-8b-placeholder="form" className="visit__form m-ticket" action="#" data-done="Thank you. Your slot is held and the details are on their way to your inbox." data-error="Please fill in every field so we can hold your slot.">
          <h3 className="m-text-6">Hold a picking slot</h3>
          <div className="visit__pair">
            <label className="m-field">
              <span className="m-field__label">Day</span>
              <input className="m-field__control" name="day" type="date" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Time</span>
              <select className="m-field__control" name="time" required>
                <option value="">Choose a time</option>
                <option>Morning, 8.30 to 12</option>
                <option>Afternoon, 12 to 3</option>
                <option>Late afternoon, 3 to 6</option>
                <option>Friday evening, 5 to 9</option>
              </select>
            </label>
          </div>
          <div className="visit__pair">
            <label className="m-field">
              <span className="m-field__label">Pickers</span>
              <input className="m-field__control" name="pickers" type="number" min="1" max="12" defaultValue="2" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Name</span>
              <input className="m-field__control" name="name" type="text" autoComplete="name" required />
            </label>
          </div>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Email</span>
            <input className="m-field__control" name="email" type="email" autoComplete="email" required />
          </label>
          {" "}
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Hold my slot</span>
          </button>
          {" "}
          <p className="visit__status m-text" role="status" />
        </form>
      </div>
    </section>
  );
}
