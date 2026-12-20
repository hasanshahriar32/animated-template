import type { CSSProperties } from 'react';

/** questions: six questions and answers in native details elements beside a heading with a phone link */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="questions">
      <div className="faq-grid wrap">
        <div className="faq-side">
          <h2 className="m-text-3" data-8b-motion="hush" style={{ '--hush-color-1-from': "35", '--hush-color-2-from': "35", '--hush-color-3-from': "35", '--hush-color-1-to': "104", '--hush-color-2-to': "104", '--hush-color-3-to': "104" } as CSSProperties}>The practical <span className="m-hush">answers.</span></h2>
          <p className="m-text">The questions families ask us most in the first phone call. Something missing? Ring the office and ask a person.</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">Ring 0131 000 0000</a>
        </div>
        <div className="faq-list" data-8b-items="" data-8b-motion="rise" data-8b-enter="86%">
          <details className="m-surface-2">
            <summary>
              <span className="m-text-5">How soon can visits start?</span>
              <span className="faq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">Usually within a week of the first phone call. After a hospital stay we can often start the same day, and meet you at the ward.</p>
          </details>
          <details className="m-surface-2">
            <summary>
              <span className="m-text-5">Can you help with medicines?</span>
              <span className="faq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">Yes. We prompt, give and record medicines as the care plan sets out, and we speak to the pharmacy whenever something changes.</p>
          </details>
          <details className="m-surface-2">
            <summary>
              <span className="m-text-5">What if we don’t get on with a carer?</span>
              <span className="faq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">Tell us. We introduce someone new, and we ask the person we visit before anything changes.</p>
          </details>
          <details className="m-surface-2">
            <summary>
              <span className="m-text-5">Do you take council funding?</span>
              <span className="faq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">Yes. We work with self-directed support, direct payments and private funding, and we help with the paperwork.</p>
          </details>
          <details className="m-surface-2">
            <summary>
              <span className="m-text-5">Can family read the visit notes?</span>
              <span className="faq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">With the permission of the person we visit, family can read every note on their phone or get a short email each week.</p>
          </details>
          <details className="m-surface-2">
            <summary>
              <span className="m-text-5">Is there a minimum number of visits?</span>
              <span className="faq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">No. Some people have one visit a week, some have four a day. Most start small and change as they need.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
