import type { CSSProperties } from 'react';

/** faq: questions and answers in native details elements beside a heading and a line about ringing the shop */
export default function Faq() {
  return (
    <section id="faq" className="section" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="wrap fq-grid">
        <div className="fq-head">
          <h2 className="m-text-3" id="faq-title">Before you visit</h2>
          <p className="m-text-6">Anything else, ring the shop. Whoever answers will have set up a system that week.</p>
        </div>
        <div className="fq-list" data-8b-items="">
          <details data-8b-motion="slot" style={{ '--slot-delay': "0s" } as CSSProperties}>
            <summary className="m-text-5">Do you only sell new equipment?</summary>
            <p className="fq-answer m-text">No. Alongside new stock we sell serviced pre-owned gear from the Second spin shelf, each piece graded and covered for a year.</p>
          </details>
          <details data-8b-motion="slot" style={{ '--slot-delay': "0.08s" } as CSSProperties}>
            <summary className="m-text-5">How far do you travel for setup?</summary>
            <p className="fq-answer m-text">Setup is included within twenty miles of Leeds. Further than that we charge travel at cost and tell you before we book.</p>
          </details>
          <details data-8b-motion="slot" style={{ '--slot-delay': "0.16s" } as CSSProperties}>
            <summary className="m-text-5">Can I bring my own records?</summary>
            <p className="fq-answer m-text">Please do. Records you know well are the fastest way to hear what a system changes.</p>
          </details>
          <details data-8b-motion="slot" style={{ '--slot-delay': "0s" } as CSSProperties}>
            <summary className="m-text-5">Do you repair gear you didn't sell?</summary>
            <p className="fq-answer m-text">Yes. The bench takes any deck, amplifier or speaker we can find parts for, and we quote before we start.</p>
          </details>
          <details data-8b-motion="slot" style={{ '--slot-delay': "0.08s" } as CSSProperties}>
            <summary className="m-text-5">What if it doesn't suit my room?</summary>
            <p className="fq-answer m-text">Within thirty days we collect it, disconnect it and refund the full price or credit it to another system.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
