import type { CSSProperties } from 'react';

/** faq: seven questions as native details elements with a phone link in the heading */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-head">
        <p className="m-echo" style={{ '--len': "9" } as CSSProperties} data-8b-motion="slice" data-8b-enter="85%">Questions</p>
        <h2 className="m-text-4" id="faq-title">Before you come</h2>
        <p className="m-text">Anything else, ring the café on <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>.</p>
      </div>
      <div className="fq-list" data-8b-items=":scope > details">
        <details className="fq-item" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <summary>
            <span className="m-text-5">Do we need to book?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Walk-ins are welcome on weekdays. Book for Friday and Saturday evenings, and for groups of six or more.</p>
        </details>
        <details className="fq-item" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <summary>
            <span className="m-text-5">How long can we stay?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">As long as you like: the table fee covers the whole day. On busy evenings we ask big groups to keep to four hours.</p>
        </details>
        <details className="fq-item" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <summary>
            <span className="m-text-5">Can you teach us a game we've never played?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">That is what the guides are for, and it is included in the table fee. Ask as often as you like.</p>
        </details>
        <details className="fq-item" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <summary>
            <span className="m-text-5">Is it all right to bring children?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Yes. Under-12s pay £3, Saturday mornings are set aside for families and the first-timers shelf is full of games for seven-year-olds.</p>
        </details>
        <details className="fq-item" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <summary>
            <span className="m-text-5">Can we bring our own game?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Of course. The table fee is the same, and a guide will help you set it up.</p>
        </details>
        <details className="fq-item" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <summary>
            <span className="m-text-5">Do you cater for allergies?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">Tell us when you order. The kitchen keeps gluten-free bread and vegan cheese, and the full allergen list is at the counter.</p>
        </details>
        <details className="fq-item" data-8b-motion="deal" data-8b-enter="90%" data-side="right">
          <summary>
            <span className="m-text-5">Is the café step-free?</span>
            <span className="fq-mark" aria-hidden="true" />
          </summary>
          <p className="m-text">The ground floor, the toilets and the long table room are step-free. The quiet room upstairs is reached by stairs.</p>
        </details>
      </div>
    </section>
  );
}
