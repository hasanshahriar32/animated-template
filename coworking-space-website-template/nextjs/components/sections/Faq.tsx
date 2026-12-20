import type { CSSProperties } from 'react';

/** faq: a thin giant heading and six questions as native details elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <h2 className="faq__title m-text-7" id="faq-title" style={{ '--len': "9" } as CSSProperties}>questions</h2>
      <div className="faq__list" data-8b-items="" data-8b-motion="pair">
        <details className="faq__item">
          <summary>
            <span className="m-text-5">Can I try Mezzo before I pay?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text">Yes. Your first day is on us: book it below, bring photo ID, and we’ll show you round at nine.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-5">What are the opening hours?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text">Day passes and ten-day members are welcome from 7am to 11pm, every day except 25 December. Residents and studios keep a key for any hour.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-5">Is there parking?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text">No car park, but forty covered bike racks, showers on the first floor, and Piccadilly six minutes away on foot.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-5">Can I bring my dog?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text">On Fridays, if they’re calm around people and other dogs. One dog per floor, and never on the quiet floor.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-5">Can I hold an event here?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text">Yes. The ground floor seats sixty after 6pm and the roof forty in season. Members pay what it costs us to open up.</p>
        </details>
        <details className="faq__item">
          <summary>
            <span className="m-text-5">Is the building accessible?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text">There is a step-free entrance on Example Street, a lift to every floor including the roof, and accessible toilets on the ground and second floors.</p>
        </details>
      </div>
    </section>
  );
}
