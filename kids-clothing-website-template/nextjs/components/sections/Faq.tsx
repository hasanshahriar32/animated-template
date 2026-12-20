/** questions: six questions and answers (native details) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="questions" aria-labelledby="faq-title">
      <div className="faq-grid">
        <h2 id="faq-title" className="m-text-3">Questions parents ask</h2>
        <div className="faq-list" data-8b-items="">
          <details className="faq-item">
            <summary>
              <span className="m-text-6">How do the fold-down hems work?</span>
              <span className="faq-icon" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%" />
            </summary>
            <p className="m-text">Trousers, sleeves and dresses have four extra centimetres folded inside, held by one loose stitch. Snip it, press the fold flat and the piece is a size longer. We will do it for you in the shop if you prefer.</p>
          </details>
          <details className="faq-item">
            <summary>
              <span className="m-text-6">Can I swap a size?</span>
              <span className="faq-icon" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%" />
            </summary>
            <p className="m-text">Yes, any unworn piece within sixty days, free in the shop or with a prepaid label by post. Bundles can be swapped piece by piece.</p>
          </details>
          <details className="faq-item">
            <summary>
              <span className="m-text-6">How fast is delivery?</span>
              <span className="faq-icon" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%" />
            </summary>
            <p className="m-text">Orders placed before two leave the same day. Tracked delivery in two days is free over £40, and next-day delivery costs £5.</p>
          </details>
          <details className="faq-item">
            <summary>
              <span className="m-text-6">What does free mending cover?</span>
              <span className="faq-icon" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%" />
            </summary>
            <p className="m-text">Holes, tears, split seams, broken zips and lost poppers on anything with our label, however many owners it has had. Felting from a hot wash is beyond us, and we will tell you so honestly.</p>
          </details>
          <details className="faq-item">
            <summary>
              <span className="m-text-6">What happens to clothes I bring back?</span>
              <span className="faq-icon" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%" />
            </summary>
            <p className="m-text">Clean, wearable pieces earn credit and go to families through the Brighton baby bank. Anything past saving is cut into patches for the mending basket.</p>
          </details>
          <details className="faq-item">
            <summary>
              <span className="m-text-6">Do you sell gift cards?</span>
              <span className="faq-icon" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%" />
            </summary>
            <p className="m-text">Yes, from £10, in the shop or by email. They never expire.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
