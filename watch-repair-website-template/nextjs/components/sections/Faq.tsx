/** faq: seven questions and answers (native details elements) beside a sticky aside with a lit lead and a phone link (animation: scene:faq) */
export default function Faq() {
  return (
    <section id="faq" className="l-cut" data-8b-section="faq">
      <div className="l-wrap l-grid">
        <div className="faq__aside" data-8b-box="faq-aside@section">
          <h2 className="m-text-3" data-8b-motion="rise" data-8b-items=""><span>Questions</span> <span className="m-tone">asked at the counter.</span></h2>
          <p className="m-text-7" data-8b-motion="lightWords" data-8b-split="words"><span>Can’t find yours?</span> <span className="m-tone">A two-minute call often saves a two-week wait.</span></p>
          <p className="m-text">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
          </p>
        </div>
        <div className="faq__list" data-8b-items="" data-8b-box="faq-list@section">
          <details className="faq__item">
            <summary className="m-text-5">
              <span>How long does a full service take?</span>
              <span className="faq__mark" aria-hidden="true" />
            </summary>
            <p className="faq__answer m-text">Three to five weeks for most wristwatches, longer if a part has to be made. We tell you the date with the quote and keep you posted if it moves.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">
              <span>Do I need to book, or can I walk in?</span>
              <span className="faq__mark" aria-hidden="true" />
            </summary>
            <p className="faq__answer m-text">Walk in for batteries, straps and water tests. For a service, book a bench slot so the watchmaker who quotes it has time to open it with you.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">
              <span>Is it safe to post a watch?</span>
              <span className="faq__mark" aria-hidden="true" />
            </summary>
            <p className="faq__answer m-text">Special Delivery covers up to £2,500 and arrives the next working day. For more valuable watches we book an insured courier at cost.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">
              <span>Will you keep my watch’s original parts?</span>
              <span className="faq__mark" aria-hidden="true" />
            </summary>
            <p className="faq__answer m-text">Always where they can be saved. Anything we replace comes back to you in a labelled bag, so the watch’s history stays in your hands.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">
              <span>Do you service quartz watches?</span>
              <span className="faq__mark" aria-hidden="true" />
            </summary>
            <p className="faq__answer m-text">Yes. A quartz service includes the cell, cleaned contacts, new gaskets and a pressure test, so the watch stays sealed for years.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">
              <span>What does the guarantee cover?</span>
              <span className="faq__mark" aria-hidden="true" />
            </summary>
            <p className="faq__answer m-text">Two years on the work and the parts we fit after a full service, one year after a repair. Knocks, water beyond the rating and broken crystals are not covered.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">
              <span>Do you work on clocks?</span>
              <span className="faq__mark" aria-hidden="true" />
            </summary>
            <p className="faq__answer m-text">Carriage clocks and mantel clocks, yes. Longcase clocks we visit by appointment within Edinburgh and the Lothians.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
