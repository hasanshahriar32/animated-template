/** contact: lime contact panel: lead, Get the app button, email, phone, address, three social links and a Write to us corner tab (contacts are placeholders) (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="l-panel m-surface-5" data-8b-section="contact">
      <div className="ct-shade" aria-hidden="true" />
      <div className="m-notch">
        <h2 className="m-text-2" data-8b-motion="stretch">Let's<br />move</h2>
      </div>
      <div className="ct-body l-panel__body">
        <div>
          <p className="ct-lead m-text-5">Questions about plans, coaching or your account? A real person answers within one working day.</p>
          <div className="ct-actions">
            <a className="m-btn" href="#get-app">
              <span className="m-btn__label">Get the app</span>
            </a>
          </div>
        </div>
        <div>
          <div className="ct-lines">
            <a data-8b-placeholder="email" href="mailto:hello@kurvo.example">hello@kurvo.example</a>
            {" "}
            <a data-8b-placeholder="phone" href="tel:+442000000000">+44 20 0000 0000</a>
            {" "}
            <address>1 Example Street, London EC2A 0ZZ</address>
          </div>
          <div className="ct-social">
            <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">
              <span className="m-link__label">Instagram</span>
            </a>
            <a data-8b-placeholder="social" className="m-link" href="https://www.strava.com/">
              <span className="m-link__label">Strava club</span>
            </a>
            <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">
              <span className="m-link__label">YouTube</span>
            </a>
          </div>
        </div>
      </div>
      <div className="ct-tab m-notch-2">
        <a data-8b-placeholder="email" className="m-btn-3" href="mailto:hello@kurvo.example">
          <span className="m-btn__label">Write to us</span>
          <svg className="m-btn-3__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
