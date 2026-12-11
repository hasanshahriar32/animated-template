import type { CSSProperties } from 'react';

/** faq: six questions as native <details> */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-grid cols">
        <div className="fq-head">
          <h2 className="fq-title m-text-2" id="faq-title">Questions</h2>
          <span className="m-mark-2" aria-hidden="true" data-8b-motion="turn">+</span>
        </div>
        <div className="fq-list" data-8b-items=":scope > .fq-item">
          <details className="fq-item" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">
            <summary className="fq-q">
              <span className="m-text-3">Do I need any experience for a class?</span>
              <span className="fq-icon" aria-hidden="true">+</span>
            </summary>
            <p className="fq-a m-text">None at all. The taster evening and the six-week course both start from the very beginning, and the groups are small enough that everyone gets help on the wheel.</p>
          </details>
          <details className="fq-item" data-8b-motion="rise" style={{ '--rise-delay': "0.07s" } as CSSProperties} data-8b-enter="90%">
            <summary className="fq-q">
              <span className="m-text-3">What should I wear?</span>
              <span className="fq-icon" aria-hidden="true">+</span>
            </summary>
            <p className="fq-a m-text">Clothes you do not mind getting clay on, and short nails if you can. We lend aprons and towels; clay washes out of cotton easily.</p>
          </details>
          <details className="fq-item" data-8b-motion="rise" style={{ '--rise-delay': "0.14s" } as CSSProperties} data-8b-enter="90%">
            <summary className="fq-q">
              <span className="m-text-3">When can I collect what I made?</span>
              <span className="fq-icon" aria-hidden="true">+</span>
            </summary>
            <p className="fq-a m-text">Three to four weeks after your class, once the pieces have been trimmed, bisque fired, glazed and fired again. We email you when they are on the collection shelf.</p>
          </details>
          <details className="fq-item" data-8b-motion="rise" style={{ '--rise-delay': "0.21s" } as CSSProperties} data-8b-enter="90%">
            <summary className="fq-q">
              <span className="m-text-3">Is your tableware dishwasher safe?</span>
              <span className="fq-icon" aria-hidden="true">+</span>
            </summary>
            <p className="fq-a m-text">Yes. All four house glazes are food safe and tested in commercial dishwashers and microwaves. Unglazed outsides are best washed by hand.</p>
          </details>
          <details className="fq-item" data-8b-motion="rise" style={{ '--rise-delay': "0.28s" } as CSSProperties} data-8b-enter="90%">
            <summary className="fq-q">
              <span className="m-text-3">How big does a commission have to be?</span>
              <span className="fq-icon" aria-hidden="true">+</span>
            </summary>
            <p className="fq-a m-text">We start at about 40 pieces of one shape. Samples take four weeks and a full service ten to twelve, and we keep your glaze recipe on file for reorders.</p>
          </details>
          <details className="fq-item" data-8b-motion="rise" style={{ '--rise-delay': "0.35s" } as CSSProperties} data-8b-enter="90%">
            <summary className="fq-q">
              <span className="m-text-3">Do you sell gift vouchers?</span>
              <span className="fq-icon" aria-hidden="true">+</span>
            </summary>
            <p className="fq-a m-text">For any class or any amount. Email us and we will send a printable voucher the same day; it is valid for a year.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
