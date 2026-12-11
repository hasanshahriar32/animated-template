/** faq: six questions in native details elements beside a heading */
export default function Questions() {
  return (
    <section id="questions" className="l-sec" data-8b-section="faq" aria-labelledby="questions-title">
      <p className="m-rail">Questions</p>
      <div className="qs-grid">
        <h2 id="questions-title" className="m-text-3">
          <span>Before</span>
          <span>your first round</span>
        </h2>
        <div className="qs-list" data-8b-items=":scope > details" data-8b-motion="steam" data-steam-items=":scope > details">
          <details>
            <summary className="m-text-5">Do I need to book?</summary>
            <p className="m-text">Weekends and evenings fill up, so book ahead. On weekday mornings you can usually walk in; ask at the desk.</p>
          </details>
          <details>
            <summary className="m-text-5">What should I bring?</summary>
            <p className="m-text">Nothing at all. A robe, towels, slippers and a locker are included. Bring a swimsuit if you prefer one for the lake.</p>
          </details>
          <details>
            <summary className="m-text-5">Is bathing mixed?</summary>
            <p className="m-text">Yes, every day except Tuesday evenings, which are for women only. Swimwear or a towel in all shared rooms.</p>
          </details>
          <details>
            <summary className="m-text-5">I am new to saunas. Where do I start?</summary>
            <p className="m-text">Begin in the herb steam and keep the first rounds short. A host walks first-timers through the round at ten and at three.</p>
          </details>
          <details>
            <summary className="m-text-5">Can I come if I am pregnant or have a heart condition?</summary>
            <p className="m-text">Please ask your doctor first. The steam room and the rest room are gentle; the smoke sauna and the lake are not.</p>
          </details>
          <details>
            <summary className="m-text-5">Do you sell gift cards?</summary>
            <p className="m-text">Yes, for any pass, by email or at the desk. They are valid for a year from the day you buy them.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
