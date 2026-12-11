/** faq: six questions and answers in native <details> elements beside a sticky heading */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="fq__head">
        <h2 className="m-text-2" data-8b-motion="arrowLine">
          <span className="ln">Asked <svg className="ar ar--down" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 1v38M2 25l14 14 14-14" /></svg></span>
          <span className="ln">before</span>
        </h2>
        <p className="m-text-5">Answered with a straight face, for once.</p>
      </div>
      <div className="fq__list" data-8b-items=":scope > .fq__item">
        <details className="fq__item">
          <summary className="fq__q">
            <span className="m-text-5">Is there an age limit?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq__a">Every show is 18+ and we ask for ID at the door. Some of the language would make your nan blush. Some of it would make her laugh.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q">
            <span className="m-text-5">Are the seats allocated?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq__a">No. Doors open half an hour before the show and it’s first in, first seated. The front row is a choice, not a punishment. Mostly.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q">
            <span className="m-text-5">Will I get picked on?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq__a">Only if you sit in the front row, arrive late or wear a hat indoors. Sit in the middle and you’re safe, unless you laugh like a goose.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q">
            <span className="m-text-5">Is the arch accessible?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq__a">Yes: a step-free entrance from the wharf, four wheelchair spaces beside the stage, an accessible toilet and a hearing loop. Tell us when you book.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q">
            <span className="m-text-5">Can I swap or refund tickets?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq__a">We swap tickets to another night up to 24 hours before the show. If we cancel, you get your money back the same day.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q">
            <span className="m-text-5">Can I eat there?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq__a">Fries, toasties and pickles from the bar until 21:00 and again after the show. Nothing that crunches during a set, please.</p>
        </details>
      </div>
    </section>
  );
}
