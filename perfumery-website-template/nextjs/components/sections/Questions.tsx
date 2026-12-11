import type { CSSProperties } from 'react';

/** questions: five questions as native <details> with a thread line */
export default function Questions() {
  return (
    <section id="questions" data-8b-section="questions" aria-labelledby="questions-title">
      <svg className="qs-thread" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-8b-motion="thread">
        <path pathLength="1" d="M-20 700 C 200 760, 360 600, 300 460 S 120 220, 420 160 S 980 260, 1100 120 S 1380 -20, 1460 60" />
      </svg>
      {" "}
      <div className="qs-head">
        <h2 className="qs-title m-text-2" id="questions-title" data-8b-motion="rise" data-8b-split="lines">Questions</h2>
        <p className="m-text-3" data-8b-motion="settle" data-8b-enter="90%">
          <span style={{ '--m-text-3-i': "0" } as CSSProperties}>Asked most</span>
          <span style={{ '--m-text-3-i': "1" } as CSSProperties}>often at</span>
          <span style={{ '--m-text-3-i': "2" } as CSSProperties}>the table /</span>
        </p>
      </div>
      <div className="qs-list" data-8b-items=":scope > details">
        <details className="qs-item">
          <summary>
            <span className="m-text-6">What happens in a blind session?</span>
            <span className="qs-mark" aria-hidden="true" />
          </summary>
          <p className="qs-answer m-text">Fifty minutes at the table with a host and a dozen strips. You keep the ones you return to; we reveal names, makers and prices at the end. A session costs £25, taken off any bottle you buy.</p>
        </details>
        <details className="qs-item">
          <summary>
            <span className="m-text-6">Do I have to buy anything?</span>
            <span className="qs-mark" aria-hidden="true" />
          </summary>
          <p className="qs-answer m-text">No. Many people leave with a card of numbers and nothing else. The strips you choose are yours to take home.</p>
        </details>
        <details className="qs-item">
          <summary>
            <span className="m-text-6">Can I smell by post?</span>
            <span className="qs-mark" aria-hidden="true" />
          </summary>
          <p className="qs-answer m-text">Yes. The Blind Set sends six sealed vials with numbered cards, so you can do the same ritual at your own table.</p>
        </details>
        <details className="qs-item">
          <summary>
            <span className="m-text-6">Where do you ship?</span>
            <span className="qs-mark" aria-hidden="true" />
          </summary>
          <p className="qs-answer m-text">Within the UK and the EU, in recyclable card. Extraits travel as liquids, so we pack them by hand on Mondays.</p>
        </details>
        <details className="qs-item">
          <summary>
            <span className="m-text-6">Can I return a bottle?</span>
            <span className="qs-mark" aria-hidden="true" />
          </summary>
          <p className="qs-answer m-text">Unopened bottles within 30 days. Opened ones we cannot sell again, but we will swap them for a set of samples.</p>
        </details>
      </div>
    </section>
  );
}
