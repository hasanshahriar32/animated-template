/** faq: six questions and answers (native details) with a phone line */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__head">
          <h2 id="faq-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="87.8%" data-8b-split="lines">Questions people ask before the first call</h2>
          <p className="m-text-6">Or ask us yourself: <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a></p>
        </div>
        <div className="faq__list" data-8b-items=":scope > details" data-8b-motion="lightRows" data-8b-enter="82%">
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Do you really not charge a fee?</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text faq__a">For most residential mortgages, no. The lender pays us a fee when your mortgage completes, usually 0.35% to 0.45% of the loan, and we tell you the exact amount in writing before you apply. Complex cases, such as limited-company buy-to-let, carry a £495 fee that we agree with you first.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Will talking to you affect my credit score?</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text faq__a">No. We use a soft search to see your file the way a lender will, and it leaves no footprint that other lenders can see. A hard search happens only when you decide to apply.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">How much deposit do I need?</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text faq__a">Some lenders accept 5%, but 10% or 15% usually unlocks noticeably better rates. We show you the difference in pounds a month for your own numbers, so you can decide whether waiting to save more is worth it.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">I'm self-employed. Can I still get a mortgage?</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text faq__a">Yes. Most lenders want two years of accounts or tax calculations, and some accept one. Daniel works with contractors and company directors every week and knows which lenders read accounts sensibly.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">How long from first call to mortgage offer?</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text faq__a">An agreement in principle usually takes a day. Once your offer on a home is accepted, a full mortgage offer typically takes two to four weeks, depending on the lender and the valuation.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">What happens when my fixed rate ends?</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text faq__a">We call you six months before, compare the market again and reserve a new rate. If rates fall before your switch date, we re-book the lower one, so you never spend a month on the standard variable rate.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
