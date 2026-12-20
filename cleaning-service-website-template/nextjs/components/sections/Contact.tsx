/** contact: booking details and a form (name, email, postcode, home size, room chips, notes), with five cloths that slide in (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="wrap contact__grid">
        <div className="contact__info">
          <div className="contact__cloths" aria-hidden="true" data-8b-items="" data-8b-fixed="5">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <h2 className="m-text-3">Book your first clean.</h2>
          <p className="m-text-4">Tell us about your home and we'll confirm a crew and a time within two hours, every day except Sunday.</p>
          <dl className="contact__facts m-text">
            <dt>Phone</dt>
            <dd>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+15030000000">(503) 000-0000</a>
            </dd>
            <dt>Email</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@homefolk.example">hello@homefolk.example</a>
            </dd>
            <dt>Hours</dt>
            <dd>Monday to Saturday, 7:30 – 19:00</dd>
            <dt>Depot</dt>
            <dd>1 Example Street, Portland, OR 97200</dd>
          </dl>
        </div>
        <form data-8b-placeholder="form" className="contact__form m-surface" action="#" method="post">
          <div className="contact__row">
            <label className="contact__field">
              <span className="m-text-6">Your name</span>
              <input className="m-field" type="text" name="name" autoComplete="name" required />
            </label>
            {" "}
            <label className="contact__field">
              <span className="m-text-6">Email</span>
              <input className="m-field" type="email" name="email" autoComplete="email" required />
            </label>
          </div>
          <div className="contact__row">
            <label className="contact__field">
              <span className="m-text-6">Postcode</span>
              <input className="m-field" type="text" name="postcode" autoComplete="postal-code" inputMode="numeric" />
            </label>
            {" "}
            <label className="contact__field">
              <span className="m-text-6">Home size</span>
              <select className="m-field" name="size" defaultValue="Two bedrooms">
                <option>Studio</option>
                <option>One bedroom</option>
                <option>Two bedrooms</option>
                <option>Three bedrooms</option>
                <option>Four or more</option>
              </select>
            </label>
          </div>
          <fieldset className="contact__field">
            <legend className="m-text-6">Rooms to clean</legend>
            {" "}
            <div className="contact__rooms" data-8b-items="" style={{ marginTop: "8px" }}>
              <label className="contact__chip m-text-6" data-room="kitchen">
                <input type="checkbox" name="rooms" defaultValue="kitchen" defaultChecked />
                <span>Kitchen</span>
              </label>
              {" "}
              <label className="contact__chip m-text-6" data-room="bathroom">
                <input type="checkbox" name="rooms" defaultValue="bathroom" defaultChecked />
                <span>Bathroom</span>
              </label>
              {" "}
              <label className="contact__chip m-text-6" data-room="bedrooms">
                <input type="checkbox" name="rooms" defaultValue="bedrooms" defaultChecked />
                <span>Bedrooms</span>
              </label>
              {" "}
              <label className="contact__chip m-text-6" data-room="living">
                <input type="checkbox" name="rooms" defaultValue="living" defaultChecked />
                <span>Living room</span>
              </label>
              {" "}
              <label className="contact__chip m-text-6" data-room="laundry">
                <input type="checkbox" name="rooms" defaultValue="laundry" />
                <span>Laundry</span>
              </label>
            </div>
          </fieldset>
          {" "}
          <label className="contact__field">
            <span className="m-text-6">Anything we should know?</span>
            <textarea className="m-field" name="notes" rows={3} />
          </label>
          {" "}
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Request my clean</span>
          </button>
        </form>
      </div>
    </section>
  );
}
