/** contact: a speech bubble with a closing statement and a Book a free class button, then four details (visit, call, write, front desk hours) (animation: scene:contact-bubble) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="ct-bubble">
          <div className="ct-ground" aria-hidden="true" />
          {" "}
          <span className="ct-tail" aria-hidden="true" />
          {" "}
          <span className="m-shape-4 ct-spark ct-spark--a" aria-hidden="true" data-8b-motion="pop" data-8b-enter="92%" />
          {" "}
          <span className="m-shape ct-spark ct-spark--b" aria-hidden="true" data-8b-motion="pop" data-8b-enter="92%" />
          {" "}
          <span className="m-shape-5 ct-spark ct-spark--c" aria-hidden="true" data-8b-motion="pop" data-8b-enter="92%" />
          {" "}
          <h2 className="m-text-5 ct-statement" id="contact-title" data-8b-motion="inkFill">Say your first sentence in a new language this week, <span className="m-text-5__tail" data-8b-split="words">in a room of six people who are trying too.</span></h2>
          {" "}
          <a data-8b-placeholder="email" className="m-btn" href="mailto:hello@saylo.example?subject=Free%20class">
            <span className="m-btn__label">Book a free class</span>
            <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
        <dl className="ct-details" data-8b-items=":scope > div">
          <div>
            <dt className="m-text-4">Visit</dt>
            <dd className="m-text">1 Example Street, Leeds LS1 0AA, two minutes from the station</dd>
          </div>
          <div>
            <dt className="m-text-4">Call</dt>
            <dd className="m-text">
              <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441130000000">0113 000 0000</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-4">Write</dt>
            <dd className="m-text">
              <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@saylo.example">hello@saylo.example</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-4">Front desk</dt>
            <dd className="m-text">Mon to Thu 10:00–21:30, Fri 10:00–18:00, Sat 10:00–13:00</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
