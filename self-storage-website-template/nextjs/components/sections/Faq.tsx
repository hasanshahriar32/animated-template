import type { CSSProperties } from 'react';

/** faq: six questions as native <details> beside a heading with a phone link */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="fq__aside">
        <h2 className="m-text-6" data-8b-motion="roll">Questions people ask at the desk</h2>
        <p className="m-text" data-8b-motion="roll" style={{ '--roll-delay': "0.08s" } as CSSProperties}>Something else? Call <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">0161 000 0000</a> any day from 7:00 to 21:00.</p>
      </div>
      <div className="fq__list" data-8b-items=":scope > .fq__item">
        <details className="fq__item" data-8b-motion="roll" style={{ '--roll-delay': "0.16s" } as CSSProperties}>
          <summary className="fq__q">What can't I store?</summary>
          <p className="m-text">Anything alive, perishable, flammable or illegal: food, paint thinners, gas bottles, fuel and cash. Everything else is fine, from a piano to a sock drawer.</p>
        </details>
        <details className="fq__item" data-8b-motion="roll">
          <summary className="fq__q">Do I need my own insurance?</summary>
          <p className="m-text">No. Contents cover up to £2,000 is in the price. Raise it to £50,000 from £1 a week, or use your home policy if it covers items in storage.</p>
        </details>
        <details className="fq__item" data-8b-motion="roll" style={{ '--roll-delay': "0.08s" } as CSSProperties}>
          <summary className="fq__q">Can someone else visit my unit?</summary>
          <p className="m-text">Yes. Share access in the app with anyone you like and take it back whenever you want. Every visit is logged.</p>
        </details>
        <details className="fq__item" data-8b-motion="roll" style={{ '--roll-delay': "0.16s" } as CSSProperties}>
          <summary className="fq__q">How do I pay?</summary>
          <p className="m-text">By card or direct debit, monthly in advance. Business customers get VAT invoices.</p>
        </details>
        <details className="fq__item" data-8b-motion="roll">
          <summary className="fq__q">What if I need a bigger unit?</summary>
          <p className="m-text">Tell us in the app or at the desk. If one is free we move your things across the same week, at no cost.</p>
        </details>
        <details className="fq__item" data-8b-motion="roll" style={{ '--roll-delay': "0.08s" } as CSSProperties}>
          <summary className="fq__q">How do I leave?</summary>
          <p className="m-text">Give fourteen days' notice, empty the unit and sweep it out. We charge to the day you hand back access, not to the end of the month.</p>
        </details>
      </div>
    </section>
  );
}
