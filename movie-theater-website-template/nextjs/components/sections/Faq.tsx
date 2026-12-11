/** faq: "Before you come": six questions as native details elements beside a heading tile with the email */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__head m-surface-2">
        <h2 className="m-text-3" id="faq-title">Before<br />you come</h2>
        <p className="m-text">Anything else, ask at the box office or write to <a data-8b-placeholder="email" className="m-link" href="mailto:hello@halide.example">hello@halide.example</a>.</p>
      </div>
      <div className="faq__list" data-8b-items=":scope > details" data-8b-motion="lift">
        <details className="m-surface faq__item">
          <summary className="m-text-4">Do films start on time?</summary>
          <p className="m-text">Yes. We show one short film chosen to go with the feature, then the film. No adverts. If you are late, a member of staff will seat you quietly.</p>
        </details>
        <details className="m-surface faq__item">
          <summary className="m-text-4">Can I take drinks in?</summary>
          <p className="m-text">Anything from our bar, in our glasses. Please keep hot food out of Screen Two: the sofas are old.</p>
        </details>
        <details className="m-surface faq__item">
          <summary className="m-text-4">Are both screens accessible?</summary>
          <p className="m-text">Both have step-free access, wheelchair spaces and a hearing loop. Every Wednesday evening screening is captioned, and relaxed screenings run on Wednesday afternoons.</p>
        </details>
        <details className="m-surface faq__item">
          <summary className="m-text-4">Can I swap or refund a ticket?</summary>
          <p className="m-text">Up to two hours before the film, for anything else or your money back. Members can swap until the doors open.</p>
        </details>
        <details className="m-surface faq__item">
          <summary className="m-text-4">Why do some films look scratched?</summary>
          <p className="m-text">Because they are on film. A 35mm print shows its age a little; we find the best copy we can and handle it with gloves.</p>
        </details>
        <details className="m-surface faq__item">
          <summary className="m-text-4">Can we hire a screen?</summary>
          <p className="m-text">Screen Two seats 48 and can be hired on weekday mornings and Mondays, with your film or one of ours.</p>
        </details>
      </div>
    </section>
  );
}
