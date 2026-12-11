/** fees: three fee types on one scale: red bars for fixed, capped and hourly, with their terms (animation: scene:fees) */
export default function Fees() {
  return (
    <section id="fees" className="fees" data-8b-section="fees">
      <div className="fees__head">
        <h2 className="m-text-3">Fees agreed before the work, in writing.</h2>
        <p className="m-text">Most matters run on a fixed or capped fee. Hourly work comes with an estimate we hold ourselves to. Each bar shows how far the bill can move from what you agreed.</p>
      </div>
      <div className="fees__axis" aria-hidden="true">
        <div className="fees__axis-line">
          <span className="m-text-4">What you agreed</span>
          <span className="m-text-4">How far it can move</span>
        </div>
      </div>
      <ol className="fees__modes" data-8b-items=":scope > li">
        <li className="mode" data-reach="exact">
          <h3 className="m-text-5">Fixed</h3>
          <div className="mode__track" aria-hidden="true">
            <span className="mode__bar" />
          </div>
          <div className="mode__text">
            <p className="m-text">One price for a defined piece of work: a shareholder agreement, a lease, a funding round.</p>
            <p className="m-text-7">It changes only if the scope does, and only with your signature.</p>
          </div>
        </li>
        <li className="mode" data-reach="cap">
          <h3 className="m-text-5">Capped</h3>
          <div className="mode__track" aria-hidden="true">
            <span className="mode__bar" />
            <span className="mode__stop" />
          </div>
          <div className="mode__text">
            <p className="m-text">An estimate with a ceiling, for work that cannot be mapped in advance: a negotiation, an early dispute.</p>
            <p className="m-text-7">Below the cap you pay for the time used; above it, we carry it.</p>
          </div>
        </li>
        <li className="mode" data-reach="estimate">
          <h3 className="m-text-5">Hourly</h3>
          <div className="mode__track" aria-hidden="true">
            <span className="mode__bar" />
          </div>
          <div className="mode__text">
            <p className="m-text">Partner and associate rates for litigation and open-ended work, with a written estimate for every stage.</p>
            <p className="m-text-7">We tell you before an estimate is reached, not after.</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
