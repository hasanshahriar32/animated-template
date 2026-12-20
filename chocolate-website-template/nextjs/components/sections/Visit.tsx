/** visit: orange screen: address in three large lines, opening hours, phone and email, a photo and a contact form (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit">
      <div className="vi__head">
        <h2 className="m-text-4">Come to the loft</h2>
        <address className="vi__addr">
          <span className="vi__line m-text-2">1 Example Street</span>
          {" "}
          <span className="vi__line m-text-2">Leith, Edinburgh</span>
          {" "}
          <span className="vi__line m-text-2">EH6 0ZZ</span>
        </address>
        <dl className="vi__facts m-text-5">
          <div>
            <dt className="m-text-6">Shop and counter</dt>
            <dd>Tuesday–Sunday, 10:00–18:00</dd>
          </div>
          <div>
            <dt className="m-text-6">Telephone</dt>
            <dd>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">+44 131 000 0000</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-6">Email</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@merle-cacao.example">hello@merle-cacao.example</a>
            </dd>
          </div>
        </dl>
      </div>
      <figure className="vi__photo">
        <img src="https://images.unsplash.com/photo-1705591544681-f4e691bf031c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c2hvcCUyMHdpbmRvdyUyMG5pZ2h0fGVufDF8MXx8fDE3OTE0NjI5MTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" width="4160" height="6240" alt="The loft's lit windows on a winter evening" loading="lazy" data-8b-motion="drift" />
      </figure>
      <form data-8b-placeholder="form" className="vi__form" action="mailto:hello@merle-cacao.example" method="post" encType="text/plain">
        <label className="m-field">
          <span className="m-field__label">Name</span>
          <input className="m-field__input" type="text" name="name" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__input" type="email" name="email" autoComplete="email" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Message</span>
          <textarea className="m-field__input" name="message" rows={3} required />
        </label>
        {" "}
        <button className="m-btn-2" type="submit">
          <span className="m-btn__label">Send message</span>
          <span className="m-btn__tile" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="14" height="14">
              <path d="M4 12 12 4M6 4h6v6" />
            </svg>
          </span>
        </button>
      </form>
    </section>
  );
}
