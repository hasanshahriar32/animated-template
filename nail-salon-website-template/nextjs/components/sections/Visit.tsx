import VisitForm from '@/components/ui/VisitForm';

/** visit: one peach glass pane with address, hours, phone, email and a booking request form, over an orb, a ring and a dot (animation: scene:visit) */
export default function Visit() {
  return (
    <section className="visit" id="visit" data-8b-section="visit">
      <div className="visit__field" aria-hidden="true">
        <span className="visit__dot" />
        {" "}
        <span className="visit__ring">
          <span className="visit__ring-body" />
        </span>
        {" "}
        <span className="visit__orb" />
      </div>
      <div className="wrap">
        <div className="visit__pane m-surface-2">
          <div className="visit__info">
            <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Book a chair</h2>
            <p className="m-text-4">Send a request and we call back within the day with a time. Or ring us, or simply come in.</p>
            <dl className="visit__facts">
              <div>
                <dt className="m-text-3">Studio</dt>
                <dd className="m-text">1 Example Street, London E8 0AA, five minutes from Hackney Central</dd>
              </div>
              <div>
                <dt className="m-text-3">Hours</dt>
                <dd className="m-text">Tuesday to Friday 10–20, Saturday 9–18, Sunday 11–17, Monday closed</dd>
              </div>
              <div>
                <dt className="m-text-3">Talk to us</dt>
                <dd className="m-text"><a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000">+44 20 0000 0000</a> · <a data-8b-placeholder="email" className="m-link" href="mailto:hello@glaze.example">hello@glaze.example</a></dd>
              </div>
            </dl>
          </div>
          <VisitForm />
        </div>
      </div>
    </section>
  );
}
