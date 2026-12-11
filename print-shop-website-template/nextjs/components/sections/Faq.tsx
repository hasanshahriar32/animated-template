/** faq: six questions and answers (native details) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-grid">
        <div className="fq-head">
          <h2 className="m-text-3" id="faq-title">
            <span className="fq-sel" data-8b-motion="select">Asked at the counter.</span>
          </h2>
          <p className="m-text-5">The questions we hear most, answered the way we would answer them across the desk.</p>
        </div>
        <div className="fq-list m-surface" data-8b-items=":scope > details">
          <details>
            <summary>
              <span className="m-text-6">Do I need an appointment?</span>
            </summary>
            <p className="m-text">No. Walk in any time we are open. For runs over a thousand sheets, ring ahead so the machine is free.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-6">Which files do you take?</span>
            </summary>
            <p className="m-text">A print-ready PDF is best. We also open Word, PowerPoint, JPG, PNG and packaged InDesign files, and we will tell you if anything looks off.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-6">How fast is same day?</span>
            </summary>
            <p className="m-text">Files in by 2 pm are printed, finished and on the shelf by close. Copies and prints from a stick are done while you wait.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-6">Can I see a proof first?</span>
            </summary>
            <p className="m-text">Yes. Every job gets a printed proof on the real stock; it is free on runs of twenty or more and a pound otherwise.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-6">Do you deliver?</span>
            </summary>
            <p className="m-text">Inside the ring road a bike courier brings it over the same evening. Anywhere else, we post it tracked the next morning.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-6">Can you fix my layout?</span>
            </summary>
            <p className="m-text">Small fixes at the counter are free. A new layout, a poster or a menu from scratch is charged by the half hour.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
