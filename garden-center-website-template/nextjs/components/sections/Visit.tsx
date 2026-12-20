/** visit: hours card, entrance photo and getting-here card that open out of a slot, then a question form (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" className="vs" data-8b-section="visit">
      <div className="vs__head">
        <h2 className="m-text-3">Come and Find <span className="m-mark" data-8b-motion="mark" data-8b-enter="82%">Us</span>.</h2>
        <p className="m-text-6">Ten minutes from the ring road, on the lane past the old mill. There is free parking for 120 cars, and the 38 bus stops at the gate.</p>
      </div>
      <div className="vs__row">
        <div className="m-surface vs__card vs__card--hours" data-8b-box="visit-hours@section">
          <h3 className="m-text-4">Opening hours</h3>
          <dl className="vs__hours">
            <div>
              <dt>Monday to Saturday</dt>
              <dd>9:00 to 18:00</dd>
            </div>
            <div>
              <dt>Sunday</dt>
              <dd>10:00 to 16:00</dd>
            </div>
            <div>
              <dt>Bank holidays</dt>
              <dd>10:00 to 16:00</dd>
            </div>
            <div>
              <dt>Potting Shed Café</dt>
              <dd>10:00 to 16:30 daily</dd>
            </div>
          </dl>
        </div>
        <figure className="m-photo vs__photo">
          <img alt="A white-framed glasshouse on a lawn among trees" loading="lazy" src="https://images.unsplash.com/photo-1749928439490-97bca028a0de?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGxhbnQlMjBudXJzZXJ5JTIwZ2xhc3Nob3VzZSUyMGJlbmNoZXN8ZW58MXwwfHx8MTc5MTQ3NDY0Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" width="1200" height="800" />
        </figure>
        <div className="m-surface vs__card vs__card--find">
          <h3 className="m-text-4">Getting here</h3>
          <div className="vs__find">
            <p>Larchmoor Garden Centre<br />Old Mill Lane, Larchmoor LM4 0ZZ</p>
            <p>
              <a data-8b-placeholder="phone" href="tel:+441632000000">01632 000 000</a>
              <br />
              <a data-8b-placeholder="email" href="mailto:hello@larchmoor.example">hello@larchmoor.example</a>
            </p>
            <p className="m-text-5">Step-free paths throughout, wheelchairs and trolleys by the entrance.</p>
          </div>
          {" "}
          <a data-8b-placeholder="phone" className="m-btn-3" href="tel:+441632000000">
            <span className="m-btn-3__label">Call the shop</span>
            <svg className="m-btn-3__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11m-4-4 4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
      <form data-8b-placeholder="form" className="m-surface-3 vs__form" action="#" method="post">
        <div className="vs__form-text">
          <h3 className="m-text-4">Ask a grower</h3>
          <p className="m-text-5">Clinic slots, workshop places, delivery or a plant you can't find: a grower replies within one working day.</p>
        </div>
        <div className="vs__fields">
          <label className="m-field">
            <span className="m-field__label">Your name</span>
            <input className="m-field__input" type="text" name="name" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Email address</span>
            <input className="m-field__input" type="email" name="email" autoComplete="email" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Topic</span>
            <select className="m-field__input" name="topic">
              <option>A general question</option>
              <option>A plant clinic slot</option>
              <option>A workshop place</option>
              <option>Delivery or planting</option>
            </select>
          </label>
          {" "}
          <label className="m-field vs__wide">
            <span className="m-field__label">Your question</span>
            <textarea className="m-field__input" name="message" rows={4} required />
          </label>
          {" "}
          <div className="vs__send">
            <button className="m-btn-3" type="submit">
              <span className="m-btn-3__label">Send question</span>
              <svg className="m-btn-3__icon" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10h11m-4-4 4 4-4 4" />
              </svg>
            </button>
            {" "}
            <p className="m-text-7 vs__status" role="status" data-done="Thank you. A grower will reply within one working day." data-error="Please add your name, email and question." />
          </div>
        </div>
      </form>
    </section>
  );
}
