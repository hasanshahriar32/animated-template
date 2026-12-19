/** contact: address, hours, phone and email beside a question form for a librarian */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="contact" aria-labelledby="visit-title">
      <div className="vs-grid l-grid">
        <div className="vs-info">
          <h2 className="m-text-2" id="visit-title">Come in, or <span className="m-mark" data-8b-motion="mark">ask us from home</span>.</h2>
          <dl className="vs-facts" data-8b-items="">
            <div>
              <dt className="m-text-4">Central Library</dt>
              <dd className="m-text">1 Example Square<br />Cardwell CW1 0ZZ</dd>
            </div>
            <div>
              <dt className="m-text-4">Opening hours</dt>
              <dd className="m-text">Monday to Friday, 9:00 to 21:00<br />Saturday, 10:00 to 18:00<br />Sunday, 12:00 to 17:00</dd>
            </div>
            <div>
              <dt className="m-text-4">Call the desk</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000">+44 20 0000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Write to us</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@alder-city.example">hello@alder-city.example</a>
              </dd>
            </div>
          </dl>
          <figure className="vs-photo" data-8b-motion="develop">
            <img src="https://images.unsplash.com/photo-1658666979550-449ce6e81e92?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bW9kZXJuJTIwbGlicmFyeSUyMGludGVyaW9yJTIwY29uY3JldGV8ZW58MXwwfHx8MTc5MTQ2MjY5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="The central atrium, with a long stair rising between pale reading floors" width="8542" height="5764" loading="lazy" />
          </figure>
        </div>
        <form data-8b-placeholder="form" className="vs-form m-surface" action="#">
          <p className="vs-form__label m-text-4">Ask a librarian online</p>
          <p className="m-text-3">Tell us what you are looking for. A librarian answers within one working day.</p>
          <div className="vs-fields">
            <div className="vs-field">
              <label className="m-text-4" htmlFor="vs-name">Name</label>
              <input className="m-field" id="vs-name" name="name" autoComplete="name" required />
            </div>
            <div className="vs-field">
              <label className="m-text-4" htmlFor="vs-email">Email</label>
              <input className="m-field" id="vs-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="vs-field vs-field--wide">
              <label className="m-text-4" htmlFor="vs-question">Your question</label>
              <textarea className="m-field" id="vs-question" name="question" rows={4} required />
            </div>
          </div>
          {" "}
          <label className="vs-check m-text">
            <input type="checkbox" name="consent" required />
            <span>I am happy for a librarian to reply by email.</span>
          </label>
          {" "}
          <button className="m-btn-2" type="submit">
            <span className="m-btn__label">Send the question</span>
            <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </button>
          {" "}
          <p className="vs-status m-text-4" role="status" aria-live="polite" data-ok="Thank you. A librarian will write back within one working day." data-error="Please add your name, a valid email, your question and the consent tick." />
        </form>
      </div>
    </section>
  );
}
