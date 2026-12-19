/** faq: five questions and answers (native details) beside a sticky heading */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="fq__head">
        <h2 className="fq__title m-text-3" data-8b-motion="ink">Questions owners ask</h2>
        <p className="fq__note m-text" data-8b-motion="rise">Anything else, ask at the assessment. It takes about an hour and costs nothing.</p>
      </div>
      <div className="fq__list" data-8b-items="">
        <details className="fq__item" data-8b-motion="rise">
          <summary className="fq__q m-text-4">How long does a restoration take?</summary>
          <p className="fq__a m-text">Twelve to twenty months for most full restorations. The survey sets a schedule by stage, and you receive photographs at the end of each one.</p>
        </details>
        <details className="fq__item" data-8b-motion="rise">
          <summary className="fq__q m-text-4">Can you give a fixed price?</summary>
          <p className="fq__a m-text">Not before the car is stripped: nobody can price what is under the paint. After the survey we quote each stage separately and hold that price unless you change the brief.</p>
        </details>
        <details className="fq__item" data-8b-motion="rise">
          <summary className="fq__q m-text-4">Will my car keep its original parts?</summary>
          <p className="fq__a m-text">Wherever they can be saved. Original parts are repaired before anything is replaced, and every replacement is listed in the build book with its source.</p>
        </details>
        <details className="fq__item" data-8b-motion="rise">
          <summary className="fq__q m-text-4">Can I visit while it is here?</summary>
          <p className="fq__a m-text">Yes. Owners are welcome on any weekday by appointment, and most come at least once a stage.</p>
        </details>
        <details className="fq__item" data-8b-motion="rise">
          <summary className="fq__q m-text-4">Do you collect cars?</summary>
          <p className="fq__a m-text">We collect on our own enclosed trailer anywhere in mainland Britain, and from the Channel ports for cars coming home from Europe.</p>
        </details>
      </div>
    </section>
  );
}
