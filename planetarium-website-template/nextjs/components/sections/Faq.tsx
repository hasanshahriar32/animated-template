/** faq: five questions and answers (native details) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <h2 className="fq__title m-text-3" id="faq-title" data-8b-motion="spread"><span className="w">Before</span> <span className="w">you</span> <span className="w">lie back</span></h2>
      <div className="fq__list" data-8b-items=":scope > details">
        <details className="fq__item">
          <summary className="fq__q m-text-8">
            <span className="fq__rule" data-8b-motion="trace" aria-hidden="true" data-8b-enter="90%" />
            <span>Is it suitable for young children?</span>
            <svg className="fq__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v16M4 12h16" />
            </svg>
          </summary>
          <p className="fq__a m-text">Small Sky is made for ages three to six and keeps the lights a little up. Every other show suits seven and over; babies in arms are welcome at Small Sky only.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q m-text-8">
            <span className="fq__rule" data-8b-motion="trace" aria-hidden="true" data-8b-enter="90%" />
            <span>What if I get motion sick?</span>
            <svg className="fq__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v16M4 12h16" />
            </svg>
          </summary>
          <p className="fq__a m-text">Our flights are slow, but rows A to C at the back feel the least movement. Ask at the door for an aisle seat there, and look at the horizon line if you need a rest.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q m-text-8">
            <span className="fq__rule" data-8b-motion="trace" aria-hidden="true" data-8b-enter="90%" />
            <span>Can I come in after the start?</span>
            <svg className="fq__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v16M4 12h16" />
            </svg>
          </summary>
          <p className="fq__a m-text">The doors close when the lights go down. If you are late, we move your ticket to the next show at no cost.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q m-text-8">
            <span className="fq__rule" data-8b-motion="trace" aria-hidden="true" data-8b-enter="90%" />
            <span>Is the dome accessible?</span>
            <svg className="fq__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v16M4 12h16" />
            </svg>
          </summary>
          <p className="fq__a m-text">Step-free from the street to the seats, six wheelchair spaces, a hearing loop and a relaxed show with the lights half up on the first Sunday of every month.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q m-text-8">
            <span className="fq__rule" data-8b-motion="trace" aria-hidden="true" data-8b-enter="90%" />
            <span>What happens if the roof is clouded out?</span>
            <svg className="fq__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v16M4 12h16" />
            </svg>
          </summary>
          <p className="fq__a m-text">The telescope evening moves indoors to a live tour of the same sky under the dome, and your roof pass stays valid for the next clear night.</p>
        </details>
      </div>
    </section>
  );
}
