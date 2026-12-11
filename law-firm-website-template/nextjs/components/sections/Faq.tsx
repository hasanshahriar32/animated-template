/** questions: six questions and answers (native <details>) beside a heading and a Book a first call button */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="questions">
      <div className="faq__side">
        <h2 className="m-text-3">Questions clients ask before the first call.</h2>
        <p className="m-text">Anything else, ask the partner on the call. It takes thirty minutes and costs nothing.</p>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a first call</span>
        </a>
      </div>
      <div className="faq__list" data-8b-items=":scope > details">
        <details className="qa" data-8b-motion="rule" data-8b-enter="90%">
          <summary className="qa__q">
            <span>Is the first call charged?</span>
            <span className="qa__mark" aria-hidden="true" />
          </summary>
          <div className="qa__a">
            <p className="m-text">No. The first thirty minutes with a partner are free. On that call we tell you whether we are the right firm and what a fixed or capped fee would be.</p>
          </div>
        </details>
        <details className="qa" data-8b-motion="rule" data-8b-enter="90%">
          <summary className="qa__q">
            <span>Do you act for individuals?</span>
            <span className="qa__mark" aria-hidden="true" />
          </summary>
          <div className="qa__a">
            <p className="m-text">For founders, directors and senior executives, in matters connected to their companies: exits, disputes with co-founders and employment terms. We do not handle family or criminal matters.</p>
          </div>
        </details>
        <details className="qa" data-8b-motion="rule" data-8b-enter="90%">
          <summary className="qa__q">
            <span>How quickly can you start?</span>
            <span className="qa__mark" aria-hidden="true" />
          </summary>
          <div className="qa__a">
            <p className="m-text">Usually within the same week. For an urgent injunction or a deal with a deadline, the same day: say so when you call.</p>
          </div>
        </details>
        <details className="qa" data-8b-motion="rule" data-8b-enter="90%">
          <summary className="qa__q">
            <span>Can you act across borders?</span>
            <span className="qa__mark" aria-hidden="true" />
          </summary>
          <div className="qa__a">
            <p className="m-text">Yes. Our teams cover Scots, English and Irish law, and our partner firms cover twelve more countries under the same engagement letter and one invoice.</p>
          </div>
        </details>
        <details className="qa" data-8b-motion="rule" data-8b-enter="90%">
          <summary className="qa__q">
            <span>What if the estimate turns out wrong?</span>
            <span className="qa__mark" aria-hidden="true" />
          </summary>
          <div className="qa__a">
            <p className="m-text">Then it is our problem first. Capped fees stay capped. On hourly work we tell you before an estimate is reached, and you decide whether we go on.</p>
          </div>
        </details>
        <details className="qa" data-8b-motion="rule" data-8b-enter="90%">
          <summary className="qa__q">
            <span>Who will do the work?</span>
            <span className="qa__mark" aria-hidden="true" />
          </summary>
          <div className="qa__a">
            <p className="m-text">The partner you meet leads it and signs off every piece of advice. Associates draft where that saves you money, and you will know their names from the first day.</p>
          </div>
        </details>
      </div>
    </section>
  );
}
