/** included: a headline about the fee and a ledger of nine included services */
export default function Included() {
  return (
    <section id="included" className="included" data-8b-section="included" aria-labelledby="included-title">
      <div className="container included__inner">
        <h2 id="included-title" className="m-text-3 included__title" data-8b-motion="rise" data-8b-enter="87.8%" data-8b-split="lines">Brokers can charge up to £995. Our fee is £0.</h2>
        <p className="m-text included__lead">Lenders pay us a fee when your mortgage completes, and we tell you exactly how much, in writing, before you apply. Everything below is included.</p>
        <dl className="included__ledger" data-8b-items=":scope > div" data-8b-motion="lightRows" data-8b-enter="82%">
          <div className="included__row">
            <dt>Affordability check</dt>
            <dd>A written borrowing figure within a day</dd>
          </div>
          <div className="included__row">
            <dt>Credit file review</dt>
            <dd>A soft search that leaves no footprint</dd>
          </div>
          <div className="included__row">
            <dt>Whole-of-market search</dt>
            <dd>94 lenders, compared on total cost</dd>
          </div>
          <div className="included__row">
            <dt>Agreement in principle</dt>
            <dd>Ready to show estate agents the same week</dd>
          </div>
          <div className="included__row">
            <dt>Full application</dt>
            <dd>Submitted, tracked and chased by your adviser</dd>
          </div>
          <div className="included__row">
            <dt>Valuation and solicitor</dt>
            <dd>Every step followed through to completion</dd>
          </div>
          <div className="included__row">
            <dt>Protection review</dt>
            <dd>Life and income cover, only if you need it</dd>
          </div>
          <div className="included__row">
            <dt>Rate-switch review</dt>
            <dd>Six months before your deal ends</dd>
          </div>
          <div className="included__row">
            <dt>Evening and weekend calls</dt>
            <dd>Until 8pm on weekdays, 10 to 4 on Saturdays</dd>
          </div>
        </dl>
        <p className="m-text-6 included__note">A £495 fee applies only to complex cases, such as limited-company buy-to-let, and we agree it with you before any work starts.</p>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a free call</span>
        </a>
      </div>
    </section>
  );
}
