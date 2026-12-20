/** contact: "Come and listen": a record-shop photo with an address card (shop, opening hours, phone, email) and a call button (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="section" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="ct-board">
          <h2 className="m-text-3 ct-title" id="contact-title">Come and listen</h2>
          <div className="ct-panel m-panel">
            <img className="m-photo" src="https://images.unsplash.com/photo-1760302318644-40cb22d44a99?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTh8fHJlY29yZCUyMHN0b3JlJTIwYnJvd3Npbmd8ZW58MXwwfHx8MTc5MTQ0NTg2NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1230&amp;q=60" alt="Long rows of records in wooden crates in a shop" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="ct-card m-surface">
            <dl>
              <dt className="m-text-4">Shop</dt>
              <dd>1 Example Street, Leeds LS0 0AA</dd>
              <dt className="m-text-4">Open</dt>
              <dd>Tuesday to Saturday, 10:00–18:00<br />First Thursdays until 21:30</dd>
              <dt className="m-text-4">Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
              </dd>
              <dt className="m-text-4">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@spindle.example">hello@spindle.example</a>
              </dd>
            </dl>
            <p className="ct-actions">
              <a data-8b-placeholder="phone" className="m-btn-2" href="tel:+441130000000">
                <span className="m-btn__label">Call the shop</span>
                <span className="m-btn__disc" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
