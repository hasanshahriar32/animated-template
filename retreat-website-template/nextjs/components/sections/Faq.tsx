/** faq: heading beside six questions as native details elements */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq">
      <div className="faq__head" data-8b-motion="settle" data-8b-enter="86%" data-8b-items="">
        <h2 className="m-text-3">Before you come</h2>
        <p className="m-text">Anything else, ask us. We answer every letter and every call, usually the same week.</p>
      </div>
      <div className="faq__list" data-8b-items="">
        <details className="faq__item">
          <summary>
            <span className="m-text-4 faq__q">I have never meditated. Is that a problem?</span>
            <span className="faq__icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </summary>
          <p className="m-text faq__answer">Most people who come to First Sit have not. The instructions start from the beginning and are repeated every day, and a teacher is free to talk to after each sitting.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-4 faq__q">Do I have to be silent the whole time?</span>
            <span className="faq__icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </summary>
          <p className="m-text faq__answer">Silence runs from the evening sitting until lunch is cleared. You can always speak to a teacher, and every afternoon has an hour for talk and questions.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-4 faq__q">What happens to my phone?</span>
            <span className="faq__icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </summary>
          <p className="m-text faq__answer">There is signal at the gate and nowhere else. Phones sleep in a box by the door; the house line takes messages for anyone who needs to reach you.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-4 faq__q">What do you cook?</span>
            <span className="faq__icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </summary>
          <p className="m-text faq__answer">Vegetarian food from the valley: soup, bread, porridge and whatever the garden has. Tell us about allergies when you book and we will cook around them.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-4 faq__q">Can I come if I cannot afford it?</span>
            <span className="faq__icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </summary>
          <p className="m-text faq__answer">Yes. A third of the places each season go at whatever you can pay, no questions asked. Say so in your enquiry.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-4 faq__q">Is Tarn religious?</span>
            <span className="faq__icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </summary>
          <p className="m-text faq__answer">No. The practice comes from old traditions, but we teach it as a skill, not a belief. People of every faith and none sit here side by side.</p>
        </details>
      </div>
    </section>
  );
}
