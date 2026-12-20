import type { CSSProperties } from 'react';

/** faq: five questions in native details elements (rain, children, vegetarian and vegan food, allergies, getting a stall) */
export default function Faq() {
  return (
    <section id="faq" className="g-dark" data-8b-section="faq">
      <div className="fq-wrap l-wrap">
        <div className="fq-head">
          <h2 className="m-text-2 fq-title">Good questions</h2>
          <p className="m-sticker fq-oval" data-8b-motion="slap" style={{ '--slap-rotate-from': "8deg", '--slap-rotate-to': "-8deg", '--slap-delay': "0s" } as CSSProperties}>Ask away</p>
        </div>
        <div className="fq-list" data-8b-items="">
          <details className="fq-item">
            <summary>
              <span className="m-text-4 fq-num">Q1</span>
              <span className="m-text-3 fq-q">Is Moonbite open when it rains?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Yes. Noodle Alley and the arches are covered, and we put extra canopies over the long tables. We only close for high winds, and we post it here and on Instagram by 3pm.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4 fq-num">Q2</span>
              <span className="m-text-3 fq-q">Can I bring children?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Of course, until 9pm. After that the lot gets loud and the arches turn into a bar, so we ask under-18s to head home with their grown-ups.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4 fq-num">Q3</span>
              <span className="m-text-3 fq-q">Is there vegetarian and vegan food?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Plenty. About half the stalls cook a vegan dish, and every stall marks it on its board with a green circle.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4 fq-num">Q4</span>
              <span className="m-text-3 fq-q">What about allergies?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Every trader keeps an allergen sheet at the counter. Ask for it, and they will also tell you what shares a fryer.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4 fq-num">Q5</span>
              <span className="m-text-3 fq-q">How do I get a stall?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Send the trader form below. We taste every new trader at a Thursday trial and change a quarter of the lot each month.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
