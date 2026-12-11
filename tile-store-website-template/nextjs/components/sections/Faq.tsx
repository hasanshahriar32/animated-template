/** faq: six questions and answers (native <details>) beside a yellow card with the phone number */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq__edge" aria-hidden="true" />
      <div className="fq__side">
        <div className="fq__head">
          <h2 id="faq-title" className="fq__title m-text-3" data-8b-motion="bond"><span className="line">Before</span> <span className="line">you order</span></h2>
        </div>
        <div className="fq__yellow">
          <span className="fill" data-8b-motion="field" data-from="bottom" aria-hidden="true" />
          <p className="m-text-6">Ask a fitter</p>
          <p className="m-text">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+442890000000">028 9000 0000</a>
          </p>
        </div>
      </div>
      <div className="fq__list" data-8b-motion="bond" data-8b-items=":scope > details">
        <details className="fq__item">
          <summary className="m-text-6">How many tiles do I need?</summary>
          <p className="m-text">Measure each wall or floor, multiply, and add a tenth for cuts and breakages, or a seventh for diagonal and herringbone. Bring the numbers in and we check them against a setting-out plan.</p>
        </details>
        <details className="fq__item">
          <summary className="m-text-6">Can I return what I don't use?</summary>
          <p className="m-text">Unopened boxes, within 60 days, with the receipt. Tiles cut to order and clearance lines cannot come back.</p>
        </details>
        <details className="fq__item">
          <summary className="m-text-6">Do you deliver to Great Britain?</summary>
          <p className="m-text">Yes, in three working days on a pallet. Northern Ireland is next working day, and Belfast addresses can choose a two-hour slot.</p>
        </details>
        <details className="fq__item">
          <summary className="m-text-6">Which tiles can go on a shower floor?</summary>
          <p className="m-text">Anything rated R10 or higher for slip: most porcelain, terracotta and our matt cement tiles. Glossy wall tiles stay on the walls.</p>
        </details>
        <details className="fq__item">
          <summary className="m-text-6">Do I have to use your fitters?</summary>
          <p className="m-text">No. Plenty of builders buy from us, and so do people who tile their own. The setting-out plan comes with the order either way.</p>
        </details>
        <details className="fq__item">
          <summary className="m-text-6">Which grout colour should I choose?</summary>
          <p className="m-text">Matching grout hides the grid; contrasting grout draws it. Choose with the sample on your wall, not under shop lights.</p>
        </details>
      </div>
    </section>
  );
}
