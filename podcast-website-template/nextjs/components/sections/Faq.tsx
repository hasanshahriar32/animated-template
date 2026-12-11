/** faq: five questions as native details rows */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="fq-head">
        <h2 className="m-text-3" data-8b-motion="rise" data-8b-split="lines">Questions people ask before they press play</h2>
        <p className="m-text-6">Anything else goes to the inbox below, and a person answers.</p>
      </div>
      <div className="fq-list" data-8b-items=":scope > details">
        <details className="fq-item" data-8b-motion="echo">
          <summary>
            <span className="m-text-4">Is Gabble free to listen to?</span>
            <span className="m-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-text">Yes. Every show outside Plus is free, in our app and in any podcast app, with one short sponsor message per episode at most.</p>
        </details>
        <details className="fq-item" data-8b-motion="echo">
          <summary>
            <span className="m-text-4">What does Plus cost?</span>
            <span className="m-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-text">Four euros a month or forty a year. The first month is free and you can cancel in two taps.</p>
        </details>
        <details className="fq-item" data-8b-motion="echo">
          <summary>
            <span className="m-text-4">How do authors get paid?</span>
            <span className="m-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-text">Seventy percent of Plus income goes to authors, split by minutes listened, paid every month. Free shows share sponsor income the same way.</p>
        </details>
        <details className="fq-item" data-8b-motion="echo">
          <summary>
            <span className="m-text-4">Can I use the studio before I am on Gabble?</span>
            <span className="m-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-text">Send a pilot first, recorded on anything. Once a show is accepted, its author books the studio like everyone else.</p>
        </details>
        <details className="fq-item" data-8b-motion="echo">
          <summary>
            <span className="m-text-4">Which apps can I listen in?</span>
            <span className="m-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-text">Our own app on phones and the web, and every podcast app that reads a feed. Plus shows get a private feed of their own.</p>
        </details>
      </div>
    </section>
  );
}
