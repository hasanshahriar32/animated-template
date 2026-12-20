/** faq: six questions in two columns beside a heading (native details elements) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="faq page-wrap">
        <div className="faq__aside">
          <h2 className="faq__title m-text-2 ruled" data-8b-motion="set">
            <span className="line">Buying &amp;</span>
            <span className="line">selling,</span>
            <span className="line">answered</span>
          </h2>
          <p className="m-text">The questions the front desk hears every Thursday. Anything else, ring the rooms.</p>
        </div>
        <div className="faq__list" data-8b-items="">
          <details className="qa">
            <summary className="m-text-3">What does it cost to sell?</summary>
            <p className="m-text">Our commission is 18% plus VAT on the hammer price, with a £10 fee per lot. Photography and cataloguing are included, and an unsold lot is offered again at no charge.</p>
          </details>
          <details className="qa">
            <summary className="m-text-3">What is the buyer's premium?</summary>
            <p className="m-text">24% of the hammer price, VAT included. Bidding through the live stream adds 3% plus VAT, which the platform charges, not us.</p>
          </details>
          <details className="qa">
            <summary className="m-text-3">How soon am I paid?</summary>
            <p className="m-text">Twenty-one days after the sale, by bank transfer, with a statement listing every lot and every fee.</p>
          </details>
          <details className="qa">
            <summary className="m-text-3">Can you collect from my house?</summary>
            <p className="m-text">Yes. Our porters collect across Norfolk and north Suffolk every Monday. Larger houses get a specialist's visit first.</p>
          </details>
          <details className="qa">
            <summary className="m-text-3">Do you set reserves?</summary>
            <p className="m-text">Agree one with the specialist before the sale. We never sell below it, and we will tell you honestly if it is too high.</p>
          </details>
          <details className="qa">
            <summary className="m-text-3">When do I collect what I bought?</summary>
            <p className="m-text">From the end of the sale until Tuesday at four. After that storage is £3 a lot a day, and our porters deliver within thirty miles.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
