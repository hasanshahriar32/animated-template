/** faq: six questions and answers in native <details> elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__inner">
        <h2 className="m-text-2" id="faq-title" data-8b-motion="shift"><span className="line">Parents</span> <span className="line">ask</span></h2>
        <div className="faq__list" data-8b-items=":scope > .faq__item">
          <details className="faq__item" data-8b-motion="rise" data-8b-enter="92%">
            <summary className="faq__q">
              <span className="m-text-7">My child has never played. Is that a problem?</span>
              <span className="faq__icon" aria-hidden="true">
                <svg viewBox="0 0 14 14">
                  <path d="M7 1v12M1 7h12" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__a">Not at all. Most Mini Colts have never kicked a ball in a team, and every session starts with games that need no skill whatsoever.</p>
          </details>
          <details className="faq__item" data-8b-motion="rise" data-8b-enter="92%">
            <summary className="faq__q">
              <span className="m-text-7">What should they bring to the first session?</span>
              <span className="faq__icon" aria-hidden="true">
                <svg viewBox="0 0 14 14">
                  <path d="M7 1v12M1 7h12" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__a">Shin pads, a water bottle and trainers or boots. We lend boots, bibs and shin pads to anyone who needs them, no questions asked.</p>
          </details>
          <details className="faq__item" data-8b-motion="rise" data-8b-enter="92%">
            <summary className="faq__q">
              <span className="m-text-7">Do you hold trials?</span>
              <span className="faq__icon" aria-hidden="true">
                <svg viewBox="0 0 14 14">
                  <path d="M7 1v12M1 7h12" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__a">Not below under 13. From under 13 the youth section runs two levels, and players move between them through the season.</p>
          </details>
          <details className="faq__item" data-8b-motion="rise" data-8b-enter="92%">
            <summary className="faq__q">
              <span className="m-text-7">How are the coaches checked?</span>
              <span className="faq__icon" aria-hidden="true">
                <svg viewBox="0 0 14 14">
                  <path d="M7 1v12M1 7h12" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__a">Every coach holds an FA badge, an in-date DBS check and the FA safeguarding certificate. Two adults are at every session.</p>
          </details>
          <details className="faq__item" data-8b-motion="rise" data-8b-enter="92%">
            <summary className="faq__q">
              <span className="m-text-7">Can parents stay and watch?</span>
              <span className="faq__icon" aria-hidden="true">
                <svg viewBox="0 0 14 14">
                  <path d="M7 1v12M1 7h12" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__a">Please do. The touchline is behind the rope, the tea hatch opens at nine and the covered stand is there for wet days.</p>
          </details>
          <details className="faq__item" data-8b-motion="rise" data-8b-enter="92%">
            <summary className="faq__q">
              <span className="m-text-7">How can I help the club?</span>
              <span className="faq__icon" aria-hidden="true">
                <svg viewBox="0 0 14 14">
                  <path d="M7 1v12M1 7h12" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__a">Run a line, wash a kit bag, staff the hatch or take a coaching badge on us. Every role is voluntary and every hour counts.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
