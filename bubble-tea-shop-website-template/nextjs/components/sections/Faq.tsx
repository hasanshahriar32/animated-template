import type { CSSProperties } from 'react';

/** faq: five questions and answers in native details elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__panel">
        <div className="faq__head">
          <h2 className="m-text-2" id="faq-title">Good questions</h2>
          <p className="m-text">Anything else, ask at the counter or message us. We answer within the hour while we are open.</p>
        </div>
        <div className="faq__list" data-8b-items=":scope > details">
          <details className="faq__item m-surface" data-8b-motion="swing" style={{ '--swing-rotate-from': "-6deg" } as CSSProperties}>
            <summary className="m-text-4">Is anything vegan?</summary>
            <p className="m-text">Yes. Every tea, oat milk, all fruit bases and our brown-sugar pearls are vegan. Only fresh milk, cheese foam and taro paste are not.</p>
          </details>
          <details className="faq__item m-surface" data-8b-motion="swing" style={{ '--swing-rotate-from': "5deg" } as CSSProperties}>
            <summary className="m-text-4">How much caffeine is in a cup?</summary>
            <p className="m-text">A regular jasmine or Assam cup has about as much as a small coffee. Butterfly pea and every fruit base have none.</p>
          </details>
          <details className="faq__item m-surface" data-8b-motion="swing" style={{ '--swing-rotate-from': "-6deg" } as CSSProperties}>
            <summary className="m-text-4">Where can I see allergens?</summary>
            <p className="m-text">The full allergen sheet sits on the counter and on the order screen. Popping pearls contain seaweed extract; taro paste contains milk.</p>
          </details>
          <details className="faq__item m-surface" data-8b-motion="swing" style={{ '--swing-rotate-from': "5deg" } as CSSProperties}>
            <summary className="m-text-4">Can I order ahead?</summary>
            <p className="m-text">Call us and we will have it shaken as you walk in. For ten cups or more, use the group order form below.</p>
          </details>
          <details className="faq__item m-surface" data-8b-motion="swing" style={{ '--swing-rotate-from': "-6deg" } as CSSProperties}>
            <summary className="m-text-4">Can I bring my own cup?</summary>
            <p className="m-text">Please do. Any clean cup up to 700 ml gets 50p off, hot or cold.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
