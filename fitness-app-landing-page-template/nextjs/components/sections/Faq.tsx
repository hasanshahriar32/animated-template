/** faq: questions and answers (native <details>) beside a short intro with a link to contact */
export default function Faq() {
  return (
    <section id="faq" className="l-panel m-surface-4" data-8b-section="faq">
      <div className="m-notch">
        <h2 className="m-text-2" data-8b-motion="stretch">Questions,<br />answered</h2>
      </div>
      <div className="fq-grid l-panel__body">
        <div className="fq-side">
          <p className="m-text-5">Still unsure? The answers below cover most of what people ask before they start.</p>
          <a className="m-link" href="#contact">
            <span className="m-link__label">Ask us something else</span>
          </a>
        </div>
        <div className="fq-list" data-8b-items=":scope > details">
          <details>
            <summary className="m-text-3">Do I need a smartwatch?</summary>
            <p className="m-text">No. A watch or ring makes the recovery score sharper, but three taps each morning about sleep and soreness are enough to bend the plan.</p>
          </details>
          <details>
            <summary className="m-text-3">How does the plan adapt?</summary>
            <p className="m-text">Every morning Kurvo compares your recovery, your calendar and the week's goal, then moves, shortens or swaps sessions. You see every change and can undo it.</p>
          </details>
          <details>
            <summary className="m-text-3">Can I train at home?</summary>
            <p className="m-text">Yes. Tell the app what equipment you have, even if it is nothing, and every session is written for it.</p>
          </details>
          <details>
            <summary className="m-text-3">What if I miss a session?</summary>
            <p className="m-text">Nothing breaks. The week re-balances so the important work still happens, without stacking two hard days together.</p>
          </details>
          <details>
            <summary className="m-text-3">Can I cancel anytime?</summary>
            <p className="m-text">Yes, in two taps from the app's account page. You keep access until the end of the paid month.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
