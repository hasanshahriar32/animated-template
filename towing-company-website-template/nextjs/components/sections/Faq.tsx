/** faq: five questions and answers (native details elements) beside a heading */
export default function Faq() {
  return (
    <section id="faq" className="fq" data-8b-section="faq">
      <div className="fq__head">
        <h2 className="m-text-3" data-8b-motion="rise">
          <span className="fq__tl">Before</span>
          <span className="fq__tl">you call</span>
        </h2>
        <p className="m-text-2">The questions drivers ask us most, usually from the side of the road.</p>
      </div>
      <div className="fq__list" data-8b-items="" data-8b-motion="step">
        <details className="fq__item">
          <summary className="fq__q">
            <span className="fq__label m-text-6">How fast will you get to me?</span>
            <svg className="fq__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 3v14M3 10h14" />
            </svg>
          </summary>
          <p className="fq__a m-text">Our average across the county is 38 minutes from your call. You get a text with the truck's position as soon as it sets off, so you are never left guessing.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q">
            <span className="fq__label m-text-6">Do I need to be a member?</span>
            <svg className="fq__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 3v14M3 10h14" />
            </svg>
          </summary>
          <p className="fq__a m-text">No. Without cover a call-out is £145 at the kerb and £190 with a tow inside West Yorkshire. Members pay nothing on the day.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q">
            <span className="fq__label m-text-6">I've stopped on a fast road. What now?</span>
            <svg className="fq__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 3v14M3 10h14" />
            </svg>
          </summary>
          <p className="fq__a m-text">Leave your hazard lights on, get everyone out on the side away from traffic, stand behind the barrier if there is one, and call us from there.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q">
            <span className="fq__label m-text-6">Can my passengers come with you?</span>
            <svg className="fq__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 3v14M3 10h14" />
            </svg>
          </summary>
          <p className="fq__a m-text">Up to three ride in the cab, and every truck carries child seats and a lead for the dog.</p>
        </details>
        <details className="fq__item">
          <summary className="fq__q">
            <span className="fq__label m-text-6">Do you help with electric cars?</span>
            <svg className="fq__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 3v14M3 10h14" />
            </svg>
          </summary>
          <p className="fq__a m-text">Yes. Electric cars always travel on a flatbed, and our vans carry a mobile charger that gives most models enough range to reach a charging point.</p>
        </details>
      </div>
    </section>
  );
}
