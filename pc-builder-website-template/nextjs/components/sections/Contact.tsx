/** contact: message form with three contact details beside two columns of workshop photos (animation: scene:contact-columns) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="l-wrap">
        <div className="ct-head" data-8b-motion="lift">
          <div className="m-head">
            <p className="m-head__label">Contact</p>
            <p className="m-head__meta">Reply within one working day</p>
          </div>
          <div className="l-intro">
            <h2 className="m-text-3">Tell us what you play</h2>
            <p className="m-text ct-lead">A few lines are enough. A builder reads every message and replies with times for a spec call.</p>
          </div>
        </div>
        <div className="ct-body">
          <div>
            <form data-8b-placeholder="form" className="ct-form" action="#contact" method="post">
              <label className="m-field">
                <span className="m-field__label">Your name</span>
                <input className="m-field__input" type="text" name="name" autoComplete="name" required />
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Email</span>
                <input className="m-field__input" type="email" name="email" autoComplete="email" required />
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Budget</span>
                <select className="m-field__input" name="budget" defaultValue="$1,500–3,000">
                  <option>Under $1,500</option>
                  <option>$1,500–3,000</option>
                  <option>$3,000–5,000</option>
                  <option>Over $5,000</option>
                </select>
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Main games</span>
                <input className="m-field__input" type="text" name="games" />
              </label>
              {" "}
              <label className="m-field is-wide">
                <span className="m-field__label">Anything else we should know</span>
                <textarea className="m-field__input" name="message" rows={4} />
              </label>
              {" "}
              <button className="m-btn" type="submit">
                <span className="m-btn__label">Send to the bench</span>
                <span className="m-btn__icon" aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path d="M4 12 12 4M5.5 4H12v6.5" />
                  </svg>
                </span>
              </button>
              {" "}
              <p className="ct-status m-text-7" role="status" hidden>Thanks. A builder will reply within one working day.</p>
            </form>
            <dl className="ct-details">
              <div>
                <dt className="m-text-4">Workshop</dt>
                <dd className="m-text-7">1 Example Street<br />Austin, TX 78700</dd>
              </div>
              <div>
                <dt className="m-text-4">Hours</dt>
                <dd className="m-text-7">Mon–Fri 10:00–18:00<br />Sat by appointment</dd>
              </div>
              <div>
                <dt className="m-text-4">Direct</dt>
                <dd className="m-text-7">
                  <a data-8b-placeholder="email" className="m-link" href="mailto:bench@caldera.example">
                    <span className="m-link__label">bench@caldera.example</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="ct-photos" aria-hidden="true">
            <div className="ct-col">
              <img src="https://images.unsplash.com/photo-1769334175205-7c071cde0847?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d2hpdGUlMjBwYyUyMGJ1aWxkfGVufDF8MHx8fDE3OTE0NjI0OTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="" width="600" height="800" loading="lazy" />
              {" "}
              <img src="https://images.unsplash.com/photo-1716234479390-74c12db587f4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c2xlZXZlZCUyMHBjJTIwY2FibGVzfGVufDF8MHx8fDE3OTE0NjI1MTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="" width="600" height="800" loading="lazy" />
              {" "}
              <img src="https://images.unsplash.com/photo-1643509242569-911eebc68fc7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHJnYiUyMHBjJTIwaW50ZXJpb3J8ZW58MXwxfHx8MTc5MTQ2MjQ3NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="" width="600" height="800" loading="lazy" />
            </div>
            <div className="ct-col">
              <img src="https://images.unsplash.com/photo-1757166757868-d80fcd6da869?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHdoaXRlJTIwcGMlMjBidWlsZHxlbnwxfDB8fHwxNzkxNDYyNDk4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="" width="600" height="800" loading="lazy" />
              {" "}
              <img src="https://images.unsplash.com/photo-1719927604476-dc404b85358f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGdhbWluZyUyMHBjJTIwYnVpbGR8ZW58MXwwfHx8MTc5MTQ2MjQ2MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="" width="600" height="800" loading="lazy" />
              {" "}
              <img src="https://images.unsplash.com/photo-1679486622067-a4cc6b796303?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHdhdGVyJTIwY29vbGluZyUyMHBjfGVufDF8MHx8fDE3OTE0NjI0OTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="" width="600" height="800" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
