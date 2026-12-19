import type { CSSProperties } from 'react';

/** faq: six questions (native details) beside a dark phone card */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="l-wrap">
        <div className="fq-head" data-8b-motion="lift">
          <div className="m-head">
            <p className="m-head__label">Questions</p>
            <p className="m-head__meta">Short answers</p>
          </div>
          <div className="l-intro">
            <h2 className="m-text-3">Before you call</h2>
            <p className="m-text fq-lead">If yours isn't here, ask it on the spec call. That's what the call is for.</p>
          </div>
        </div>
        <div className="fq-body">
          <div className="fq-list" data-8b-items="">
            <details className="fq-item">
              <summary className="m-text-6">Can I bring my own parts?</summary>
              <p className="m-text-7">Yes, if they're new or we can test them first. Our warranty then covers our labour and the parts we supplied.</p>
            </details>
            <details className="fq-item">
              <summary className="m-text-6">Is the spec call free?</summary>
              <p className="m-text-7">Always. You owe nothing until you approve the parts list, and a deposit of 30% starts the order.</p>
            </details>
            <details className="fq-item">
              <summary className="m-text-6">Do you ship outside Texas?</summary>
              <p className="m-text-7">Anywhere in the continental US, insured, in a foam-lined crate you can keep for LAN trips.</p>
            </details>
            <details className="fq-item">
              <summary className="m-text-6">Can you upgrade a PC you didn't build?</summary>
              <p className="m-text-7">Yes. Bring it in or ship it, and we'll quote the upgrade after a free check-up.</p>
            </details>
            <details className="fq-item">
              <summary className="m-text-6">Will the lighting be on all the time?</summary>
              <p className="m-text-7">Only if you want it. Every rig ships with lighting off and one app to control it, never three.</p>
            </details>
            <details className="fq-item">
              <summary className="m-text-6">What if a part I picked is out of stock?</summary>
              <p className="m-text-7">We call you before swapping anything, with the alternative and the price difference either way.</p>
            </details>
          </div>
          <aside className="fq-card" data-8b-motion="pop" style={{ '--pop-delay': "0s" } as CSSProperties}>
            <p className="m-text-4">Builders on the phone 10:00–18:00 CT</p>
            <p className="m-text-6">Rather talk it through?</p>
            <p className="m-text-7">A builder, not a sales rep, picks up. Weekdays, Central time.</p>
            {" "}
            <a data-8b-placeholder="phone" className="m-link" href="tel:+15120000000">
              <span className="m-link__label">+1 (512) 000-0000</span>
            </a>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a spec call</span>
              <span className="m-btn__icon" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M4 12 12 4M5.5 4H12v6.5" />
                </svg>
              </span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
