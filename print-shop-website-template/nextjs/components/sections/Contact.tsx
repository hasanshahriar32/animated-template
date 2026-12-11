/** contact: a shop-front photo that is re-cropped by drag handles, address, hours, phone, email and a quote form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="cn-grid">
        <div className="cn-info">
          <h2 className="m-text-3" id="contact-title">Come in, or send it over.</h2>
          <figure className="cn-photo">
            <div className="cn-clip">
              <img src="https://images.unsplash.com/photo-1613549276959-dfbb5199ff5d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c21hbGwlMjBzaG9wJTIwc3RvcmVmcm9udHxlbnwxfDF8fHwxNzkxNTY3NzI1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A small shop front with a bright yellow wall and blue barrels by the door" width="1200" height="1722" loading="lazy" />
            </div>
            {" "}
            <span className="m-sel" aria-hidden="true">
              <i className="m-sel__e m-sel__e--t" />
              <i className="m-sel__e m-sel__e--r" />
              <i className="m-sel__e m-sel__e--b" />
              <i className="m-sel__e m-sel__e--l" />
              <i className="m-sel__h m-sel__h--tl" />
              <i className="m-sel__h m-sel__h--tr" />
              <i className="m-sel__h m-sel__h--br" />
              <i className="m-sel__h m-sel__h--bl" />
            </span>
          </figure>
          <dl className="cn-dl">
            <div>
              <dt className="m-text-4">Address</dt>
              <dd className="m-text">1 Example Street, Leicester LE3 0ZZ</dd>
            </div>
            <div>
              <dt className="m-text-4">Hours</dt>
              <dd className="m-text">Monday to Friday 8:00–19:00, Saturday 9:00–17:00, closed Sunday</dd>
            </div>
            <div>
              <dt className="m-text-4">Phone</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441160000000">0116 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Email</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:counter@shortrun.example">counter@shortrun.example</a>
              </dd>
            </div>
          </dl>
        </div>
        <form data-8b-placeholder="form" className="cn-form m-surface" action="mailto:counter@shortrun.example" method="post" encType="text/plain">
          <h3 className="m-text-6">Ask for a quote</h3>
          <div className="m-field">
            <label className="m-field__label" htmlFor="q-name">Your name</label>
            <input className="m-field__control" id="q-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div className="m-field">
            <label className="m-field__label" htmlFor="q-email">Email</label>
            <input className="m-field__control" id="q-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="m-field">
            <label className="m-field__label" htmlFor="q-job">What are you printing?</label>
            <select className="m-field__control" id="q-job" name="job">
              <option>Posters</option>
              <option>Flyers</option>
              <option>Zines or booklets</option>
              <option>Cards</option>
              <option>Stickers</option>
              <option>Something else</option>
            </select>
          </div>
          <div className="cn-pair">
            <div className="m-field">
              <label className="m-field__label" htmlFor="q-qty">How many?</label>
              <input className="m-field__control" id="q-qty" name="quantity" type="number" min="1" inputMode="numeric" />
            </div>
            <div className="m-field">
              <label className="m-field__label" htmlFor="q-date">Needed by</label>
              <input className="m-field__control" id="q-date" name="date" type="date" />
            </div>
          </div>
          <div className="m-field">
            <label className="m-field__label" htmlFor="q-notes">Size, paper, anything else</label>
            <textarea className="m-field__control" id="q-notes" name="notes" rows={4} />
          </div>
          {" "}
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Send for a quote</span>
            <span className="m-btn__icon" aria-hidden="true" />
          </button>
          {" "}
          <p className="m-text-4 cn-note">We answer within two working hours.</p>
        </form>
      </div>
    </section>
  );
}
